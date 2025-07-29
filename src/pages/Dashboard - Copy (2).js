import React, { useState, useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";
import DataTable from "react-data-table-component";
import { Button, Label, Select, TextInput } from "flowbite-react";
import axios from "axios";
import Swal from "sweetalert2";
import ReactSelect from "react-select";

import * as XLSX from "xlsx";

export const Dashboard = () => {
  // State for table data and filter text
  const [tableData, setTableData] = useState([]);
  const [filterText, setFilterText] = useState("");
  const [resetPaginationToggle, setResetPaginationToggle] = useState(false);

  // States for the cascading dropdowns
  const [selectedMonth, setSelectedMonth] = useState("");
  const [schemeOptions, setSchemeOptions] = useState([]);
  const [selectedSchemes, setSelectedSchemes] = useState([]);
  const [selectedBasedOn, setSelectedBasedOn] = useState("");

  // Parse query parameters (if needed)
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const id = params.get("id");
  const schemetypeid = params.get("schemetypeid");
  const schemename = params.get("sname");

  // Define a static list of months (adjust as needed)
  const monthList = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ];

  // When month dropdown changes, call API to get scheme options for that month
  const handleMonthChange =async (e) => {
    const month = e.target.value;
    setSelectedMonth(month);
    // Clear any previously selected scheme
    setSelectedSchemes("");
    if (month) {
        try {
          // Call the backend endpoint with the selected month as query parameter.
          const response = await axios.get(`/dashboard/getSchemeList?month=${month}`);
          console.log(response.data)
          // Assume response.data returns an array of scheme objects.
          setSchemeOptions(response.data);
        } catch (error) {
          console.error("Error fetching schemes for month:", error);
        }
      } else {
        setSchemeOptions([]);
      }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    if (!selectedMonth || selectedSchemes.length === 0 || !selectedBasedOn) {
      Swal.fire({
        icon: "error",
        text: "Please select Month, Scheme(s), and Based On",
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
          scheme: schemeIds.join(","), // Send as comma-separated string
          basedOn: selectedBasedOn,
          id: id, // If needed
        },
      });
  
      const fetchedData = response.data;
      const processed = fetchedData.map((row) => ({
        schemeName: row.scheme_name,
        parentCode: row.parent_code,
        parentName: row.parent_name,
        dbName: row.rsm_name,
        dbCode: row.rsm_code,
        quantity: row.quantity,
        value: row.value,
        payout: row.payout,
      }));
      
  
      setTableData(processed);
    } catch (error) {
      Swal.fire({
        icon: "error",
        text: error.message,
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  // Define columns for the DataTable (5 fields)
  const columns = [
    {
      name: "Scheme Name",
      selector: (row) => row.schemeName,
      sortable: true,
      cell: (row) => <div title={row.schemeName}>{row.schemeName}</div>,
    },
    {
      name: "Parent Code",
      selector: (row) => row.parentCode,
      sortable: true,
      width: "140px",
      cell: (row) => <div title={row.parentCode}>{row.parentCode}</div>,
    },
    {
      name: "Parent Name",
      selector: (row) => row.parentName,
      sortable: true,
      cell: (row) => <div title={row.parentName}>{row.parentName}</div>,
    },
    {
      name: "DB Name",
      selector: (row) => row.dbName,
      sortable: true,
      cell: (row) => <div title={row.dbName}>{row.dbName}</div>,
    },
    {
      name: "DB Code",
      selector: (row) => row.dbCode,
      sortable: true,
      width: "120px",
      cell: (row) => <div title={row.dbCode}>{row.dbCode}</div>,
    },
    {
      name: "Quantity",
      selector: (row) => row.quantity,
      sortable: true,
      width: "100px",
      cell: (row) => <div title={row.quantity}>{row.quantity}</div>,
    },
    {
      name: "Value",
      selector: (row) => row.value,
      sortable: true,
      width: "120px",
      cell: (row) => <div title={row.value}>{row.value}</div>,
    },
    {
      name: "Payout",
      selector: (row) => row.payout,
      sortable: true,
      width: "120px",
      cell: (row) => <div title={row.payout}>{row.payout}</div>,
    },
  ];
  
  

  // Filter component for DataTable sub-header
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

      {/* Form with cascading dropdowns and a Submit button */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-4 gap-4 items-end mb-4"
      >
        {/* Month Dropdown */}
        <div>
          <Label htmlFor="month" value="Month" />
          <Select
            id="month"
            value={selectedMonth}
            onChange={handleMonthChange}
          >
            <option value="">Select Month</option>
            {monthList.map((month) => (
              <option key={month} value={month}>
                {month}
              </option>
            ))}
          </Select>
        </div>

        {/* Scheme Dropdown */}
        
          <div>
            <Label htmlFor="scheme" value="Scheme(s)" />
            <ReactSelect
                isMulti
                id="scheme"
                name="scheme"
                value={selectedSchemes}
                onChange={setSelectedSchemes}
                options={schemeOptions.map(option => ({
                value: option.scheme_id,
                label: option.scheme_name
                }))}
                className="text-sm"
                classNamePrefix="react-select"
                placeholder="Select Scheme(s)"
            />
        </div>
       

        {/* Based On Dropdown */}
        <div>
          <Label htmlFor="basedOn" value="Based On" />
          <Select
            id="basedOn"
            value={selectedBasedOn}
            onChange={(e) => setSelectedBasedOn(e.target.value)}
          >
            <option value="">Select Option</option>
            <option value="Dealer">Dealer</option>
            <option value="Scheme">Scheme</option>
          </Select>
        </div>

        {/* Submit Button */}
        <Button
        type="submit"
        className="bg-orange-500 text-white font-semibold px-3 py-2 rounded-md hover:bg-orange-600 h-[42px] w-fit flex items-center justify-center"
        >
        Submit
        </Button>
      </form>

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={tableData.filter(
          (item) =>
            item.dbName.toLowerCase().includes(filterText.toLowerCase()) ||
            item.dbCode.toLowerCase().includes(filterText.toLowerCase())
        )}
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
