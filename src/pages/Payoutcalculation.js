import React, { useState, useMemo, useEffect } from "react";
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
      placeholder="Filter By Title"
      value={filterText}
      onChange={onFilter}
    />
    <ClearButton onClick={onClear}>X</ClearButton>
  </>
);

export const Payoutcalculation = () => {
  const [filterText, setFilterText] = useState("");
  const [resetPaginationToggle, setResetPaginationToggle] = useState(false);
  const navigate = useNavigate();
  const [Payout, setPayout] = useState({});
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteId, setdeleteId] = useState();
  const [load, setLoad] = useState(false);
  const [pageload, setPageLoad] = useState(true);
  // const [Finalload, setFinalload] = useState(true);
  const [Scheme, setScheme] = useState({});

  useEffect(() => {
    if (Object.values(Scheme).length === 0 && pageload) {
      Fetchscheme();
    }
  }, [Scheme, pageload]);

  const Fetchscheme = async () => {
    try {
      // const response = await axios.get("/scheme/");
      const response = await axios.get("/scheme/payoutcalculation");
      const SchemeData = response.data;
      setScheme(SchemeData);
      setPageLoad(false);
      console.log(SchemeData);
    } catch (error) {
      console.error("Error fetching Model data:", error);
    }
  };

  const schemes = {
    "Sell-In on Invoice": "On Invoice",
    "Sell-in Bonanza": "Point based",
    "Sell-out Bonanza": "Model and Slab based",
    "Oppo Premier Club": "Price and Slab based",
    "NPO Addl Sell-Out": "Price and Slab based with additional payout",
    "Retailer Booster": "Retailer Booster",
    "Addl Payout for OEC Outlets": "Value based additional payout",
    "IOT Sell-In Slab Scheme": "Slab based direct payout",
    "Prebook Offer": "Prebook Offer",
    "Target Based": "Target Based",
  };

  const calculatepayout = async (id, schemeType) => {
    console.log(schemeType);

    let endpoint;

    // const response = await axios.get('/run_mapping', {
    //   params: {
    //     id: id,
    //   },
    // });
    setLoad(true);
    try {
    const mappingRes = await axios.get('/run_mapping', {
      params: {
        id: id,
      },
    });
    console.log('💾 mappingRes.data:', mappingRes.data);

    // 2) If mapping failed, show error and stop
    if (mappingRes.data.success !== 1) {
      Swal.fire({
        icon: "error",
        text: mappingRes.data.message || "Mapping step failed",
        timer: 2000,
        showConfirmButton: false,
      });
      return;
    }
    

    switch (schemeType) {
      case "Sell-In on Invoice":
        endpoint = `/sell_in_on_invoice_poc/${id}`;
        break;
      case "Retailer Booster":
        endpoint = `/retailer_booster_poc/${id}`;
        break;
      case "Oppo Premier Club":
        endpoint = `/opc_poc/${id}`;
        break;
      case "Special Sell-Out":
        endpoint = `/special_sell_out_poc/${id}`;
        break;
      case "Sell-in Bonanza":
        endpoint = `/sell_in_bonanza_poc/${id}`;
        break;
      case "NPO Addl Sell-Out":
        endpoint = `/npo_additional_sellout_poc/${id}`;
        break;
      case "Target Based":
        endpoint = `/target_based_poc/${id}`;
        break;
      case "Sell-out Bonanza":
        endpoint = `/sell_out_bonanza_poc/${id}`;
        break;

      case "IOT Sell-In Slab Scheme":
        endpoint = `/iot_sellin_slab_poc/${id}`;
        break;
      case "Prebook Offer":
        endpoint = `/prebook_offer_poc/${id}`;
        break;
      case "Addl Payout for OEC Outlets":
        endpoint = `/addl_payout_oec_poc/${id}`;
        break;
      default:
        Swal.fire({
          icon: "error",
          text: "Set only for Sell in on invoice scheme...",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
    }
   
    try {
      const res = await axios.get(endpoint);
      console.log(res.data);
      //   setTimeout(() => setFinalload(false), 1000);
      if (res.data.success === 1) {
        Swal.fire({
          icon: "success",
          text: "Payout calculated",
          timer: 2000,
          showConfirmButton: false,
        });
        Fetchscheme();
      } else {
        Swal.fire({
          icon: "error",
          text: res.data.message,
          timer: 2000,
          showConfirmButton: false,
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        text: `Error: ${error.message}`,
        timer: 2000,
        showConfirmButton: false,
      });
    } finally {
      setLoad(false);
    }
  } catch (error) {
    console.error("Unexpected error:", error);
    // This catches network errors or unhandled exceptions
    await Swal.fire({
      icon: "error",
      text: error.response?.data?.message || error.message,
      timer: 2000,
      showConfirmButton: false,
    });
  } finally {
    // Always clear loading, even if we returned early
    setLoad(false);
  }
  };

  /*const calculatepayout = async (id, schemeType) => {
    console.log(schemeType);
    if (schemeType === "Sell-In on Invoice") {
      try {
        axios.get(`/sell_in_on_invoice_poc/${id}`).then((res) => {
          console.log(res.data);
          if (res.data.success === 1) {
            Swal.fire({
              icon: "success",
              text: "payout calculated",
              type: "success",
              timer: 2000,
              showConfirmButton: false,
            });
            Fetchscheme();
          } else {
            Swal.fire({
              icon: "error",
              text: "Server Problem. Please Try Again...",
              type: "error",
              timer: 2000,
              showConfirmButton: false,
            });
          }
          return;
        });
      } catch (error) {
        Swal.fire({
          icon: "error",
          text: `Error: ${error.message}`,
          timer: 2000,
          showConfirmButton: false,
        });
      }
    } else if (schemeType === "Retailer Booster") {
      try {
        axios.get(`/retailer_booster_poc/${id}`).then((res) => {
          console.log(res.data);
          if (res.data.success === 1) {
            Swal.fire({
              icon: "success",
              text: "payout calculated",
              type: "success",
              timer: 2000,
              showConfirmButton: false,
            });
            Fetchscheme();
          } else {
            Swal.fire({
              icon: "error",
              text: "Server Problem. Please Try Again...",
              type: "error",
              timer: 2000,
              showConfirmButton: false,
            });
          }
          return;
        });
      } catch (error) {
        Swal.fire({
          icon: "error",
          text: `Error: ${error.message}`,
          timer: 2000,
          showConfirmButton: false,
        });
      }
    } else if (schemeType === "Oppo Premier Club") {
      try {
        axios.get(`/opc_poc/${id}`).then((res) => {
          console.log(res.data);
          if (res.data.success === 1) {
            Swal.fire({
              icon: "success",
              text: "payout calculated",
              type: "success",
              timer: 2000,
              showConfirmButton: false,
            });
            Fetchscheme();
          } else {
            Swal.fire({
              icon: "error",
              text: "Server Problem. Please Try Again...",
              type: "error",
              timer: 2000,
              showConfirmButton: false,
            });
          }
          return;
        });
      } catch (error) {
        Swal.fire({
          icon: "error",
          text: `Error: ${error.message}`,
          timer: 2000,
          showConfirmButton: false,
        });
      }
    } else {
      Swal.fire({
        icon: "error",
        text: "Set only for Sell in on invoice scheme...",
        type: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  }; */
  const handleClick = (id, schemetypeid, payouttype, sname) => {
    navigate(
      `/payoutdetaildisplay?id=${id}&schemetypeid=${schemetypeid}&payouttype=${payouttype}&sname=${sname}`
    );
  };

  const data = Array.isArray(Scheme)
    ? Scheme.map((s) => ({
        sname: s.schemename,
        speroid: s.periodid,
        stype: schemes[s.schemetypeid],
        basedon: s.basedon,
        model: s.modeltype,
        productcategory: s.productcategoryid,
        applicableTo: s.applicabletoid,
        payoutsettlement: s.payoutsettlement,
        option: (
          <div style={{ display: "flex" }}>
            <Button
              color="warning"
              style={{ marginLeft: "5px" }}
              onClick={() => calculatepayout(s.id, s.schemetypeid)}
              // onClick={() => handleClick(s.id, s.schemetypeid, s.payoutsettlement)}
            >
              <FaCalculator />
            </Button>

            <Button
              color="success"
              onClick={() =>
                handleClick(
                  s.id,
                  s.schemetypeid,
                  s.payoutsettlement,
                  s.schemename
                )
              }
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
      name: "Name",
      selector: (row) => row.sname,
      sortable: true,
    },
    {
      name: "Peroid",
      selector: (row) => row.speroid,
      sortable: true,
    },
    {
      name: "Type",
      selector: (row) => row.stype,
      sortable: true,
    },

    {
      name: "Based On",
      selector: (row) => row.basedon,
      sortable: true,
    },
    {
      name: "Model",
      selector: (row) => row.model,
      sortable: true,
    },
    {
      name: "Product Category",
      selector: (row) => row.productcategory,
      sortable: true,
    },
    {
      name: "Applicable To",
      selector: (row) => row.applicableTo,
      sortable: true,
    },
    {
      name: "Payout Settlement",
      selector: (row) => row.payoutsettlement,
      sortable: true,
    },
    {
      name: "Option",
      selector: (row) => row.option,
      sortable: true,
      grow: 2,
    },
  ];

  const filteredItems = data.filter(
    (item) =>
      item.sname && item.sname.toLowerCase().includes(filterText.toLowerCase())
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
    <>
      {load ? (
        <div className="p-4 ">
          <div className="p-4 rounded-lg dark:border-gray-700 overflow-x-auto b  mt-14">
            <div class="text-center">
              <div id="overlay">
                <div class="cv-spinner">
                  <span class="spinner"></span>
                </div>
                <br />
                &emsp;&emsp;<h1>Payout is being calculated</h1>
              </div>
            </div>
          </div>
        </div>
      ) : pageload ? (
        <>
          <div className="p-4 ">
            <div className="p-4 rounded-lg dark:border-gray-700 overflow-x-auto b  mt-14">
              <div class="text-center">
                <div id="overlayy">
                  <div class="ccv-spinner">
                    <span class="sspinner"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="p-4 ">
          <div className="p-4 rounded-lg dark:border-gray-700 overflow-x-auto b  mt-14">
            <div className="p-4 rounded-lg shadow bg-white">
              <DataTable
                title="Payout Calculations"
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
          <Modal
            show={openDeleteModal}
            size="md"
            onClose={() => setOpenDeleteModal(false)}
            popup
          >
            <Modal.Header />
            <Modal.Body>
              <div className="text-center">
                <HiOutlineExclamationCircle className="mx-auto mb-4 h-14 w-14 text-gray-400 dark:text-gray-200" />
                <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
                  Are you sure you want to delete this Payout?
                </h3>
                <div className="flex justify-center gap-4">
                  <Button
                    style={{ backgroundColor: "#FF8A27" }}
                    // onClick={() => deletePayout()}
                  >
                    Yes
                  </Button>
                  <Button
                    color="gray"
                    onClick={() => setOpenDeleteModal(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </Modal.Body>
          </Modal>
        </div>
      )}
    </>
  );
};
export default Payoutcalculation;
