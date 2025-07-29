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
  // Data from API call
  const [schemeData, setSchemeData] = useState([]);
  const [sellInOutData, setSellInOutData] = useState([]);

  // Overall and Pie Chart states with valid defaults
  const [overallPayout, setOverallPayout] = useState(0);
  const [sellinPieData, setSellinPieData] = useState({ labels: [], datasets: [] });
  const [selloutPieData, setSelloutPieData] = useState({ labels: [], datasets: [] });

  // Filter and dropdown states
  const [dealerData, setDealerData] = useState([]);
  const [filterText, setFilterText] = useState("");
  const [resetPaginationToggle, setResetPaginationToggle] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [schemeOptions, setSchemeOptions] = useState([]);
  const [selectedSchemes, setSelectedSchemes] = useState([]);
  const [months, setMonths] = useState([]); 
  const [years, setYears] = useState([]);

  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const id = params.get("id");

  // 1) Fetch years on mount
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

  // 2) Fetch months when selectedYear changes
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

  // 3) Fetch scheme options when month changes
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

  // 4) Handle form submission and API call for overall, pie charts, and tables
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
      // Expect the API to return these keys
      setOverallPayout(fetchedData.overallPayout || 0);
      setSellinPieData(fetchedData.sellinPieData || { labels: [], datasets: [] });
      setSelloutPieData(fetchedData.selloutPieData || { labels: [], datasets: [] });
      setSellInOutData(fetchedData.sellInOutData || []);
      setSchemeData(fetchedData.schemeData || []);
      setDealerData(fetchedData.dealerData || []);
    } catch (error) {
      Swal.fire({
        icon: "error",
        text: error.message,
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  // 5) Two-row table columns for Sell In / Sell Out summary
  const sellInOutColumns = [
    {
      name: "",
      selector: (row) => row.label,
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

  // 6) Scheme-wise summary table columns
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

  // 7) Subheader for searching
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
        {/* Left: Overall Payout Tile */}
        <div className="w-[10%]">
          <div className="p-4 bg-white shadow rounded text-center">
            <h2 className="text-sm font-semibold">Overall Payout</h2>
            <p className="text-xl font-bold mt-2">{overallPayout.toFixed(2)}</p>
          </div>
        </div>

        {/* Middle: Sellin & Sellout Pie Charts */}
        <div className="w-[30%]">
          <div className="p-4 bg-white shadow rounded">
            <h2 className="text-sm font-semibold mb-2">Sellin & Sellout</h2>
            <div className="flex gap-4">
              <div className="w-1/2">
                <Pie data={sellinPieData} />
                <p className="text-center text-xs mt-2">Sellin</p>
              </div>
              <div className="w-1/2">
                <Pie data={selloutPieData} />
                <p className="text-center text-xs mt-2">Sellout</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Two-row Sell In / Sell Out Table */}
        <div className="w-[60%]">
          <div className="p-4 bg-white shadow rounded">
            <h2 className="text-sm font-semibold mb-2">Sell In / Sell Out</h2>
            <DataTable
              columns={sellInOutColumns}
              data={sellInOutData}
              pagination={false}
              subHeader
              subHeaderComponent={subHeaderComponentMemo}
              persistTableHead
              striped
              highlightOnHover
            />
          </div>
        </div>
      </div>

      {/* Scheme-wise Summary Table */}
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
