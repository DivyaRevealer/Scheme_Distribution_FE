import React, { useState, useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";
import DataTable from "react-data-table-component";
import { Button, Label, Select, TextInput } from "flowbite-react";
import axios from "axios";
import Swal from "sweetalert2";
import * as XLSX from "xlsx";

export const Dashboard = () => {
  // State for table data and filter text
  const [tableData, setTableData] = useState([]);
  const [filterText, setFilterText] = useState("");
  const [resetPaginationToggle, setResetPaginationToggle] = useState(false);

  // States for the cascading dropdowns
  const [selectedMonth, setSelectedMonth] = useState("");
  const [schemeOptions, setSchemeOptions] = useState([]);
  const [selectedScheme, setSelectedScheme] = useState("");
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
    setSelectedScheme("");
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

  // Handler for form submit to get payout details
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedMonth || !selectedScheme || !selectedBasedOn) {
      Swal.fire({
        icon: "error",
        text: "Please select Month, Scheme, and Based On",
        timer: 2000,
        showConfirmButton: false,
      });
      return;
    }
    const queryParams = {
      month: selectedMonth,
      scheme: selectedScheme,
      basedOn: selectedBasedOn,
      id: id, // if needed
    };
    axios
      .get("/dashboard", { params: queryParams })
      .then((response) => {
        // Process the returned data into the table format
        const fetchedData = response.data;
        const processed = fetchedData.map((row) => ({
          dbName: row.rsm_name,
          dbCode: row.rsm_code,
          quantity: row.quantity,
          value: row.value,
          payout: row.payout,
        }));
        setTableData(processed);
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          text: error.message,
          timer: 2000,
          showConfirmButton: false,
        });
      });
  };

  // Define columns for the DataTable (5 fields)
  const columns = [
    { name: "DB Name", selector: (row) => row.dbName, sortable: true },
    { name: "DB Code", selector: (row) => row.dbCode, sortable: true },
    { name: "Quantity", selector: (row) => row.quantity, sortable: true },
    { name: "Value", selector: (row) => row.value, sortable: true },
    { name: "Payout", selector: (row) => row.payout, sortable: true },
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
          <Label htmlFor="scheme" value="Scheme" />
          <Select
            id="scheme"
            value={selectedScheme}
            onChange={(e) => setSelectedScheme(e.target.value)}
            >
            <option value="">Select Scheme</option>
            {schemeOptions.map((option) => (
                <option key={option.scheme_id} value={option.scheme_id}>
                {option.scheme_name}
                </option>
            ))}
            </Select>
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
        <div>
          <Button type="submit">Submit</Button>
        </div>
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
