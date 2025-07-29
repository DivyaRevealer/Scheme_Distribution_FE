import React, { useState, useEffect, useMemo, useRef } from "react";
import { useLocation } from "react-router-dom";
import DataTable from "react-data-table-component";
import { Button, Label, Select, TextInput } from "flowbite-react";
import axios from "axios";
import Swal from "sweetalert2";
import ReactSelect from "react-select";
// Import the Pie chart from react-chartjs-2
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";


// Register Chart.js components and the datalabels plugin
ChartJS.register(ArcElement, Tooltip, Legend, ChartDataLabels);

export const Dashboard = () => {
  // Helper function to format numbers using the Indian numbering system
  const formatNumber = (num) => {
    if (num === null || num === undefined) return "";
    return Number(num).toLocaleString("en-IN");
  };

  // State declarations
  const [dealerData, setDealerData] = useState([]);
  const [schemeData, setSchemeData] = useState([]);
  const [filterText, setFilterText] = useState("");
  const [resetPaginationToggle, setResetPaginationToggle] = useState(false);
  const [sellInSellOutTableData, setSellInSellOutTableData] = useState([]);

  

  // Loader state to block page interactions while fetching data
  const [loading, setLoading] = useState(false);

  // Filters
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [schemeOptions, setSchemeOptions] = useState([]);
  const [selectedSchemes, setSelectedSchemes] = useState([]); // remains empty on page load
  const [months, setMonths] = useState([]);
  const [years, setYears] = useState([]);
  const hasFetchedRef = useRef(false);


  const [schemeFilter, setSchemeFilter] = useState("");
  const [dealerFilter, setDealerFilter] = useState("");
  const [resetSchemePagination, setResetSchemePagination] = useState(false);
  const [resetDealerPagination, setResetDealerPagination] = useState(false);

  // Overall payout (total, sell in, sell out)
  const [overallPayout, setOverallPayout] = useState(0.0);
  // State for pie chart data (Sell In and Sell Out payouts)
  const [pieData, setPieData] = useState({ sellin: 0, sellout: 0 });

  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const id = params.get("id");

  // Custom styles for ReactSelect to limit the value container height and allow scrolling
  const customSelectStyles = {
    valueContainer: (provided) => ({
      ...provided,
      maxHeight: "60px", // roughly two lines; adjust as needed
      overflowY: "auto",
    }),
  };

  // Chart options for the Pie chart. Using datalabels to display value and percentage.
  const chartOptions = {
    plugins: {
      legend: { position: "right" },
      datalabels: {
        anchor: "center",
        align: "end",
        offset: 15,
        callout: {
          enabled: true,
          margin: 5,
          color: "#000",
          width: 1,
        },
        color: "#000",
        font: { weight: "bold" },
        formatter: (value, ctx) => {
          const data = ctx.chart.data.datasets[0].data;
          const total = data.reduce((acc, curr) => acc + curr, 0);
          const percentage = total ? ((value / total) * 100).toFixed(2) : 0;
          return `${Number(value).toLocaleString("en-IN")}\n${percentage}%`;
        },
      },
    },
  };

  const normalize = str =>
    (str || "")
      .toLowerCase()
      .replace(/[_-]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();


  // Helper: fetch summary (including overall payout calculation)
  const fetchSummary = async () => {
    try {
      setLoading(true); // start loader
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

      if (fetchedData.schemeData) {
        const totalPayout = fetchedData.schemeData.reduce(
          (sum, scheme) => sum + Number(scheme.payout || 0),
          0
        );
        setOverallPayout(totalPayout);
      }
      

      let sellinPayout = 0;
      let selloutPayout = 0;
      if (fetchedData.schemeData) {
        fetchedData.schemeData.forEach((scheme) => {
          const payout = Number(scheme.payout || 0);
          if (scheme.based_on === "Sell In") {
            sellinPayout += payout;
          } else if (scheme.based_on === "Sell Out") {
            selloutPayout += payout;
          }
        });
        setPieData({ sellin: sellinPayout, sellout: selloutPayout });
      }
      
      if (fetchedData.sellinSelloutData) {
        setSellInSellOutTableData(fetchedData.sellinSelloutData);
      }
      setLoading(false); // end loader on success
    } catch (error) {
      setLoading(false); // end loader on error
      Swal.fire({
        icon: "error",
        text: error.message,
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  // Fetch years on mount and set default year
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

  // When selectedYear changes, fetch months and set default month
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

  // When selectedMonth changes, fetch scheme options
  useEffect(() => {
    if (selectedYear && selectedMonth) {
      const fetchSchemes = async () => {
        try {
          const response = await axios.get(`/dashboard/getSchemeList?month=${selectedMonth}&year=${selectedYear}`);
          setSchemeOptions(response.data);
          setSelectedSchemes([]);
        } catch (error) {
          console.error("Error fetching schemes for month:", error);
        }
      };
      fetchSchemes();
    }
  }, [selectedYear, selectedMonth]);

  // Auto fetch summary on mount if conditions met
  useEffect(() => {
    if (selectedYear && selectedMonth && !hasFetchedRef.current) {
      fetchSummary();
      hasFetchedRef.current = true;
    }
  }, [selectedYear, selectedMonth]);

  // Manual submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedMonth) {
      Swal.fire({
        icon: "error",
        text: "Please select Month",
        timer: 2000,
        showConfirmButton: false,
      });
      return;
    }
    fetchSummary();
  };

  // Table column configurations
  const dealerColumns = [
    { 
      name: "Dealer Code", 
      selector: (row) => row.dealer_code, 
      sortable: true, 
      width: "120px", 
      cell: (row) => <div title={row.dealer_code}>{row.dealer_code}</div> 
    },
    { 
      name: "Dealer Name", 
      selector: (row) => row.dealer_name, 
      sortable: true, 
      cell: (row) => <div title={row.dealer_name}>{row.dealer_name}</div> 
    },
    { 
      name: "DB Code", 
      selector: (row) => row.rsm_code, 
      sortable: true, 
      width: "130px", 
      cell: (row) => <div title={row.rsm_code}>{row.rsm_code}</div> 
    },
    { 
      name: "DB Name", 
      selector: (row) => row.rsm_name, 
      sortable: true, 
      cell: (row) => <div title={row.rsm_name}>{row.rsm_name}</div> 
    },
    { 
      name: "Quantity", 
      selector: (row) => row.quantity, 
      sortable: true, 
      width: "100px", 
      cell: (row) => <div title={formatNumber(row.quantity)}>{formatNumber(row.quantity)}</div> 
    },
    { 
      name: "Value", 
      selector: (row) => row.value, 
      sortable: true, 
      width: "150px", 
      cell: (row) => <div title={formatNumber(row.value)}>{formatNumber(row.value)}</div> 
    },
    { 
      name: "Incentive", 
      selector: (row) => row.payout, 
      sortable: true, 
      width: "120px", 
      cell: (row) => <div title={formatNumber(row.payout)}>{formatNumber(row.payout)}</div> 
    },
    { 
      name: "Incentive %", 
      selector: (row) => row.payout, 
      sortable: true, 
      width: "120px", 
      cell: row => {
        const pct = Number(row.incentive_percentage) || 0;
        const display = pct.toFixed(2);    // exactly two decimals
        return (
          <div title={`${display}%`}>
            {display}%
          </div>
        );
      }
    },
  ];

  const sellInSellOutColumns = [
    {
      name: "Type",
      selector: (row) => row.type,
      sortable: true,
    },
    {
      name: "Quantity",
      selector: (row) => row.quantity,
      sortable: true,
      cell: (row) => <div title={formatNumber(row.quantity)}>{formatNumber(row.quantity)}</div>
    },
    {
      name: "Value",
      selector: (row) => row.value,
      sortable: true,
      cell: (row) => <div title={formatNumber(row.value)}>{formatNumber(row.value)}</div>
    },
    {
      name: "Incentive",
      selector: (row) => row.incentive,
      sortable: true,
      cell: (row) => <div title={formatNumber(row.incentive)}>{formatNumber(row.incentive)}</div>
    },
    {
      name: "Incentive %",
      selector: (row) => row.incentive_percentage,
      sortable: true,
      cell: (row) =>
        <div title={row.incentive_percentage.toFixed(2) + "%"}>
          {row.incentive_percentage.toFixed(3) + "%"}
        </div>
    },
  ];

  const schemeColumns = [
    {
      name: "Scheme Name",
      selector: (row) => row.scheme_name,
      sortable: true,
      width: "700px",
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
      cell: (row) => <div title={formatNumber(row.quantity)}>{formatNumber(row.quantity)}</div>,
    },
    {
      name: "Value",
      selector: (row) => row.value,
      sortable: true,
      width: "160px",
      cell: (row) => <div title={formatNumber(row.value)}>{formatNumber(row.value)}</div>,
    },
    {
      name: "Incentive",
      selector: (row) => row.payout,
      sortable: true,
      width: "160px",
      cell: (row) => <div title={formatNumber(row.payout)}>{formatNumber(row.payout)}</div>,
    },
    {
      name: "Incentive %",
      selector: (row) => row.incentive_percentage,
      sortable: true,
      width: "160px",
      cell: row => {
        const pct = Number(row.incentive_percentage) || 0;
        const display = pct.toFixed(2);        // "12.34"
        return (
          <div title={`${display}%`}>
            {display}%
          </div>
        );
      }

      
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

  const filteredData1 = (data) => 
    data.filter(
      (item) =>
        item.dealer_name?.toLowerCase().includes(filterText.toLowerCase()) ||
        item.dealer_code?.toLowerCase().includes(filterText.toLowerCase()) ||
        item.parent_name?.toLowerCase().includes(filterText.toLowerCase()) ||
        item.parent_code?.toLowerCase().includes(filterText.toLowerCase()) ||
        item.scheme_name?.toLowerCase().includes(filterText.toLowerCase())
    );

  const filteredData = (data) => 
    data.filter(
      (item) =>
        item.scheme_name?.toLowerCase().includes(filterText.toLowerCase()) 
    );

    // 1️⃣ Sub-header for Scheme table
  const schemeSubHeader = useMemo(() => {
    const handleClear = () => {
      setResetSchemePagination((t) => !t);
      setSchemeFilter("");
    };
    return (
      <div className="flex items-center gap-2">
      <div className="relative w-full max-w-xs">
        <TextInput
          placeholder="Search schemes"
          value={schemeFilter}
          onChange={(e) => setSchemeFilter(e.target.value)}
          className="pr-8"
        />
        {schemeFilter && (
          <span
            className="absolute right-2 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500 select-none"
            onClick={handleClear}
          >
            &times;
          </span>
        )}
      </div>
    </div>
    );
  }, [schemeFilter, resetSchemePagination]);

  // 2️⃣ Sub-header for Dealer table
  const dealerSubHeader = useMemo(() => {
    const handleClear = () => {
      setResetDealerPagination((t) => !t);
      setDealerFilter("");
    };
    return (
      <div className="flex items-center gap-2">
      <div className="relative w-full max-w-xs">
        <TextInput
          placeholder="Search dealers"
          value={dealerFilter}
          onChange={(e) => setDealerFilter(e.target.value)}
          className="pr-8"
        />
        {dealerFilter && (
          <span
            className="absolute right-2 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500 select-none"
            onClick={handleClear}
          >
            &times;
          </span>
        )}
      </div>
    </div>
    );
  }, [dealerFilter, resetDealerPagination]);


  const filteredSchemes = useMemo(() => {
    const term = normalize(schemeFilter);
    return schemeData.filter(s => normalize(s.scheme_name).includes(term));
  }, [schemeData, schemeFilter]);


  const schemeTotalRow = useMemo(() => {
    // 1️⃣ Sum up quantity, value & payout
    const total = filteredSchemes.reduce(
      (acc, row) => {
        acc.quantity += Number(row.quantity || 0);
        acc.value    += Number(row.value    || 0);
        acc.payout   += Number(row.payout   || 0);
        
        return acc;
      },
      {
        id:                   "scheme-total",
        scheme_name:          "Total",
        based_on:             "",
        quantity:             0,
        value:                0,
        payout:               0,
        incentive_percentage: 0,    // ← initialize
      }
    );
  
    if (total.payout > 0) {
      total.incentive_percentage = (total.value / total.payout)/100;
    }
    
    //alert(total.incentive_percentage)
    // 3️⃣ Return the fully populated total row
    return total;
  }, [filteredSchemes]);

  // Compute the total % safely:
  

  const schemeDataWithTotal = useMemo(
    () => [schemeTotalRow, ...filteredSchemes],
    [schemeTotalRow, filteredSchemes]
  );
  
const filteredDealers = useMemo(() => {
  const term = normalize(dealerFilter);
  return dealerData.filter(d => {
    // normalize each field once
    return (
      normalize(d.dealer_name).includes(term) ||
      normalize(d.dealer_code).includes(term) ||
      normalize(d.parent_name).includes(term) ||
      normalize(d.parent_code).includes(term) ||
      normalize(d.rsm_name).includes(term) ||    // DB Name
      normalize(d.scheme_name).includes(term)
    );
  });
}, [dealerData, dealerFilter]);
  const dealerTotalRow = useMemo(() => {
    // 1️⃣ Build up the sums
    const total = filteredDealers.reduce(
      (acc, row) => {
        acc.quantity += Number(row.quantity || 0);
        acc.value    += Number(row.value    || 0);
        acc.payout   += Number(row.payout   || 0);
        acc.incentive_percentage += Number(row.incentive_percentage || 0);
        return acc;
      },
      {
        id:                   "dealer-total",
        dealer_code:          "—",
        dealer_name:          "Total",
        rsm_code:             "",
        rsm_name:             "",
        quantity:             0,
        value:                0,
        payout:               0,
        incentive_percentage: 0,    // ← make sure it’s initialized
      }
    );
  
    // 2️⃣ Now compute the % off those sums
   

    if (total.payout > 0) {
      total.incentive_percentage = (total.value / total.payout)/100;
    }
    // 3️⃣ Return the fully-formed total row
    return total;
  }, [filteredDealers]);

  
  const dealerDataWithTotal = useMemo(
    () => [dealerTotalRow, ...filteredDealers],
    [dealerTotalRow, filteredDealers]
  );

  // 5️⃣ Style totals rows in both tables
  const conditionalTotalsStyle = [
    {
      when: (row) => row.id === "scheme-total" || row.id === "dealer-total",
      style: {
        fontWeight: "bold",
        backgroundColor: "#f4f4f4",
        pointerEvents: "none",
      },
    },
  ];
    

  const chartData = {
    labels: ["Sell In", "Sell Out"],
    datasets: [
      {
        data: [pieData.sellin, pieData.sellout],
        backgroundColor: ["#FF6384", "#36A2EB"],
      },
    ],
  };

  return (
    <div>
      {loading ? (
        <div className="flex items-center justify-center h-screen">
          <div className="text-2xl font-bold">Loading...</div>
        </div>
      ) : (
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
                styles={customSelectStyles}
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
            <div
              className="bg-white p-4 rounded shadow flex flex-col items-center justify-center text-center"
              style={{ width: "20%", height: "120px" }}
            >
              <h3 className="text-lg font-bold mb-2">Overall Payout</h3>
              <p className="text-2xl font-semibold">{formatNumber(overallPayout)}</p>
            </div>
            <div className="bg-white p-4 rounded shadow" style={{ width: "30%" }}>
              <h3 className="text-lg font-semibold mb-2">Sell In / Sell Out</h3>
              <div className="grid grid-cols-1 gap-1 justify-items-center">
                <div>
                  <Pie data={chartData} options={chartOptions} />
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded shadow" style={{ width: "50%" }}>
              <h3 className="text-lg font-semibold mb-2">Sell In | Sell Out Table</h3>
              <DataTable
                columns={sellInSellOutColumns}
                data={sellInSellOutTableData}
                pagination={false}
                noHeader
                striped
                highlightOnHover
              />
            </div>
          </div>
    
          {/* Scheme-Wise Table */}
          <h2 className="text-xl font-semibold mt-6 mb-2">Scheme-wise Summary</h2>
          
          <DataTable
            columns={schemeColumns}
            data={schemeDataWithTotal}
            pagination
            paginationResetDefaultPage={resetSchemePagination}
            subHeader
            subHeaderComponent={schemeSubHeader}
            persistTableHead
            striped
            highlightOnHover
            conditionalRowStyles={conditionalTotalsStyle}
          />

    
          {/* Dealer-Wise Table */}
          <h2 className="text-xl font-semibold mt-6 mb-2">Dealer-wise Summary</h2>
          <DataTable
            columns={dealerColumns}
            data={dealerDataWithTotal}
            pagination
            paginationResetDefaultPage={resetDealerPagination}
            subHeader
            subHeaderComponent={dealerSubHeader}
            persistTableHead
            striped
            highlightOnHover
            conditionalRowStyles={conditionalTotalsStyle}
          />
        </div>
      )}
    </div>
  );
};

export default Dashboard;
