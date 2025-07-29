import React, { useState, useMemo, useEffect } from "react";
import styled from "styled-components";
import DataTable from "react-data-table-component";
import { Button, Checkbox, Label, Modal, TextInput } from "flowbite-react";
import { FaPencilAlt, FaTrashAlt } from "react-icons/fa";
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

function Incentive() {
  const [filterText, setFilterText] = useState("");
  const [resetPaginationToggle, setResetPaginationToggle] = useState(false);
  const navigate = useNavigate();
  const [Incentive, setIncentive] = useState({});
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteId, setdeleteId] = useState();
  const [load, setLoad] = useState(true);

  useEffect(() => {
    if (Object.values(Incentive).length === 0 && load) {
      FetchIncentive();
    }
  }, [Incentive, load]);

  const FetchIncentive = async () => {
    try {
      const response = await axios.get("/incentive_model/");
      const IncentiveData = response.data;
      setIncentive(IncentiveData);
      setLoad(false);
      console.log(IncentiveData);
    } catch (error) {
      console.error("Error fetching Model data:", error);
    }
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
              onClick={() =>
                navigate(
                  `/Incentiveupdate/?id=${s.id}&type=${s.incentive_type}`
                )
              }
            >
              <FaPencilAlt />
            </Button>

            <Button
              color="failure"
              onClick={() => {
                {
                  setOpenDeleteModal(true);
                  setdeleteId(s.id);
                }
              }}
              style={{ marginLeft: "5px" }}
            >
              <FaTrashAlt />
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

  // const filteredItems = data.filter(
  //   (item) =>
  //     item.sname && item.sname.toLowerCase().includes(filterText.toLowerCase())
  //   // ||
  //   // item.fdate &&
  //   // item.fdate.toLowerCase().includes(filterText.toLowerCase()) ||
  //   // item.basedon &&
  //   // item.basedon.toLowerCase().includes(filterText.toLowerCase()) ||
  //   // item.ptype &&
  //   // item.ptype.toLowerCase().includes(filterText.toLowerCase()) ||
  //   // item.category &&
  //   // item.category.toLowerCase().includes(filterText.toLowerCase()) ||
  //   // item.applicableTo &&
  //   // item.applicableTo.toLowerCase().includes(filterText.toLowerCase()) ||
  //   // item.type &&
  //   // item.type.toLowerCase().includes(filterText.toLowerCase())
  // );

  const filteredItems = data.filter(
    (item) =>
      ["sname", "speroid", "stype", "basedon", "model", "productcategory", "applicableTo", "payoutsettlement"].some((key) =>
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
    <div className="p-4 ">
      <div className="p-4 rounded-lg dark:border-gray-700 overflow-x-auto b  mt-14">
        <div className="p-4 rounded-lg shadow bg-white">
          <Button
            style={{ backgroundColor: "#FF8A27" }}
            onClick={() => navigate("/Incentivecreation")}
          >
            Incentive Creation
          </Button>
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
              <Button color="gray" onClick={() => setOpenDeleteModal(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default Incentive;
