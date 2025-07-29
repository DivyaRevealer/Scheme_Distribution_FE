import React, { useState, useMemo, useEffect } from "react";
import styled from "styled-components";
import DataTable from "react-data-table-component";
import { Button, Checkbox, Label, Modal, TextInput } from "flowbite-react";
import { FaCalculator, FaEye } from "react-icons/fa";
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

function IncentivePayoutcalculation() {
  const [filterText, setFilterText] = useState("");
  const [resetPaginationToggle, setResetPaginationToggle] = useState(false);
  const navigate = useNavigate();

  const [Incentive, setIncentive] = useState({});
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteId, setdeleteId] = useState();
  const [load, setLoad] = useState(false);
  const [pageload, setPageLoad] = useState(true);
  console.log("pageload-true");
  useEffect(() => {
    if (Object.values(Incentive).length === 0 && pageload) {
      FetchIncentive();
    }
  }, [Incentive, pageload]);

  const FetchIncentive = async () => {
    try {
      const response = await axios.get("/incentive_model/");
      const IncentiveData = response.data;
      setIncentive(IncentiveData);
      setPageLoad(false);
      console.log("pageload-false");
      console.log(IncentiveData);
    } catch (error) {
      console.error("Error fetching Model data:", error);
    }
  };

  const calculatepayout = async (id, schemeType) => {
    console.log(schemeType);

    let endpoint;

    switch (schemeType) {
      case "General Incentive Scheme":
        endpoint = `/general_poc/${id}`;
        break;
      case "PLS Incentive Scheme":
        endpoint = `/pls_poc/${id}`;
        break;
      case "Slab based additional Incentive":
        endpoint = `/slab_based_poc/${id}`;
        break;
      case "Growth Over Base Incentive":
        endpoint = `/growth_based_poc/${id}`;
        break;
      case "Pre-Book Offer":
        endpoint = `/iprebook_poc/${id}`;
        break;
      case "Focus Model Incentive":
        endpoint = `/focus_poc/${id}`;
        break;
      case "MOP Flat Incentive":
        endpoint = `/mop_flat_poc/${id}`;
        break;
      case "Master OEC Reward":
        endpoint = `/masteroec_reward_poc/${id}`;
        break;
      default:
        Swal.fire({
          icon: "error",
          text: "Select a valid invoice scheme...",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
    }
    setLoad(true);
    console.log("load-true");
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
        FetchIncentive();
      } else {
        console.log(0);
        Swal.fire({
          icon: "success",
          text: "Nobody is getting paid",
          timer: 2000,
          showConfirmButton: false,
        });
        FetchIncentive();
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
      console.log("loadfalse-");
    }
  };

  const handleClick = (id, schemetypeid, payouttype, sname) => {
    navigate(
      `/PayoutdetaildisplayIncentive?id=${id}&schemetypeid=${schemetypeid}&payouttype=${payouttype}&sname=${sname}`
    );
  };
  const data = Array.isArray(Incentive)
    ? Incentive.map((s) => ({
        sname: s.incentive_name,
        speroid: s.period_id,
        stype: s.incentive_type,
        basedon: s.based_on,
        model: s.model_type,
        productcategory: s.product_category_id,
        applicableTo: s.applicable_to_id,
        option: (
          <div style={{ display: "flex" }}>
            <Button
              color="warning"
              style={{ marginLeft: "5px" }}
              onClick={() => calculatepayout(s.id, s.incentive_type)}
            >
              <FaCalculator />
            </Button>

            <Button
              color="success"
              onClick={() =>
                handleClick(
                  s.id,
                  s.period_id,
                  s.payoutsettlement,
                  s.incentive_name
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

  const deleteIncentive = async () => {
    try {
      axios.delete(`/incentive_model/${deleteId}`).then((res) => {
        if (res.data.success === 1) {
          Swal.fire({
            icon: "success",
            text: "Incentive deleted",
            type: "success",
            timer: 2000,
            showConfirmButton: false,
          });
          FetchIncentive();
          setOpenDeleteModal(false);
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
      throw error;
    }
  };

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
      name: "Option",
      selector: (row) => row.option,
      sortable: true,
      grow: 2,
    },
  ];

  const filteredItems = data.filter((item) =>
    [
      "sname",
      "speroid",
      "stype",
      "basedon",
      "model",
      "productcategory",
      "applicableTo",
      "payoutsettlement",
    ].some((key) =>
      String(item[key]).toLowerCase().includes(filterText.toLowerCase())
    )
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
                title="Incentive List"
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
                  Are you sure you want to delete this Incentive?
                </h3>
                <div className="flex justify-center gap-4">
                  <Button
                    style={{ backgroundColor: "#FF8A27" }}
                    onClick={() => deleteIncentive()}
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
}

export default IncentivePayoutcalculation;
