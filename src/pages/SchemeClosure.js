import React, { useState, useMemo, useEffect } from "react";
import styled from "styled-components";
import DataTable from "react-data-table-component";
import { Button, Checkbox, Label, Modal, TextInput } from 'flowbite-react';
import { FaPencilAlt, FaTrashAlt } from "react-icons/fa";
import { HiOutlineExclamationCircle } from 'react-icons/hi';
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.css';
import 'flowbite/dist/flowbite.css';
import '../style/datatablestyle.css';
import axios from "axios";

const TextField = styled.input`
  height: 32px;
  width: 200px;
  border-radius: 3px;
  border-top-left-radius: 5px;
  border-bottom-left-radius: 5px;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border: 1px solid #e5e5e5;
  padding: 0 32px 0 16px;
  &:hover {
    cursor: pointer;
  }
`;

const ClearButton = styled(Button)`
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: 5px;
  border-bottom-right-radius: 5px;
  height: 34px;
  width: 32px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #1EA366;
`;

const FilterComponent = ({ onFilter, onClear, filterText }) => (
  <>
    <TextField
      placeholder="Filter By Title"
      value={filterText}
      onChange={onFilter}
    />
    <ClearButton onClick={onClear}>X</ClearButton>
  </>
);



function Schemeclosure() {
  const [filterText, setFilterText] = useState("");
  const [resetPaginationToggle, setResetPaginationToggle] = useState(false);
  const [Scheme, setScheme] = useState({});
  const [load, setLoad] = useState(true);

  useEffect(() => {
    if (Object.values(Scheme).length === 0 && load) {

       Fetchscheme();
      }

  },  [Scheme, load]);


  const handleChange = (state) => {
    localStorage.setItem("Closure", JSON.stringify(state.selectedRows.map(row => row.sid)));
    console.log(localStorage.getItem("Closure"));

  };


  const handleInactive = () => {
      console.log(localStorage.getItem("Closure"));
    Swal.fire({
      title: "Are you sure?",
      text: "Do you want to Inactive this Schemes?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Inactivate",
    }).then((result) => {
        
      if (result.isConfirmed) {
        axios.post("/schemeclosure/", {
          SchemeIDs: JSON.parse(localStorage.getItem("Closure")),
          })
          .then((res) => {
            if (res.data.success === 1) {
              Swal.fire({
                icon: "success",
                text: "Inactivated...",
                timer: 2000,
                showConfirmButton: false,
              });
              Fetchscheme();

            } else {
              Swal.fire({
                icon: "error",
                text: "Server Problem. Please Try Again...",
                timer: 2000,
                showConfirmButton: false,
              });
            }
          })
          .catch((error) => {
            console.error("Error updating Inactive:", error);
            Swal.fire({
              icon: "error",
              text: "Error updating scheme. Please try again later.",
              timer: 2000,
              showConfirmButton: false,
            });
          });
      }
    });
  };
  const Fetchscheme = async () => {
    try {
      const response = await axios.get("/schemeclosure/");
      const SchemeData = response.data;
      setScheme(SchemeData);
      setLoad(false);
      console.log(SchemeData)
    } catch (error) {
      console.error("Error fetching Model data:", error);
    }
  };

  const data = Scheme.schemes
    ? Scheme.schemes.map((S) => ({
      sid:S.SchemeID,
      sname: S.SchemeName,
      fdate: S.period.FromDate,
      tdate: S.period.ToDate,
      basedon: S.sales_data.BasedOn,
      ptype: S.sales_data.PayoutType,
      category: S.sales_data.Category,
      applicableTo: S.sales_data.ApplicableTo,
      type: S.sales_data.Type,
      schemetype: S.sales_data.SchemeType,
    
    }))
    : [];
   
  

  const columns = [
    {
      name: "ID",
      selector: (row) => row.sid,
      sortable: true,
    },
    {
      name: "Scheme Name",
      selector: (row) => row.sname,
      sortable: true,
    },
    {
      name: "Type",
      selector: (row) => row.type,
      sortable: true,
    },
    {
      name: "Fromdate -Todate",
      selector: (row) => row.fdate,
      sortable: true,
      cell: (row) => (<p> {row.fdate} - {row.tdate} </ p>),
    },
    {
      name: "Based On",
      selector: (row) => row.basedon,
      sortable: true,
    },
    {
      name: "Payment type",
      selector: (row) => row.ptype,
      sortable: true,
    },
    {
      name: "Category",
      selector: (row) => row.category,
      sortable: true,
    },
    {
      name: "Applicable To",
      selector: (row) => row.applicableTo,
      sortable: true,
    },
    {
      name: "Scheme Type",
      selector: (row) => row.schemetype,
      sortable: true,
    },
  ,
  ];

  const filteredItems = data.filter(
    (item) =>
      item.sname &&
      item.sname.toLowerCase().includes(filterText.toLowerCase()) ||
      item.fdate &&
      item.fdate.toLowerCase().includes(filterText.toLowerCase()) ||
      item.basedon &&
      item.basedon.toLowerCase().includes(filterText.toLowerCase()) ||
      item.ptype &&
      item.ptype.toLowerCase().includes(filterText.toLowerCase()) ||
      item.category &&
      item.category.toLowerCase().includes(filterText.toLowerCase()) ||
      item.applicableTo &&
      item.applicableTo.toLowerCase().includes(filterText.toLowerCase()) ||
      item.type &&
      item.type.toLowerCase().includes(filterText.toLowerCase())
  );

  const subHeaderComponentMemo = useMemo(() => {
    const handleClear = () => {
      if (filterText) {
        setResetPaginationToggle(!resetPaginationToggle);
        setFilterText("");
      }
    };

    return (
      <FilterComponent
        onFilter={(e) => setFilterText(e.target.value)}
        onClear={handleClear}
        filterText={filterText}
      />
    );
  }, [filterText, resetPaginationToggle]);



  return (
    <div className="p-4 ">
      <div className="p-4 rounded-lg dark:border-gray-700 overflow-x-auto b  mt-14" >
        <div className="p-4 rounded-lg shadow bg-white">
          <Button style={{ backgroundColor: '#FF8A27' }}   onClick={() => handleInactive()}>Submit</Button>
          <DataTable
            title="Scheme Closure"
            columns={columns}
            data={filteredItems}
            pagination
            paginationResetDefaultPage={resetPaginationToggle}
            subHeader
            subHeaderComponent={subHeaderComponentMemo}
            persistTableHead
            striped
            highlightOnHover
            selectableRows
            onSelectedRowsChange={handleChange}
          />
        </div>
      </div>
    
    </div>
  );
}

export default Schemeclosure;
