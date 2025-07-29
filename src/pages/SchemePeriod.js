import React, { useState, useMemo, useEffect } from "react";
import styled from "styled-components";
import DataTable from "react-data-table-component";
import { Button, Checkbox, Label, Modal, TextInput } from 'flowbite-react';
import { FaPencilAlt, FaTrashAlt } from "react-icons/fa";
import { HiOutlineExclamationCircle } from 'react-icons/hi';
import Select from "react-select";
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.css';
import 'flowbite/dist/flowbite.css';
import '../style/datatablestyle.css';
import Multiselect from 'multiselect-react-dropdown';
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
  background-color:#1EA366;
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



function SchemePeriod() {
    const [filterText, setFilterText] = useState("");
    const [resetPaginationToggle, setResetPaginationToggle] = useState(false);
    const [openAddModal, setOpenAddModal] = useState(false);
    const [openEditModal, setOpenEditModal] = useState(false);
    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    //const [schemes, setSchemes] = useState([]);
    const [isDuplicate, setIsDuplicate] = useState(false);
    const [periodFrom, setPeriodFrom] = useState('');
    const [periodTo, setPeriodTo] = useState('');
    const [input, setInput] = useState({});
    const [editInput, setEditInput] = useState({});
    const [selectedValue, setSelectedValue] = useState([]);
    const [schemes, setSchemes] =useState({});
    const [load, setLoad] = useState(true);

    const onChangeValue = (e) => {
        const { name, value } = e.target;
        setInput({ ...input, [name]: value });

        if (name === 'SchemeName') {
            const filteredTypes = schemes.filter(item =>
                item.scheme_period_name.toLowerCase() === value.toLowerCase()
            );
            setIsDuplicate(filteredTypes.length > 0);
        } else if (name === 'PeriodFrom') {
            setPeriodFrom(value);
            if (new Date(periodTo) < new Date(value)) {
                setPeriodTo(value);
            }
        } else if (name === 'PeriodTo') {
            if (new Date(value) > new Date(periodFrom)) {
                setPeriodTo(value);
            } else {
                Swal.fire({
                    icon: "error",
                    text: "Period To date cannot be earlier than or equal to Period From date",
                    timer: 2000,
                    type: "error",
                    showConfirmButton: false,
                });
              
            }
        }
    };

    const onEditChangeValue = (e) => {
        const { name, value } = e.target;
        setEditInput({ ...editInput, [name]: value });

        if (name === 'PeriodFrom') {
            setEditInput(prev => ({
                ...prev,
                PeriodFrom: value,
                PeriodTo: new Date(editInput.PeriodTo) < new Date(value) ? value : prev.PeriodTo
            }));
        } else if (name === 'PeriodTo') {
            if (new Date(value) > new Date(editInput.PeriodFrom)) {
                setEditInput(prev => ({
                    ...prev,
                    PeriodTo: value
                }));
            } else {
                Swal.fire({
                    icon: "error",
                    text: "Period To date cannot be earlier than or equal to Period From date",
                    timer: 2000,
                    type: "error",
                    showConfirmButton: false,
                });
            }
        }
    };

    useEffect(() => {
        if (Object.values(schemes).length === 0 && load) {

             fetchSchemes();
        }
    }, [schemes, load]);

    const getCurrentDate = () => {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    const fetchSchemes = async () => {
        try {
            const response = await axios.get("/scheme_period/");
            setSchemes(response.data);
            setLoad(false);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    const addScheme = async (event) => {
        event.preventDefault();

        try {
            const response = await axios.post(`/scheme_period/`, {
                scheme_period_name: input.SchemeName,
                from_date: input.PeriodFrom,
                to_date: input.PeriodTo
            });

            if (response.data.success === 1) {
                Swal.fire({
                    icon: "success",
                    text: "Scheme Period Created",
                    timer: 2000,
                    showConfirmButton: false,
                });
                fetchSchemes();
                setOpenAddModal(false);
                setIsDuplicate(false);
            } else if (response.data.success === 2) {
                Swal.fire({
                    icon: "error",
                    text: "Scheme Name already exists",
                    timer: 2000,
                    showConfirmButton: false,
                });
            } else {
                Swal.fire({
                    icon: "error",
                    text: "Server Problem. Please Try Again...",
                    timer: 2000,
                    showConfirmButton: false,
                });
            }
        } catch (error) {
            console.error("Error adding scheme:", error);
        }
    };

    const updateScheme = async (event) => {
        event.preventDefault();

        try {
            const response = await axios.put(`/scheme_period/${editInput.id}`, {
                scheme_period_name: editInput.SchemeName,
                from_date: editInput.PeriodFrom,
                to_date: editInput.PeriodTo
            });

            if (response.data.success === 1) {
                Swal.fire({
                    icon: "success",
                    text: "Scheme Updated",
                    timer: 2000,
                    showConfirmButton: false,
                });
                fetchSchemes();
                setOpenEditModal(false);
            } else {
                Swal.fire({
                    icon: "error",
                    text: "Server Problem. Please Try Again...",
                    timer: 2000,
                    showConfirmButton: false,
                });
            }
        } catch (error) {
            console.error("Error updating scheme:", error);
        }
    };

    const deleteScheme = async () => {
        try {
            const response = await axios.delete(`/scheme_period/${editInput.id}`);

            if (response.data.success === 1) {
                Swal.fire({
                    icon: "success",
                    text: "Scheme Period Deleted",
                    timer: 2000,
                    showConfirmButton: false,
                });
                fetchSchemes();
                setOpenDeleteModal(false);
            } else {
                Swal.fire({
                    icon: "error",
                    text: "Server Problem. Please Try Again...",
                    timer: 2000,
                    showConfirmButton: false,
                });
            }
        } catch (error) {
            console.error("Error deleting scheme:", error);
        }
    };

    const data = Array.isArray(schemes) ?
        schemes.map((scheme) => ({
            SchemeName: scheme.scheme_period_name,
            PeriodFrom: scheme.from_date,
            PeriodTo: scheme.to_date,
            option: (
                <div style={{ display: 'flex' }}>
                    <Button color="warning"
                        onClick={() => {
                            setOpenEditModal(true);
                            setEditInput({ id: scheme.id, SchemeName: scheme.scheme_period_name, PeriodFrom: scheme.from_date, PeriodTo: scheme.to_date })
                        }}><FaPencilAlt /></Button>
                    {/*<Button color="failure" onClick={() => { setOpenDeleteModal(true); setEditInput({ id: scheme.id }) }} style={{ marginLeft: '5px' }}><FaTrashAlt /></Button>*/}
                </div>
            ),
        })) : [];

    const columns = [
        {
            name: "Scheme Name",
            selector: (row) => row.SchemeName,
            sortable: true,
        },
        {
            name: "Period From",
            selector: (row) => row.PeriodFrom,
            sortable: true,
        },
        {
            name: "Period To",
            selector: (row) => row.PeriodTo,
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
            (item.SchemeName && item.SchemeName.toLowerCase().includes(filterText.toLowerCase())) ||
            (item.PeriodFrom && item.PeriodFrom.toString().includes(filterText)) ||
            (item.PeriodTo && item.PeriodTo.toString().includes(filterText))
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
        <div className="p-4">
            <div className="p-4 rounded-lg dark:border-gray-700 overflow-x-auto mt-14">
                <div className="p-4 rounded-lg shadow bg-white">
                    <Button style={{ backgroundColor: '#FF8A27' }} onClick={() => setOpenAddModal(true)}>Add Scheme Period</Button>

                    <DataTable
                        title="Scheme Period List"
                        //columns={columns}
                        columns={[
                            { name: 'Scheme Peroid Name', selector: row => row.SchemeName, sortable: true },
                            { name: 'Period From', selector: row => row.PeriodFrom, sortable: true },
                            { name: 'Period To', selector: row => row.PeriodTo, sortable: true },
                            { name: 'Option', selector: row => row.option, sortable: false }
                        ]}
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

            <Modal show={openAddModal} size="md" popup onClose={() => { setOpenAddModal(false); setIsDuplicate(false); }}>
                <Modal.Header />
                <Modal.Body>
                    <div className="space-y-6">
                        <h3 className="text-xl font-medium text-gray-900 dark:text-white">Add Scheme Period</h3>
                        <form onSubmit={addScheme}>
                            <div>
                                <div className="mb-2 block">
                                    <Label htmlFor="SchemeName" value="Scheme Peroid Name" />
                                </div>
                                <TextInput
                                    id="SchemeName"
                                    name="SchemeName"
                                    type="text"
                                     autoComplete="off"
                                    required
                                    onChange={onChangeValue}
                                    color={isDuplicate ? "failure" : null}
                                    helperText={
                                        isDuplicate ? (
                                            <>
                                                <span className="font-medium">Oops!</span> Scheme Name already taken!
                                            </>
                                        ) : null
                                    }
                                />
                            </div>
                            <br />
                            <div>
                                <div className="mb-2 block">
                                    <Label htmlFor="PeriodFrom" value="Period From" />
                                </div>
                                <TextInput
                                    id="PeriodFrom"
                                    name="PeriodFrom"
                                    type="date"
                                     autoComplete="off"
                                    required
                                    value={periodFrom}
                                    // min={getCurrentDate()}
                                    onChange={onChangeValue}
                                />
                            </div>
                            <br />
                            <div>
                                <div className="mb-2 block">
                                    <Label htmlFor="PeriodTo" value="Period To" />
                                </div>
                                <TextInput
                                    id="PeriodTo"
                                    name="PeriodTo"
                                    type="date"
                                     autoComplete="off"
                                    required
                                    value={periodTo}
                                    min={periodFrom}
                                    onChange={onChangeValue}
                                />
                            </div>
                            <br />
                            <div className="flex justify-center gap-4">
                                <Button style={{ backgroundColor: '#FF8A27' }} type="submit">Submit</Button>
                                <Button color="gray" onClick={() => { setOpenAddModal(false); setIsDuplicate(false); }}>Cancel</Button>
                            </div>
                        </form>
                    </div>
                </Modal.Body>
            </Modal>

            <Modal show={openEditModal} size="md" popup onClose={() => setOpenEditModal(false)}>
                <Modal.Header />
                <Modal.Body>
                    <div className="space-y-6">
                        <h3 className="text-xl font-medium text-gray-900 dark:text-white">Edit Scheme Peroid</h3>
                        <form onSubmit={updateScheme}>
                            <div>
                                <div className="mb-2 block">
                                    <Label htmlFor="SchemeName" value="Scheme Peroid Name" />
                                </div>
                                <TextInput id="SchemeName" name="SchemeName" type="text"  autoComplete="off" required value={editInput.SchemeName} onChange={onEditChangeValue} />
                            </div>
                            <br />
                            <div>
                                <div className="mb-2 block">
                                    <Label htmlFor="PeriodFrom" value="Period From" />
                                </div>
                                <TextInput
                                    id="PeriodFrom"
                                    name="PeriodFrom"
                                    type="date"
                                    required
                                     autoComplete="off"
                                    value={editInput.PeriodFrom}
                                    // min={getCurrentDate()}
                                    onChange={onEditChangeValue}
                                />
                            </div>
                            <br />
                            <div>
                                <div className="mb-2 block">
                                    <Label htmlFor="PeriodTo" value="Period To" />
                                </div>
                                <TextInput
                                    id="PeriodTo"
                                    name="PeriodTo"
                                    type="date"
                                    required
                                     autoComplete="off"
                                    value={editInput.PeriodTo}
                                    min={editInput.PeriodFrom}
                                    onChange={onEditChangeValue}
                                />
                            </div>
                            <br />
                            <div className="flex justify-center gap-4">
                                <Button style={{ backgroundColor: '#FF8A27' }} type="submit">Submit</Button>
                                <Button color="gray" onClick={() => setOpenEditModal(false)}>Cancel</Button>
                            </div>
                        </form>
                    </div>
                </Modal.Body>
            </Modal>

            <Modal show={openDeleteModal} size="md" onClose={() => setOpenDeleteModal(false)} popup>
                <Modal.Header />
                <Modal.Body>
                    <div className="text-center">
                        <HiOutlineExclamationCircle className="mx-auto mb-4 h-14 w-14 text-gray-400 dark:text-gray-200" />
                        <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
                            Are you sure you want to delete this scheme Period?
                        </h3>
                        <div className="flex justify-center gap-4">
                            <Button color="warning" onClick={() => deleteScheme()}>Yes</Button>
                            <Button color="failure" onClick={() => setOpenDeleteModal(false)}>Cancel</Button>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
        </div>
    );
}


export default SchemePeriod;
