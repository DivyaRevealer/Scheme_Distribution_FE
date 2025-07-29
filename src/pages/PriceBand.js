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



function PriceBand() {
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
        setInput({ ...Input, [e.target.name]: e.target.value, });
        if (e.target.name === 'PriceBandName') {
            const filteredTypes = Priceband.filter(item =>
                item.price_band_name.toLowerCase() === e.target.value.toLowerCase()
            );
            setIsDuplicate(filteredTypes.length > 0);
        }
    };
    const [EditInput, setEditInput] = useState({});


    const onEditChangeValue = (e) => {
        setEditInput({ ...EditInput, [e.target.name]: e.target.value, });

    };

    useEffect(() => {
        if (Object.values(Priceband).length === 0 && load) {
        fetchPriceband();
        }
    }, [Priceband, load]);

    const fetchPriceband = async () => {
        try {
            const response = await axios.get("/priceband/");
            const PricebandData = response.data;
            setPriceband(PricebandData);
            setLoad(false);
            console.log(PricebandData)
        } catch (error) {
            console.error("Error fetching Model data:", error);
        }
    };

    const addPriceBand = async (event) => {

        event.preventDefault();
        if ( parseInt(Input.PriceFrom) > 0 && parseInt(Input.PriceTo) > 0 && parseInt(Input.PriceFrom) < parseInt(Input.PriceTo)) {
            try {
                axios
                    .post(`/priceband/`, {
                        price_band_name: Input.PriceBandName,
                        price_from: Input.PriceFrom,
                        price_to: Input.PriceTo
                    })
                    .then((res) => {
                        if (res.data.success === 1) {
                            Swal.fire({
                                icon: "success",
                                text: "Price Band  Created",
                                type: "success",
                                timer: 2000,
                                showConfirmButton: false,
                            });
                            fetchPriceband();
                            setOpenAddModal(false);
                            setIsDuplicate(false);

                        }
                        else if (res.data.success === 2) {
                            Swal.fire({
                                icon: "error",
                                text: "Price Band Name already exists...",
                                type: "error",
                                timer: 2000,
                                showConfirmButton: false,
                            });

                        }
                        else {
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
        }
        else {
            Swal.fire({
                icon: "error",
                text: "Please Check the values...",
                type: "error",
                timer: 2000,
                showConfirmButton: false,
            });

        }

    };

    const updatePriceBand = async (event) => {

        event.preventDefault();
       
        if (parseInt(EditInput.PriceFrom) > 0 && parseInt(EditInput.PriceTo) > 0 && parseInt(EditInput.PriceFrom) < parseInt(EditInput.PriceTo)) {
            try {
                axios
                    .put(`/priceband/${EditInput.id}`, {
                        price_band_name: EditInput.PriceBandName,
                        price_from: EditInput.PriceFrom,
                        price_to: EditInput.PriceTo
                    })
                    .then((res) => {
                        if (res.data.success === 1) {
                            Swal.fire({
                                icon: "success",
                                text: "Price Band  Created",
                                type: "success",
                                timer: 2000,
                                showConfirmButton: false,
                            });
                            fetchPriceband();
                            setOpenEditModal(false);

                        }
                        else {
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
        }
        else {
            Swal.fire({
                icon: "error",
                text: "Please Check the values...",
                type: "error",
                timer: 2000,
                showConfirmButton: false,
            });

        }
    

    };

    const deletePriceBand = async () => {
        try {
            axios
                .delete(`/priceband/${EditInput.id}`)
                .then((res) => {
                    if (res.data.success === 1) {
                        Swal.fire({
                            icon: "success",
                            text: "Model Group  deleted",
                            type: "success",
                            timer: 2000,
                            showConfirmButton: false,
                        });
                        fetchPriceband();
                        setOpenDeleteModal(false);

                    }
                    else {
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

    const data = Array.isArray(Priceband) ?
        Priceband.map((PB) => ({
            PriceBandName: PB.price_band_name,
            PriceFrom: PB.price_from,
            PriceTo: PB.price_to,
            option: (
                <div style={{ display: 'flex' }}>
                    <Button color="warning"
                        onClick={() => {
                            setOpenEditModal(true);
                            setEditInput({ id: PB.id, PriceBandName: PB.price_band_name, PriceFrom: PB.price_from, PriceTo: PB.price_to })
                        }}><FaPencilAlt /></Button>
                    {/*<Button color="failure" onClick={() => { setOpenDeleteModal(true); setEditInput({ id: PB.id }) }} style={{ marginLeft: '5px' }}><FaTrashAlt /></Button> */}
                </div>
            ),
        })) : [];



    const columns = [

        {
            name: "Name",
            selector: (row) => row.PriceBandName,
            sortable: true,
        },
        {
            name: "Price From",
            selector: (row) => row.PriceFrom,
            sortable: true,
        },
        {
            name: "Price To",
            selector: (row) => row.PriceTo,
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
            (item.PriceBandName && item.PriceBandName.toLowerCase().includes(filterText.toLowerCase())) ||
            (item.PriceFrom && item.PriceFrom.toString().includes(filterText)) ||
            (item.PriceTo && item.PriceTo.toString().includes(filterText))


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
                    <Button style={{ backgroundColor: '#FF8A27' }} onClick={() => setOpenAddModal(true)}  >Add Price Band</Button>

                    <DataTable
                        title="Price Band List"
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
            <Modal show={openAddModal} size="md" popup onClose={() => {setOpenAddModal(false); setIsDuplicate(false);}}>
                <Modal.Header />
                <Modal.Body>
                    <div className="space-y-6">
                        <h3 className="text-xl font-medium text-gray-900  dark:text-white">Add Price Band</h3>
                        <form onSubmit={addPriceBand}>
                            <div>
                                <div className="mb-2 block">
                                    <Label htmlFor="cname" value="Price Band name" />
                                </div>
                                <TextInput
                                    id="PriceBandName"
                                    name="PriceBandName"
                                    type="text"
                                     autoComplete="off"
                                    required
                                    onChange={onChangeValue}
                                    color={isDuplicate ? "failure" : null}
                                    helperText={
                                        isDuplicate ? (
                                            <>
                                                <span className="font-medium">Oops!</span> Price Band Name already taken!
                                            </>
                                        ) : null
                                    }
                                />
                                {/* <TextInput id="PriceBandName" name="PriceBandName" type="text" required onChange={(e) => onChangeValue(e)} /> */}
                            </div>
                            <br />
                            <div>
                                <div className="mb-2 block">
                                    <Label htmlFor="pname" value="Range From" />
                                </div>
                                <TextInput id="PriceFrom" name="PriceFrom" type="number" min={0} autoComplete="off"  required onChange={(e) => onChangeValue(e)} />


                            </div>
                            <br />
                            <div>
                                <div className="mb-2 block">
                                    <Label htmlFor="pname" value="RangeTo" />
                                </div>
                                <TextInput id="PriceTo" name="PriceTo" type="number"  autoComplete="off" required onChange={(e) => onChangeValue(e)} />


                            </div>
                            <br />
                            <div className="flex justify-center gap-4">
                                <Button style={{ backgroundColor: '#FF8A27' }} type="submit">Submit</Button>
                                <Button color="gray" onClick={() => {setOpenAddModal(false); setIsDuplicate(false);}}>Cancel</Button>
                            </div>
                        </form>
                    </div>
                </Modal.Body>
            </Modal>

            <Modal show={openEditModal} size="md" popup onClose={() => setOpenEditModal(false)}>
                <Modal.Header />
                <Modal.Body>
                    <div className="space-y-6">
                        <h3 className="text-xl font-medium text-gray-900 dark:text-white">Edit Price Band</h3>
                        <form onSubmit={updatePriceBand}>
                            <div>
                                <div className="mb-2 block">
                                    <Label htmlFor="cname" value="Price Band name" />
                                </div>
                                <TextInput id="PriceBandName" name="PriceBandName"  autoComplete="off" type="text"  required value={EditInput.PriceBandName} onChange={(e) => onEditChangeValue(e)} />
                            </div>
                            <br />
                            <div>
                                <div className="mb-2 block">
                                    <Label htmlFor="pname" value="Price From" />
                                </div>
                                <TextInput id="PriceFrom" name="PriceFrom" type="number" min={0}  autoComplete="off" required value={EditInput.PriceFrom} onChange={(e) => onEditChangeValue(e)} />


                            </div>
                            <br />
                            <div>
                                <div className="mb-2 block">
                                    <Label htmlFor="pname" value="Price To" />
                                </div>
                                <TextInput id="PriceTo" name="PriceTo" type="number"  autoComplete="off" required value={EditInput.PriceTo} onChange={(e) => onEditChangeValue(e)} />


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
                            Are you sure you want to delete this price band?
                        </h3>
                        <div className="flex justify-center gap-4">
                            <Button style={{ backgroundColor: '#FF8A27' }} onClick={() => deletePriceBand()}>Yes</Button>
                            <Button color="gray" onClick={() => setOpenDeleteModal(false)}>Cancel</Button>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
        </div>
    );
}

export default PriceBand;
