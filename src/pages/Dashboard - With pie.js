import React, { useState, useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";
import DataTable from "react-data-table-component";
import { Button, Label, Select, TextInput } from "flowbite-react";
import axios from "axios";
import Swal from "sweetalert2";
import ReactSelect from "react-select";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export const Dashboard = () => {
  const [dealerData, setDealerData] = useState([]);
  const [schemeData, setSchemeData] = useState([]);

  const [filterText, setFilterText] = useState("");
  const [resetPaginationToggle, setResetPaginationToggle] = useState(false);

  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [schemeOptions, setSchemeOptions] = useState([]);
  const [selectedSchemes, setSelectedSchemes] = useState([]);
  const [months, setMonths] = useState([]); 
  const [years, setYears] = useState([]);

  // We'll store the two-row summary in its own state
  const [sellInOutData, setSellInOutData] = useState([]);

  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const id = params.get("id");

  // 1) Fetch years from backend on mount
  useEffect(() => {
    const fetchYears = async () => {
      try {
        const response = await axios.get(`/dashboard/getYearList`);
        setYears(response.data);
      } catch (error) {
        console.error("Error fetching years:", error);
      }
    };
    fetchYears();
  }, []);

  // 2) Fetch months when the selectedYear changes
  useEffect(() => {
    if (selectedYear) {
      const fetchMonths = async () => {
        try {
          const response = await axios.get(`/dashboard/getMonthList?year=${selectedYear}`);
          setMonths(response.data);
        } catch (error) {
          console.error("Error fetching months:", error);
        }
      };
      setSelectedMonth("");
      setSelectedSchemes([]);
      setSchemeOptions([]);
      setMonths([]);
      fetchMonths();
    } else {
      setMonths([]);
      setSelectedMonth("");
      setSelectedSchemes([]);
      setSchemeOptions([]);
    }
  }, [selectedYear]);

  // 3) Fetch scheme options for selected year & month
  const handleMonthChange = async (e) => {
    const month = e.target.value;
    setSelectedMonth(month);
    setSelectedSchemes([]);
    if (month) {
      try {
        const response = await axios.get(`/dashboard/getSchemeList?month=${month}&year=${selectedYear}`);
        setSchemeOptions(response.data);
      } catch (error) {
        console.error("Error fetching schemes for month:", error);
      }
    } else {
      setSchemeOptions([]);
    }
  };

  const handleYearChange = (e) => {
    setSelectedYear(e.target.value);
    setSelectedMonth("");
    setSelectedSchemes([]);
    setSchemeOptions([]);
  };

  // 4) Handle form submission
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

    const schemeIds = selectedSchemes.map((s) => s.value);

    try {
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
    } catch (error) {
      Swal.fire({
        icon: "error",
        text: error.message,
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  // 5) After dealerData changes, compute two rows: "Sell In" & "Sell Out"
  useEffect(() => {
    // We'll assume dealerData has a field like row.type === "Sell In" or "Sell Out"
    // If not, adapt this logic to your actual data structure
    let sellInQty = 0;
    let sellInValue = 0;
    let sellInPayout = 0;
    let sellOutQty = 0;
    let sellOutValue = 0;
    let sellOutPayout = 0;

    dealerData.forEach((row) => {
      // Suppose row.type can be "Sell In" or "Sell Out"
      // or row.sell_in_out_flag = 1 for Sell In, 2 for Sell Out, etc.
      if (row.type === "Sell In") {
        sellInQty += Number(row.quantity || 0);
        sellInValue += Number(row.value || 0);
        sellInPayout += Number(row.payout || 0);
      } else if (row.type === "Sell Out") {
        sellOutQty += Number(row.quantity || 0);
        sellOutValue += Number(row.value || 0);
        sellOutPayout += Number(row.payout || 0);
      }
    });

    const newData = [
      {
        label: "Sell In",
        quantity: sellInQty,
        value: sellInValue,
        payout: sellInPayout,
        interactive: "", // or some calculation if needed
      },
      {
        label: "Sell Out",
        quantity: sellOutQty,
        value: sellOutValue,
        payout: sellOutPayout,
        interactive: "", // or some calculation if needed
      },
    ];
    setSellInOutData(newData);
  }, [dealerData]);

  // 6) Calculate overall payout from schemeData
  const overallPayout = schemeData.reduce(
    (total, item) => total + (Number(item.payout) || 0),
    0
  );

  // 7) Pie chart data (dummy example)
  const sellinData = {
    labels: ["Product A", "Product B", "Product C"],
    datasets: [
      {
        data: [10, 20, 30],
        backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56"],
        hoverBackgroundColor: ["#FF6384", "#36A2EB", "#FFCE56"],
      },
    ],
  };

  const selloutData = {
    labels: ["Category X", "Category Y", "Category Z"],
    datasets: [
      {
        data: [15, 25, 35],
        backgroundColor: ["#4BC0C0", "#9966FF", "#FF9F40"],
        hoverBackgroundColor: ["#4BC0C0", "#9966FF", "#FF9F40"],
      },
    ],
  };

  // 8) Columns for the two-row table
  // We'll have an extra "Type" column to display "Sell In" or "Sell Out"
  const sellInOutColumns = [
    {
      name: "",
      selector: (row) => row.label, // "Sell In" or "Sell Out"
      width: "120px",
    },
    {
      name: "Qty",
      selector: (row) => row.quantity,
      width: "100px",
    },
    {
      name: "Value",
      selector: (row) => row.value,
      width: "100px",
    },
    {
      name: "Incentive",
      selector: (row) => row.payout,
      width: "100px",
    },
    {
      name: "Interactive",
      selector: (row) => row.interactive,
      width: "100px",
    },
  ];

  // 9) Scheme columns (unchanged)
  const schemeColumns = [
    {
      name: "Scheme Name",
      selector: (row) => row.scheme_name,
      sortable: true,
      width: "900px",
      cell: (row) => <div title={row.scheme_name}>{row.scheme_name}</div>,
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

  // 10) Subheader component for searching (if needed)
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

  return (
    <div className="p-4 mt-14">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

      {/* Filter Form */}
      <form onSubmit={handleSubmit} className="grid grid-cols-4 gap-4 items-end mb-4">
        <div>
          <Label htmlFor="year" value="Year" />
          <Select id="year" value={selectedYear} onChange={handleYearChange}>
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
          <Select id="month" value={selectedMonth} onChange={handleMonthChange} disabled={!selectedYear}>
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

      {/* Combined Section (10% | 30% | 60%) */}
      <div className="flex gap-4 my-6">
        {/* Left Section: Overall Payout Tile (10%) */}
        <div className="w-[10%]">
          <div className="p-4 bg-white shadow rounded text-center">
            <h2 className="text-sm font-semibold">Overall Payout</h2>
            <p className="text-xl font-bold mt-2">{overallPayout.toFixed(2)}</p>
          </div>
        </div>

        {/* Middle Section: Sellin & Sellout Pie Charts (30%) */}
        <div className="w-[30%]">
          <div className="p-4 bg-white shadow rounded">
            <h2 className="text-sm font-semibold mb-2">Sellin & Sellout</h2>
            <div className="flex gap-4">
              <div className="w-1/2">
                <Pie data={sellinData} />
                <p className="text-center text-xs mt-2">Sellin</p>
              </div>
              <div className="w-1/2">
                <Pie data={selloutData} />
                <p className="text-center text-xs mt-2">Sellout</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section: Table with two rows (Sell In & Sell Out) (60%) */}
        <div className="w-[60%]">
          <div className="p-4 bg-white shadow rounded">
            <h2 className="text-sm font-semibold mb-2">Sell In / Sell Out</h2>
            <DataTable
              columns={sellInOutColumns}
              data={sellInOutData}  // Exactly two rows now
              pagination={false}    // Usually no pagination for just 2 rows
              subHeader
              subHeaderComponent={subHeaderComponentMemo}
              persistTableHead
              striped
              highlightOnHover
            />
          </div>
        </div>
      </div>

      {/* Scheme-Wise Table */}
      <h2 className="text-xl font-semibold mt-6 mb-2">Scheme-wise Summary</h2>
      <DataTable
        columns={schemeColumns}
        data={schemeData}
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
