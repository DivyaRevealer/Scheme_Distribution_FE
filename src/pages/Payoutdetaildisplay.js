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
export const Payoutdetaildisplay = () => {
    const [filterText, setFilterText] = useState("");
    const [resetPaginationToggle, setResetPaginationToggle] = useState(false);
    const [load, setLoad] = useState(true);
    const [Scheme, setScheme] = useState({});
    const location = useLocation();
  
    // Parse the query parameters
    const params = new URLSearchParams(location.search);
    const id = params.get("id");
    const schemetypeid = params.get("schemetypeid");
    const schemename = params.get("sname");
   // const payouttype = params.get("payouttype");
    const [category, setcategory] = useState("");
    const [showTable, setShowTable] = useState(false);
  
    /*   useEffect(() => {
      if (Object.values(Scheme).length === 0 && load) {
      //  Fetchscheme();
      }
    }, [Scheme, load]);
  useEffect(() => {
        //
              if (schemetypeid == "Retailer Booster"){
                  Fetchretailer();
              }
           
         // }
          
        }, []);
  
    const Fetchscheme = async () => {
      try {
        let response;
        if (schemetypeid == "Retailer Booster") {
          response = await axios.get(`/retailer_booster_poc/${id}`);
          //response = res.data;
        } else if (schemetypeid == "Sell-In on Invoice") {
          response = await axios.get(`/sell_in_on_invoice_poc/${id}`);
        } else if (schemetypeid == "Sell-out Bonanza") {
          response = await axios.get(`/sell_out_bonanza_poc/${id}`);
        } else if (schemetypeid == "Sell-in Bonanza") {
          response = await axios.get(`/sell_in_on_invoice_poc/${id}`);
        } else if (schemetypeid == "Oppo Premier Club") {
          response = await axios.get(`/opc_poc/${id}`);
        } else if (schemetypeid == "NPO Addl Sell-Out") {
          response = await axios.get(`/sell_in_on_invoice_poc/${id}`);
        } else if (schemetypeid == "Addl Payout for OEC Outlets") {
          response = await axios.get(`/sell_in_on_invoice_poc/${id}`);
        } else if (schemetypeid == "IOT Sell-in Slab Scheme") {
          response = await axios.get(`/sell_in_on_invoice_poc/${id}`);
        } else if (schemetypeid == "Prebook Offer") {
          response = await axios.get(`/sell_in_on_invoice_poc/${id}`);
        } else if (schemetypeid == "Target Based") {
          response = await axios.get(`/sell_in_on_invoice_poc/${id}`);
        }
        console.log(response.data);
        const SchemeData = response.data;
      //  setScheme(SchemeData);
        //setLoad(false);
        console.log(Scheme);
      } catch (error) {
        Swal.fire({
          icon: "error",
          text: `Error: ${error.message}`,
          timer: 2000,
          showConfirmButton: false,
        });
      }
    };*/

    function convertArrayOfObjectsToExcel(array) {
      const worksheet = XLSX.utils.json_to_sheet(array);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
  
      return XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    }
  
    function downloadExcel(array) {
      let filteredData;
    
      if (category === "rsm_code") {
        filteredData = array.map(({ rsm_name, rsm_code, quantity, value, payout }) => ({
          DB_Name: rsm_name,
          DB_Code: rsm_code,
          Quantity: quantity,
          Value: value,
          Payout: payout
        }));
      } else if (category === "parent_code") {
        filteredData = array.map(({ rsm_name, rsm_code, parent_name, parent_code, quantity, value, payout }) => ({
          DB_Name: rsm_name,
          DB_Code: rsm_code,
          Parent_Name: parent_name,
          Parent_Code: parent_code,
          Quantity: quantity,
          Value: value,
          Payout: payout
        }));
      } else if (category === "dealer_code") {
        if (Scheme.payout_calc === "Parent" && Scheme.payout_settlement === "Parent") {
          Swal.fire({
            icon: "error",
            text: "Please select Based On ...",
            timer: 2000,
            showConfirmButton: false,
          });
          return; 
        } else {
          filteredData = array.map(({ rsm_name, rsm_code, parent_name, parent_code, dealer_name, dealer_code, quantity, value, payout }) => ({
            DB_Name: rsm_name,
            DB_Code: rsm_code,
            Parent_Name: parent_name,
            Parent_Code: parent_code,
            Dealer_Name: dealer_name,
            Dealer_code: dealer_code,
            Quantity: quantity,
            Value: value,
            Payout: payout
          }));
        }
      } else {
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
      axios.get('/payoutdetailsdisplay', { params })
        .then((response) => {
          console.log('Data fetched successfully:', response.data);
          const datafetch = response.data;
          
          setScheme(datafetch); 
          setShowTable(true);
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
      rsm_code: s.rsm_code,
      rsm_name: s.rsm_name,
      parent_code: s.parent_code,
      parent_name: s.parent_name,            
      dealer_code: s.dealer_code,
      dealer_name: s.dealer_name,
      quantity: formatNumber(s.quantity),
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
      ...(category === "rsm_code" ? [
        {
          name: "DB Name",
          selector: (row) => row.rsm_name,
          sortable: true,
        },
        {
          name: "DB Code",
          selector: (row) => row.rsm_code,
          sortable: true,
        },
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
        },

      ] : []),
     
      ...(category === "parent_code" ? [
        {
          name: "DB Name",
          selector: (row) => row.rsm_name,
          sortable: true,
        },
        {
          name: "DB Code",
          selector: (row) => row.rsm_code,
          sortable: true,
        },
        {
          name: "Parent Name",
          selector: (row) => row.parent_name,
          sortable: true,
        },
        {
          name: "Parent Code",
          selector: (row) => row.parent_code,
          sortable: true,
        },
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
        },
      ] : []),
  
        ...(category === "dealer_code"
          ? data.some(row => row.payout_calc === "Parent" && row.payout_settlement === "Parent")
            ? [
                {
                  name: "Notice",
                  selector: () => "No data found",
                  sortable: false,
                  wrap: true,
                },
              ]
            : [
                {
                  name: "DB Name",
                  selector: (row) => row.rsm_name,
                  sortable: true,
                },
                {
                  name: "DB Code",
                  selector: (row) => row.rsm_code,
                  sortable: true,
                },
                {
                  name: "Parent Level",
                  selector: (row) => row.parent_name,
                  sortable: true,
                },
                {
                  name: "Parent Code",
                  selector: (row) => row.parent_code,
                  sortable: true,
                },
                {
                  name: "Dealer Name",
                  selector: (row) => row.dealer_name,
                  sortable: true,
                },
                {
                  name: "Dealer Code",
                  selector: (row) => row.dealer_code,
                  sortable: true,
                },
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
                },
              ]
          : []
        ),
      ];
      
    
    
    const filteredItems = data.filter((item) => {
      const lowerCaseFilterText = filterText.toLowerCase();
      return (
        //(item.dealer_code && item.dealer_code.toLowerCase().includes(lowerCaseFilterText)) ||
        //(item.parent_code && item.parent_code.toLowerCase().includes(lowerCaseFilterText)) ||
        //(item.rsm_code && item.rsm_code.toLowerCase().includes(lowerCaseFilterText))
        (item.dealer_code && item.dealer_code.toLowerCase().includes(lowerCaseFilterText)) ||
        (item.parent_code && item.parent_code.toLowerCase().includes(lowerCaseFilterText)) ||
        (item.rsm_code && item.rsm_code.toLowerCase().includes(lowerCaseFilterText)) ||
        (item.parent_name && item.parent_name.toLowerCase().includes(lowerCaseFilterText)) ||
        (item.dealer_name && item.dealer_name.toLowerCase().includes(lowerCaseFilterText)) ||
        (item.rsm_name && item.rsm_name.toLowerCase().includes(lowerCaseFilterText)) ||
        (item.quantity && item.quantity.toLowerCase().includes(lowerCaseFilterText)) ||
        (item.value && item.value.toLowerCase().includes(lowerCaseFilterText)) ||
        (item.payout && item.payout.toLowerCase().includes(lowerCaseFilterText))
      );
    });
    const showNoDataMessage = category === "dealer_code" && filteredItems.some(
      (item) => item.payout_calc === "Parent" && item.payout_settlement === "Parent"
    );
    
    const finalItems = showNoDataMessage
      ? [
          {
            rsm_name: "No data found",
            rsm_code: "",
            parent_name: "",
            parent_code: "",
            dealer_name: "",
            dealer_code: "",
            quantity: "",
            value: "",
            payout: "",
          },
        ]
      : filteredItems;
    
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
                    <option value="rsm_code">DB Level</option>
                    <option value="parent_code">Parent Level</option>
                    <option value="dealer_code">Child Level</option>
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


      
            {/* DataTable component */}
           {/* {showTable ? (
              category === "dealer_code" ? (
                !(Scheme.payout_calc === "Parent" && Scheme.payout_settlement === "Parent") ? (
                  <div>
                  <div>No data found</div>
                  <div>{category} - {Scheme.payout_settlement} </div>
                  </div>
                ) : (
                  <div>
                  <div>{Scheme.payout_calc} - {Scheme.payout_settlement} </div>
                  <DataTable
                    title={schemetypeid}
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
                )
              ) : ( */}
                <DataTable
                  title={schemename}
                  columns={columns}
                  //data={filteredItems}
                  data={finalItems}
                  pagination
                  paginationResetDefaultPage={resetPaginationToggle}
                  subHeader
                  subHeaderComponent={subHeaderComponentMemo}
                  persistTableHead
                  striped
                  highlightOnHover
                />
            {/*  )
            ) : null}
*/}

          </div>
        </div>
      </div>
      
    );
  };

export default Payoutdetaildisplay;
