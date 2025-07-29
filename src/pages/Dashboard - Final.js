import React, { useState, useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";
import DataTable from "react-data-table-component";
import { Button, Label, Select, TextInput } from "flowbite-react";
import axios from "axios";
import Swal from "sweetalert2";
import ReactSelect from "react-select";
// Import the Pie chart from react-chartjs-2
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
ChartJS.register(ArcElement, Tooltip, Legend);

export const Dashboard = () => {
  const [dealerData, setDealerData] = useState([]);
  const [schemeData, setSchemeData] = useState([]);
  const [filterText, setFilterText] = useState("");
  const [resetPaginationToggle, setResetPaginationToggle] = useState(false);
  const [sellInSellOutTableData, setSellInSellOutTableData] = useState([]);
  
  // Filters
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [schemeOptions, setSchemeOptions] = useState([]);
  const [selectedSchemes, setSelectedSchemes] = useState([]);
  const [months, setMonths] = useState([]);
  const [years, setYears] = useState([]);

  // Overall payout (total, sell in, sell out)
  const [overallPayout, setOverallPayout] = useState(0.0);
  // State for pie chart data (Sell In and Sell Out payouts)
  const [pieData, setPieData] = useState({ sellin: 0, sellout: 0 });

  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const id = params.get("id");

  // Helper function: fetch summary (including overall payout calculation)
  const fetchSummary = async () => {
    try {
      const schemeIds = selectedSchemes.map((s) => s.value);
      const response = await axios.get("/dashboard/summary", {
        params: {
          month: selectedMonth,
          year: selectedYear,
          scheme: schemeIds.join(","),
          id: id,
        },
      });
      const fetchedData = response.data;
      setDealerData(fetchedData.dealerData || []);
      setSchemeData(fetchedData.schemeData || []);

      // Existing overall payout calculation
      if (fetchedData.schemeData) {
        const totalPayout = fetchedData.schemeData.reduce(
          (sum, scheme) => sum + Number(scheme.payout || 0),
          0
        );
        setOverallPayout(totalPayout);
      }

      // New logic: Calculate Sell In and Sell Out payouts and update pieData state
      let sellinPayout = 0;
      let selloutPayout = 0;
      if (fetchedData.schemeData) {
        fetchedData.schemeData.forEach((scheme) => {
          const payout = Number(scheme.payout || 0);
          // Log for debugging
          console.log("scheme.based_on---- ", scheme.based_on);
          // Adjust the string comparisons if your API returns exactly "Sell In" or "Sell Out"
          if (scheme.based_on === "Sell In") {
            sellinPayout += payout;
          } else if (scheme.based_on === "Sell Out") {
            selloutPayout += payout;
          }
        });
        console.log("sellinPayout------", sellinPayout);
        console.log("selloutPayout------", selloutPayout);
        setPieData({ sellin: sellinPayout, sellout: selloutPayout });
      }
       // NEW: Set Sell In/Sell Out table data (make sure your API sends this)
        if (fetchedData.sellinSelloutData) {
            setSellInSellOutTableData(fetchedData.sellinSelloutData);
         }
    } catch (error) {
      Swal.fire({
        icon: "error",
        text: error.message,
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  // Fetch years on mount and set default year (current year if available)
  useEffect(() => {
    const fetchYears = async () => {
      try {
        const response = await axios.get(`/dashboard/getYearList`);
        const yearsData = response.data;
        setYears(yearsData);
        const currentYear = new Date().getFullYear().toString();
        if (yearsData.includes(currentYear)) {
          setSelectedYear(currentYear);
        } else if (yearsData.length > 0) {
          setSelectedYear(yearsData[0]);
        }
      } catch (error) {
        console.error("Error fetching years:", error);
      }
    };
    fetchYears();
  }, []);

  // When selectedYear changes, fetch months and set default month (current month if available)
  useEffect(() => {
    if (selectedYear) {
      const fetchMonths = async () => {
        try {
          const response = await axios.get(`/dashboard/getMonthList?year=${selectedYear}`);
          const monthsData = response.data;
          setMonths(monthsData);
          if (monthsData.length > 0) {
            const currentMonth = (new Date().getMonth() + 1).toString();
            if (monthsData.includes(currentMonth)) {
              setSelectedMonth(currentMonth);
            } else {
              setSelectedMonth(monthsData[0]);
            }
          }
          // Clear schemes when year changes
          setSelectedSchemes([]);
          setSchemeOptions([]);
        } catch (error) {
          console.error("Error fetching months:", error);
        }
      };
      fetchMonths();
    } else {
      setMonths([]);
      setSelectedMonth("");
      setSelectedSchemes([]);
      setSchemeOptions([]);
    }
  }, [selectedYear]);

  // When selectedMonth changes, fetch scheme options and clear current scheme selection
  useEffect(() => {
    if (selectedYear && selectedMonth) {
      const fetchSchemes = async () => {
        try {
          const response = await axios.get(`/dashboard/getSchemeList?month=${selectedMonth}&year=${selectedYear}`);
          setSchemeOptions(response.data);
          // Clear current schemes so that the auto-selection can take place below.
          setSelectedSchemes([]);
        } catch (error) {
          console.error("Error fetching schemes for month:", error);
        }
      };
      fetchSchemes();
    }
  }, [selectedYear, selectedMonth]);

  // Auto-select schemes when schemeOptions are fetched (if none are selected)
  useEffect(() => {
    if (schemeOptions.length > 0 && selectedSchemes.length === 0) {
      const defaultSchemes = schemeOptions.map(option => ({
        value: option.scheme_id,
        label: option.scheme_name,
      }));
      setSelectedSchemes(defaultSchemes);
    }
  }, [schemeOptions, selectedSchemes]);

  // Automatically fetch summary when all filters are set
  useEffect(() => {
    if (selectedYear && selectedMonth && selectedSchemes.length > 0) {
      fetchSummary();
    }
  }, [selectedYear, selectedMonth, selectedSchemes]);

  // Manual submit handler (also calls the same summary fetch)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedMonth || selectedSchemes.length === 0) {
      Swal.fire({
        icon: "error",
        text: "Please select Month and Scheme(s)",
        timer: 2000,
        showConfirmButton: false,
      });
      return;
    }
    fetchSummary();
  };

  const dealerColumns = [
    { 
      name: "Scheme Name", 
      selector: (row) => row.scheme_name, 
      sortable: true, 
      cell: row => <div title={row.scheme_name}>{row.scheme_name}</div> 
    },
    { 
      name: "Parent Code", 
      selector: (row) => row.parent_code, 
      sortable: true, 
      width: "140px", 
      cell: row => <div title={row.parent_code}>{row.parent_code}</div> 
    },
    { 
      name: "Parent Name", 
      selector: (row) => row.parent_name, 
      sortable: true, 
      cell: row => <div title={row.parent_name}>{row.parent_name}</div> 
    },
    { 
      name: "DB Name", 
      selector: (row) => row.rsm_name, 
      sortable: true, 
      cell: row => <div title={row.rsm_name}>{row.rsm_name}</div> 
    },
    { 
      name: "DB Code", 
      selector: (row) => row.rsm_code, 
      sortable: true, 
      width: "120px", 
      cell: row => <div title={row.rsm_code}>{row.rsm_code}</div> 
    },
    { 
      name: "Quantity", 
      selector: (row) => row.quantity, 
      sortable: true, 
      width: "100px", 
      cell: row => <div title={row.quantity}>{row.quantity}</div> 
    },
    { 
      name: "Value", 
      selector: (row) => row.value, 
      sortable: true, 
      width: "120px", 
      cell: row => <div title={row.value}>{row.value}</div> 
    },
    { 
      name: "Payout", 
      selector: (row) => row.payout, 
      sortable: true, 
      width: "120px", 
      cell: row => <div title={row.payout}>{row.payout}</div> 
    },
  ];

  const schemeColumns = [
    {
      name: "Scheme Name",
      selector: (row) => row.scheme_name,
      sortable: true,
      width: "900px",
      cell: (row) => <div title={row.scheme_name}>{row.scheme_name}</div>,
    },
    {
      name: "Based on",
      selector: (row) => row.based_on,
      sortable: true,
      width: "140px",
      cell: (row) => <div title={row.based_on}>{row.based_on}</div>,
    },
    {
      name: "Quantity",
      selector: (row) => row.quantity,
      sortable: true,
      width: "140px",
      cell: (row) => <div title={row.quantity}>{row.quantity}</div>,
    },
    {
      name: "Value",
      selector: (row) => row.value,
      sortable: true,
      width: "160px",
      cell: (row) => <div title={row.value}>{row.value}</div>,
    },
    {
      name: "Payout",
      selector: (row) => row.payout,
      sortable: true,
      width: "160px",
      cell: (row) => <div title={row.payout}>{row.payout}</div>,
    },
  ];

  const subHeaderComponentMemo = useMemo(() => {
    const handleClear = () => {
      if (filterText) {
        setResetPaginationToggle(!resetPaginationToggle);
        setFilterText("");
      }
    };
    return (
      <div className="flex items-center gap-2">
        <TextInput
          placeholder="search"
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
        />
        <Button onClick={handleClear}>Clear</Button>
      </div>
    );
  }, [filterText, resetPaginationToggle]);

  const filteredData = (data) =>
    data.filter(
      (item) =>
        item.rsm_name?.toLowerCase().includes(filterText.toLowerCase()) ||
        item.rsm_code?.toLowerCase().includes(filterText.toLowerCase())
    );

  // Build chart data using the sellin and sellout values stored in state
  const chartData = {
    labels: ["Sell In", "Sell Out"],
    datasets: [
      {
        data: [pieData.sellin, pieData.sellout],
        backgroundColor: ["#FF6384", "#36A2EB"],
      },
    ],
  };


  const chartOptions = {
    plugins: {
      legend: {
        position: 'right', // moves the legend to the right side
      },
    },
  };

  return (
    <div className="p-4 mt-14">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

      {/* Filter Form */}
      <form onSubmit={handleSubmit} className="grid grid-cols-4 gap-4 items-end mb-4">
        <div>
          <Label htmlFor="year" value="Year" />
          <Select
            id="year"
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
          >
            <option value="">Select Year</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <Label htmlFor="month" value="Month" />
          <Select
            id="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            disabled={!selectedYear}
          >
            <option value="">Select Month</option>
            {months.map((month) => (
              <option key={month} value={month}>
                {month}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <Label htmlFor="scheme" value="Scheme(s)" />
          <ReactSelect
            isMulti
            id="scheme"
            name="scheme"
            value={selectedSchemes}
            onChange={setSelectedSchemes}
            options={schemeOptions.map((option) => ({
              value: option.scheme_id,
              label: option.scheme_name,
            }))}
            className="text-sm"
            classNamePrefix="react-select"
            placeholder="Select Scheme(s)"
          />
        </div>

        <Button
          type="submit"
          className="bg-orange-500 text-white font-semibold px-3 py-2 rounded-md hover:bg-orange-600 h-[42px] w-fit flex items-center justify-center"
        >
          Submit
        </Button>
      </form>

      {/* --- New layout with three sections --- */}
      <div className="flex gap-4 mb-4">
        {/* Section 1: Overall Payout (15%) */}
        <div className="bg-white p-4 rounded shadow" style={{ width: "20%" }}>
          <h3 className="text-lg font-bold mb-2">Overall Payout</h3>
          <p className="text-2xl font-semibold">{overallPayout.toFixed(2)}</p>
        </div>
        {/* Section 2: Sell In / Sell Out Pie Chart (30%) */}
        <div className="bg-white p-4 rounded shadow" style={{ width: "20%" }}>
          <h3 className="text-lg font-semibold mb-2">Sell In / Sell Out</h3>
            <div className="grid grid-cols-1 gap-1">
            <div>
              <Pie data={chartData} options={chartOptions}/>
            </div>
            </div>
        </div>
        {/* Section 3: Table (60%) */}
        <div className="bg-white p-4 rounded shadow" style={{ width: "60%" }}>
            <h3 className="text-lg font-semibold mb-2">Sell In | Sell Out Table</h3>
            <table className="w-full border-collapse">
                <thead>
                <tr className="bg-gray-100">
                    <th className="border p-2 text-left">Qty</th>
                    <th className="border p-2 text-left">Value</th>
                    <th className="border p-2 text-left">Incentive</th>
                    <th className="border p-2 text-left">Incentive %</th>
                </tr>
                </thead>
                <tbody>
                {sellInSellOutTableData.length > 0 ? (
                    sellInSellOutTableData.map((row) => (
                    <tr key={row.type}>
                        <td className="border p-2">{row.quantity}</td>
                        <td className="border p-2">{row.value}</td>
                        <td className="border p-2">{row.incentive}</td>
                        <td className="border p-2">
                        {row.incentive_percentage.toFixed(2)}%
                        </td>
                    </tr>
                    ))
                ) : (
                    // If no data is available, you can show a placeholder row:
                    <tr>
                    <td className="border p-2" colSpan={4}>No data available</td>
                    </tr>
                )}
                </tbody>
            </table>
            </div>
      </div>
      {/* --- End of new layout --- */}

      {/* Scheme-Wise Table */}
      <h2 className="text-xl font-semibold mt-6 mb-2">Scheme-wise Summary</h2>
      <DataTable
        columns={schemeColumns}
        data={filteredData(schemeData)}
        pagination
        paginationResetDefaultPage={resetPaginationToggle}
        subHeader
        subHeaderComponent={subHeaderComponentMemo}
        persistTableHead
        striped
        highlightOnHover
      />

      {/* Dealer-Wise Table */}
      <h2 className="text-xl font-semibold mt-6 mb-2">Dealer-wise Summary</h2>
      <DataTable
        columns={dealerColumns}
        data={filteredData(dealerData)}
        pagination
        paginationResetDefaultPage={resetPaginationToggle}
        subHeader
        subHeaderComponent={subHeaderComponentMemo}
        persistTableHead
        striped
        highlightOnHover
      />
    </div>
  );
};

export default Dashboard;
