import React, { useState, useMemo, useEffect } from "react";
import { useLocation } from "react-router-dom";
import styled from "styled-components";
import DataTable from "react-data-table-component";
import { Button, Checkbox, Label, Modal, TextInput } from "flowbite-react";
import { FaPencilAlt, FaTrashAlt, FaCalculator, FaEye } from "react-icons/fa";
import { HiOutlineExclamationCircle } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.css";
import "flowbite/dist/flowbite.css";
import "../style/datatablestyle.css";
import axios from "axios";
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
      placeholder="Filter By Dealer code"
      value={filterText}
      onChange={onFilter}
    />
    <ClearButton onClick={onClear}>X</ClearButton>
  </>
);

export const Payoutcaldisplay = () => {
  const [filterText, setFilterText] = useState("");
  const [resetPaginationToggle, setResetPaginationToggle] = useState(false);
  const [load, setLoad] = useState(true);
  const [Scheme, setScheme] = useState({});
  const location = useLocation();

  // Parse the query parameters
  const params = new URLSearchParams(location.search);
  const id = params.get("id");
  const schemetypeid = params.get("schemetypeid");
  const payouttype = params.get("payouttype");

  useEffect(() => {
    if (Object.values(Scheme).length === 0 && load) {
      Fetchscheme();
    }
  }, [Scheme, load]);
  /* useEffect(() => {
      //
            if (schemetypeid == "Retailer Booster"){
                Fetchretailer();
            }
         
       // }
        
      }, []);*/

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
      setScheme(SchemeData);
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
  };

  const data = Array.isArray(Scheme)
    ? Scheme.map((s) => ({
        count: s.count,
        dealer_code: s.dealer_code,
        oec_code: s.parent_code,
        payout: s.payout,
        total_retail_price: s.total_retail_price,
        model_id: s.model_id,
        model_no: s.model_no,

        option: (
          <div style={{ display: "flex" }}>
            <Button
              color="success"
              onClick={() => {
                // {setOpenDeleteModal(true);
                //   setdeleteId(s.id)
                // }
              }}
              style={{ marginLeft: "5px" }}
            >
              <FaEye />
            </Button>
          </div>
        ),
      }))
    : [];

  const columns = [
    {
      name: "Sold Count",
      selector: (row) => row.count,
      sortable: true,
    },
    ...(payouttype === "Child" ? 
      [
        {
          name: "Dealer Code",
          selector: (row) => row.dealer_code,
          sortable: true,
        },
      ] 
      : []),
    
    ...(schemetypeid === "Sell-In on Invoice" ||
    schemetypeid === "Sell-out Bonanza" ||
    schemetypeid === "Oppo Premier Club"
      ? [
          {
            name: "Model Number",
            selector: (row) => row.model_no,
            sortable: true,
          },
        ]
      : []),
    {
      name: "Parent Code",
      selector: (row) => row.oec_code,
      sortable: true,
    },

    {
      name: "Payout",
      selector: (row) => row.payout,
      sortable: true,
    },
    {
      name: "Total Retail Price",
      selector: (row) => row.total_retail_price,
      sortable: true,
    },

    /* {
          name: "Option",
          selector: (row) => row.option,
          sortable: true,
          grow: 2,
        },*/
  ];

  const filteredItems = data.filter(
    (item) =>
      item.dealer_code &&
      item.dealer_code.toLowerCase().includes(filterText.toLowerCase())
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
      <div className="p-4 rounded-lg dark:border-gray-700 overflow-x-auto b  mt-14">
        <div className="p-4 rounded-lg shadow bg-white">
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
      </div>
    </div>
  );
};
export default Payoutcaldisplay;
