import React, { useState, useMemo, useEffect } from "react";
import styled from "styled-components";
import DataTable from "react-data-table-component";
import { Button, Checkbox, Label, Modal, TextInput } from "flowbite-react";
import { FaPencilAlt, FaTrashAlt } from "react-icons/fa";
import { HiOutlineExclamationCircle } from "react-icons/hi";
import Select from "react-select";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.css";
import "flowbite/dist/flowbite.css";
import "../style/datatablestyle.css";
import Multiselect from "multiselect-react-dropdown";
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

export const Salaryband = () => {
  const [filterText, setFilterText] = useState("");
  const [resetPaginationToggle, setResetPaginationToggle] = useState(false);
  const [openAddModal, setOpenAddModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [Priceband, setPriceband] = useState({});
  const [isDuplicate, setIsDuplicate] = useState(false);
  const [load, setLoad] = useState(true);
  const [Input, setInput] = useState({});
  const onChangeValue = (e) => {
    setInput({ ...Input, [e.target.name]: e.target.value });
    if (e.target.name === "SalaryBandName") {
      const filteredTypes = Priceband
        ? Priceband.filter(
            (item) =>
              item.salary_band_name.toLowerCase() ===
              e.target.value.toLowerCase()
          )
        : [];
      setIsDuplicate(filteredTypes.length > 0);
    }
  };
  const [EditInput, setEditInput] = useState({});

  const onEditChangeValue = (e) => {
    setEditInput({ ...EditInput, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    if (Object.values(Priceband).length === 0 && load) {
      fetchSalaryband();
    }
  }, [Priceband, load]);

  const fetchSalaryband = async () => {
    try {
      const response = await axios.get("/salary_band/");
      const PricebandData = response.data;
      setPriceband(PricebandData);
      setLoad(false);
      console.log(PricebandData);
    } catch (error) {
      console.error("Error fetching Model data:", error);
    }
  };

  const addSalaryBand = async (event) => {
    event.preventDefault();
    if (
      parseInt(Input.SalaryFrom) > 0 &&
      parseInt(Input.SalaryTo) > 0 &&
      parseInt(Input.SalaryFrom) < parseInt(Input.SalaryTo)
    ) {
      try {
        axios
          .post(`/salary_band/`, {
            salary_band_name: Input.SalaryBandName,
            salary_from: Input.SalaryFrom,
            salary_to: Input.SalaryTo,
          })
          .then((res) => {
            if (res.data.success === 1) {
              Swal.fire({
                icon: "success",
                text: "Salary Band  Created",
                type: "success",
                timer: 2000,
                showConfirmButton: false,
              });
              fetchSalaryband();
              setOpenAddModal(false);
              setIsDuplicate(false);
            } else if (res.data.success === 2) {
              Swal.fire({
                icon: "error",
                text: "Salary Band Name already exists...",
                type: "error",
                timer: 2000,
                showConfirmButton: false,
              });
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
    } else {
      Swal.fire({
        icon: "error",
        text: "Please Check the values...",
        type: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  const updateSalaryBand = async (event) => {
    event.preventDefault();

    if (
      parseInt(EditInput.SalaryFrom) > 0 &&
      parseInt(EditInput.SalaryTo) > 0 &&
      parseInt(EditInput.SalaryFrom) < parseInt(EditInput.SalaryTo)
    ) {
      try {
        axios
          .put(`/salary_band/${EditInput.id}`, {
            salary_band_name: EditInput.SalaryBandName,
            salary_from: EditInput.SalaryFrom,
            salary_to: EditInput.SalaryTo,
          })
          .then((res) => {
            if (res.data.success === 1) {
              Swal.fire({
                icon: "success",
                text: "Salary Band Created",
                type: "success",
                timer: 2000,
                showConfirmButton: false,
              });
              fetchSalaryband();
              setOpenEditModal(false);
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
    } else {
      Swal.fire({
        icon: "error",
        text: "Please Check the values...",
        type: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  const deleteSalaryBand = async () => {
    try {
      axios.delete(`/salary_band/${EditInput.id}`).then((res) => {
        if (res.data.success === 1) {
          Swal.fire({
            icon: "success",
            text: "Salary Band deleted",
            type: "success",
            timer: 2000,
            showConfirmButton: false,
          });
          fetchSalaryband();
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

  const formatNumber = (number) => {
    return new Intl.NumberFormat("en-IN").format(number);
  };
  
  const data = Array.isArray(Priceband)
    ? Priceband.map((SB) => ({
        SalaryBandName: SB.salary_band_name,
        SalaryFrom: formatNumber(SB.salary_from),
        SalaryTo: formatNumber(SB.salary_to),
        option: (
          <div style={{ display: "flex" }}>
            <Button
              color="warning"
              onClick={() => {
                setOpenEditModal(true);
                setEditInput({
                  id: SB.id,
                  SalaryBandName: SB.salary_band_name,
                  SalaryFrom: SB.salary_from,
                  SalaryTo: SB.salary_to,
                });
              }}
            >
              <FaPencilAlt />
            </Button>
            {/*<Button color="failure" onClick={() => { setOpenDeleteModal(true); setEditInput({ id: SB.id }) }} style={{ marginLeft: '5px' }}><FaTrashAlt /></Button> */}
          </div>
        ),
      }))
    : [];

  const columns = [
    {
      name: "Name",
      selector: (row) => row.SalaryBandName,
      sortable: true,
    },
    {
      name: "Salary From",
      selector: (row) => row.SalaryFrom,
      sortable: true,
    },
    {
      name: "Salary To",
      selector: (row) => row.SalaryTo,
      sortable: true,
    },
    {
      name: "Option",
      selector: (row) => row.option,
      sortable: true,
    },
  ];

  const filteredItems = data.filter(
    (item) =>
      (item.SalaryBandName &&
        item.SalaryBandName.toLowerCase().includes(filterText.toLowerCase())) ||
      (item.SalaryFrom && item.SalaryFrom.toString().includes(filterText)) ||
      (item.SalaryTo && item.SalaryTo.toString().includes(filterText))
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

  const [selectedValue, setSelectedValue] = useState([]);
  const onSelect = (selectedList, selectedItem) => {
    setSelectedValue(selectedList);
    console.log(selectedValue);
  };

  const onRemove = (selectedList, removedItem) => {
    setSelectedValue(selectedList);
  };

  return (
    <div className="p-4 ">
      <div className="p-4 rounded-lg dark:border-gray-700 overflow-x-auto b  mt-14">
        <div className="p-4 rounded-lg shadow bg-white">
          <Button
            style={{ backgroundColor: "#FF8A27" }}
            onClick={() => setOpenAddModal(true)}
          >
            Add Salary Band
          </Button>

          <DataTable
            title="Salary Band List"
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
        show={openAddModal}
        size="md"
        popup
        onClose={() => {
          setOpenAddModal(false);
          setIsDuplicate(false);
        }}
      >
        <Modal.Header />
        <Modal.Body>
          <div className="space-y-6">
            <h3 className="text-xl font-medium text-gray-900  dark:text-white">
              Add Salary Band
            </h3>
            <form onSubmit={addSalaryBand}>
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="cname" value="Salary Band name" />
                </div>
                <TextInput
                  id="SalaryBandName"
                  name="SalaryBandName"
                  type="text"
                  autoComplete="off"
                  required
                  onChange={onChangeValue}
                  color={isDuplicate ? "failure" : null}
                  helperText={
                    isDuplicate ? (
                      <>
                        <span className="font-medium">Oops!</span> Salary Band
                        Name already taken!
                      </>
                    ) : null
                  }
                />
                {/* <TextInput id="SalaryBandName" name="SalaryBandName" type="text" required onChange={(e) => onChangeValue(e)} /> */}
              </div>
              <br />
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="pname" value="Salary From" />
                </div>
                <TextInput
                  id="SalaryFrom"
                  name="SalaryFrom"
                  type="number"
                  min={0}
                  autoComplete="off"
                  required
                  onChange={(e) => onChangeValue(e)}
                />
              </div>
              <br />
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="pname" value="Salary To" />
                </div>
                <TextInput
                  id="SalaryTo"
                  name="SalaryTo"
                  type="number"
                  autoComplete="off"
                  required
                  onChange={(e) => onChangeValue(e)}
                />
              </div>
              <br />
              <div className="flex justify-center gap-4">
                <Button style={{ backgroundColor: "#FF8A27" }} type="submit">
                  Submit
                </Button>
                <Button
                  color="gray"
                  onClick={() => {
                    setOpenAddModal(false);
                    setIsDuplicate(false);
                  }}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </Modal.Body>
      </Modal>

      <Modal
        show={openEditModal}
        size="md"
        popup
        onClose={() => setOpenEditModal(false)}
      >
        <Modal.Header />
        <Modal.Body>
          <div className="space-y-6">
            <h3 className="text-xl font-medium text-gray-900 dark:text-white">
              Edit Salary Band
            </h3>
            <form onSubmit={updateSalaryBand}>
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="cname" value="Salary Band name" />
                </div>
                <TextInput
                  id="SalaryBandName"
                  name="SalaryBandName"
                  autoComplete="off"
                  type="text"
                  required
                  value={EditInput.SalaryBandName}
                  onChange={(e) => onEditChangeValue(e)}
                />
              </div>
              <br />
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="pname" value="Salary From" />
                </div>
                <TextInput
                  id="SalaryFrom"
                  name="SalaryFrom"
                  type="number"
                  min={0}
                  autoComplete="off"
                  required
                  value={EditInput.SalaryFrom}
                  onChange={(e) => onEditChangeValue(e)}
                />
              </div>
              <br />
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="pname" value="Salary To" />
                </div>
                <TextInput
                  id="SalaryTo"
                  name="SalaryTo"
                  type="number"
                  autoComplete="off"
                  required
                  value={EditInput.SalaryTo}
                  onChange={(e) => onEditChangeValue(e)}
                />
              </div>
              <br />
              <div className="flex justify-center gap-4">
                <Button style={{ backgroundColor: "#FF8A27" }} type="submit">
                  Submit
                </Button>
                <Button color="gray" onClick={() => setOpenEditModal(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </Modal.Body>
      </Modal>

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
              Are you sure you want to delete this price band?
            </h3>
            <div className="flex justify-center gap-4">
              <Button
                style={{ backgroundColor: "#FF8A27" }}
                onClick={() => deleteSalaryBand()}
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
};

export default Salaryband;
