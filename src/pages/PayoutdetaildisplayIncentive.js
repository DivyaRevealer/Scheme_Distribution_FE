import React, { useState, useMemo, useEffect } from "react";
import { useLocation } from "react-router-dom";
import styled from "styled-components";
import DataTable from "react-data-table-component";
import Select from 'react-select';
import { Button, Checkbox, Label, Modal, TextInput } from "flowbite-react";
import { FaPencilAlt, FaTrashAlt, FaCalculator, FaEye } from "react-icons/fa";
import { HiOutlineExclamationCircle } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.css";
import "flowbite/dist/flowbite.css";
import "../style/datatablestyle.css";
import axios from "axios";
import * as XLSX from "xlsx";
import { MdOutlineDateRange } from "react-icons/md";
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
  background-color: #1ea366;
`;
const FilterComponent = ({ onFilter, onClear, filterText }) => (
  <>
    <TextField
      placeholder="search"
      value={filterText}
      onChange={onFilter}
    />
    <ClearButton onClick={onClear}>X</ClearButton>
  </>
);
export const PayoutdetaildisplayIncentive = () => {
    const [filterText, setFilterText] = useState("");
    const [resetPaginationToggle, setResetPaginationToggle] = useState(false);
    const [Scheme, setScheme] = useState({});
    const location = useLocation();

    const params = new URLSearchParams(location.search);
    const id = params.get("id");
    const schemetypeid = params.get("schemetypeid");
    const schemename = params.get("sname");
    const [category, setcategory] = useState("");
  
  
    function convertArrayOfObjectsToExcel(array) {
      const worksheet = XLSX.utils.json_to_sheet(array);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
  
      return XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    }
  
    function downloadExcel(array) {
      let filteredData;
    
      if (category === "zm_code") {
        filteredData = array.map(({ ZM_name, ZM_code, quantity, value, payout }) => ({
          ZM_Name: ZM_name,
          ZM_Code: ZM_code,
          Quantity: quantity,
          Value: value,
          Payout: payout
        }));
      } else if (category === "bdm_code") {
        filteredData = array.map(({ ZM_name, ZM_code, BDM_name, BDM_code, quantity, value, payout }) => ({
          ZM_Name: ZM_name,
          ZM_Code: ZM_code,
          BDM_Name: BDM_name,
          BDM_code: BDM_code,
          Quantity: quantity,
          Value: value,
          Payout: payout
        }));
      } else if (category === "osm_code") {       
          filteredData = array.map(({ ZM_name, ZM_code, BDM_name, BDM_code, OSM_name, OSM_code, quantity, value, payout }) => ({
            ZM_Name: ZM_name,
            ZM_Code: ZM_code,
            BDM_Name: BDM_name,
            BDM_code: BDM_code,
            OSM_Name: OSM_name,
            OSM_code: OSM_code,
            Quantity: quantity,
            Value: value,
            Payout: payout
          }));
        } else if (category === "oec_code") {       
          filteredData = array.map(({ ZM_name, ZM_code, BDM_name, BDM_code, OSM_name, OSM_code, OEC_name, OEC_code, quantity, value, payout }) => ({
            ZM_Name: ZM_name,
            ZM_Code: ZM_code,
            BDM_Name: BDM_name,
            BDM_code: BDM_code,
            OSM_Name: OSM_name,
            OSM_code: OSM_code,
            OEC_Name: OEC_name,             
            OEC_code: OEC_code,
            Quantity: quantity,
            Value: value,
            Payout: payout
          }));
        }
       else {
        Swal.fire({
          icon: "error",
          text: "Please select Based On ...",
          timer: 2000,
          showConfirmButton: false,
        });
        return; 
      }
    
      if (filteredData) {
        const excelData = convertArrayOfObjectsToExcel(filteredData);
        const blob = new Blob([excelData], { type: "application/octet-stream" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `${schemename}_REPORT.xlsx`;
        link.click();
      }
    }
    

    const handleSubmit = (e) => {
      e.preventDefault();
      const params = { id, category };
      axios.get('/ipayoutdetailsdisplay', { params })
        .then((response) => {
          console.log('Data fetched successfully:', response.data);
          const datafetch = response.data;
          
          setScheme(datafetch); 
        
          console.log('Transformed Data:', Scheme);
        })
        .catch((error) => {
          console.error('Error fetching data:', error);
        });
    };
   
    const formatNumber = (number) => {
      return new Intl.NumberFormat("en-IN").format(number);
    };
    
    const data = Array.isArray(Scheme)
    ? Scheme.map((s) => ({
      payout_calc: s.payout_calc,
      payout_settlement: s.payout_settlement,
      ZM_code: s.zm_code,
      ZM_name: s.zm_name,
      BDM_code: s.bdm_code,
      BDM_name: s.bdm_name,            
      OSM_code: s.osm_code,
      OSM_name: s.osm_name,
      OEC_code: s.oec_code,
      OEC_name: s.oec_name,
      quantity: formatNumber(s.count),
      value:formatNumber( s.value),
      payout: formatNumber(s.payout),
      option: (
        <div style={{ display: "flex" }}>
          <Button
            color="success"
            onClick={() => {
              // Your click handler logic
            }}
            style={{ marginLeft: "5px" }}
          >
            <FaEye />
          </Button>
        </div>
      ),
    })) : [];
    
    const columns = [
      {
        name: "ZM Code",
        selector: (row) => row.ZM_code,
        sortable: true,
      },
      {
        name: "ZM Name",
        selector: (row) => row.ZM_name,
        sortable: true,
      },
      ...(category === 'bdm_code' || category === 'osm_code' ||  category === 'oec_code' ? [
        {
          name: "BDM Code",
          selector: (row) => row.BDM_code,
          sortable: true,
        },
        {
          name: "BDM Name",
          selector: (row) => row.BDM_name,
          sortable: true,
        }
      ] : []),
      ...(category === 'osm_code' || category === 'oec_code' ? [
        {
          name: "OSM Code",
          selector: (row) => row.OSM_code,
          sortable: true,
        },
        {
          name: "OSM Name",
          selector: (row) => row.OSM_name,
          sortable: true,
        }
      ] : []),
      ...(category === 'oec_code' ? [
        {
          name: "OEC Code",
          selector: (row) => row.OEC_code,
          sortable: true,
        },
        {
          name: "OEC Name",
          selector: (row) => row.OEC_name,
          sortable: true,
        }
      ] : []),
      {
        name: "Quantity",
        selector: (row) => row.quantity,
        sortable: true,
      },
      {
        name: "Value",
        selector: (row) => row.value,
        sortable: true,
      },
      {
        name: "Payout",
        selector: (row) => row.payout,
        sortable: true,
      }
    ];
    
    
    
    const filteredItems = data.filter((item) => {
      const lowerCaseFilterText = filterText.toLowerCase();
      return (
        (item.OEC_code && item.OEC_code.toLowerCase().includes(lowerCaseFilterText)) ||
        (item.OSM_code && item.OSM_code.toLowerCase().includes(lowerCaseFilterText)) ||
        (item.BDM_code && item.BDM_code.toLowerCase().includes(lowerCaseFilterText)) ||
        (item.ZM_code && item.ZM_code.toLowerCase().includes(lowerCaseFilterText))
      );
    });

 
    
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
        <div className="p-4">
        <div className="p-4 rounded-lg dark:border-gray-700 overflow-x-auto b mt-14">
          <div className="p-4 rounded-lg shadow bg-white">
          
            <form className="mb-4">
                <div className="flex gap-4 mt-2 ms-9 items-center">
                  
                    <div className="w-1/6">
                        <div className="mb-2 block">
                        <Label htmlFor="basedOn" value="Choose Based On" />
                        </div>
                    </div>

                    <div className="w-1/3">
                    <select
                    id="type"
                    name="based"
                    value={category}
                    onChange={(e) => setcategory(e.target.value)}
                    required
                    className="w-full border rounded px-3 py-2 text-gray-700 focus:outline-none focus:shadow-outline"
                    >
                    <option value="" > Select an option</option>
                    <option value="zm_code">ZM</option>
                    <option value="bdm_code">BDM</option>
                    <option value="osm_code">OSM</option>
                    <option value="oec_code">OEC</option>
                    </select>

                    </div>

                   
                    <div className="w-1/6">
                        <button
                        type="submit"
                        onClick={handleSubmit}
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                        >
                        Submit
                        </button>
                    </div>
                    <div className="w-1/6">
                        <button
                        type="button"
                        onClick={() => downloadExcel(data)}
                        className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                        >
                          Excel  Export
                        </button>
                    </div>
                   
                </div>                       
                
            </form>


      
           
                <DataTable
                  title={schemename}
                  columns={columns}                  
                  data={filteredItems}
                  pagination
                  paginationResetDefaultPage={resetPaginationToggle}
                  subHeader
                  subHeaderComponent={subHeaderComponentMemo}
                  persistTableHead
                  striped
                  highlightOnHover
                />
           
          </div>
        </div>
      </div>
      
    );
  };

export default PayoutdetaildisplayIncentive;
