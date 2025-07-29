import React, { useState, useMemo, useEffect } from "react";
import styled from "styled-components";
import DataTable from "react-data-table-component";
import { Button, Checkbox, Label, Modal, TextInput } from 'flowbite-react';
import { FaPencilAlt, FaTrashAlt } from "react-icons/fa";
import { HiOutlineExclamationCircle } from 'react-icons/hi';

import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.css';
import 'flowbite/dist/flowbite.css';
import '../style/datatablestyle.css';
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



function Createadmin() {
  const [filterText, setFilterText] = useState("");
  const [resetPaginationToggle, setResetPaginationToggle] = useState(false);
  const [openAddModal, setOpenAddModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    // Fetch or initialize data if needed
  }, []);

  const data = [
    {
      id: 1,
      uname: "praba",
      password: "praba123",
      option: "edit",
    },
    {
      id: 2,
      uname: "john",
      password: "john123",
      option: "edit",
    },
    {
      id: 3,
      uname: "doe",
      password: "doe123",
      option: "edit",
    },
  ];

  const columns = [
    {
      name: "#",
      selector: (row) => row.id,
      sortable: true,
    },
    {
      name: "User name",
      selector: (row) => row.uname,
      sortable: true,
    },
    {
      name: "Password",
      selector: (row) => row.password,
      sortable: true,
    },
    {
      name: "Option",
      selector: (row) => row.option,
      sortable: true,
      cell: (row) => (
        <>
          <Button color="warning" onClick={() => setOpenEditModal(true)}><FaPencilAlt /></Button>
          <Button color="failure" onClick={() => setOpenDeleteModal(true)} style={{ marginLeft: '5px' }}><FaTrashAlt /></Button>
        </>
      )
    },
  ];

  const filteredItems = data.filter(
    (item) =>
      item.uname &&
      item.uname.toLowerCase().includes(filterText.toLowerCase())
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

  const handleEdit = (row) => {
    setSelectedCategory(row);
    setOpenEditModal(true);
  };

  const handleDelete = (row) => {
    setSelectedCategory(row);
    setOpenDeleteModal(true);
  };

  return (
    <div className="p-4 ">
      <div className="p-4 rounded-lg dark:border-gray-700 overflow-x-auto b  mt-14">
        <div className="p-4 rounded-lg shadow bg-white">
          <Button style={{ backgroundColor: '#FF8A27' }} onClick={() => setOpenAddModal(true)}>Add Admin</Button>
          <DataTable
            title="Admin List"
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
      <Modal show={openAddModal} size="md" popup onClose={() => setOpenAddModal(false)}>
        <Modal.Header />
        <Modal.Body>
          <div className="space-y-6">
            <h3 className="text-xl font-medium text-gray-900 dark:text-white">Add Admin</h3>
            <form>
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="cname" value="User Name" />
                </div>
                <TextInput id="uname" name="uname" type="text" required />
              </div>
              <br />
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="pname" value="Password" />
                </div>
                <TextInput id="pname" name="pname" type="text" required />
              </div>
              <br />
              <div className="flex justify-center gap-4">
                <Button  style={{ backgroundColor: '#FF8A27' }} type="submit">Submit</Button>
                <Button color="gray" onClick={() => setOpenAddModal(false)}>Cancel</Button>
              </div>
            </form>
          </div>
        </Modal.Body>
      </Modal>

      <Modal show={openEditModal} size="md" popup onClose={() => setOpenEditModal(false)}>
        <Modal.Header />
        <Modal.Body>
          <div className="space-y-6">
            <h3 className="text-xl font-medium text-gray-900 dark:text-white">Edit Admin</h3>
            <form>
            <div>
                <div className="mb-2 block">
                  <Label htmlFor="cname" value="User Name" />
                </div>
                <TextInput id="uname" name="uname" type="text" required />
              </div>
              <br />
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="pname" value="Password" />
                </div>
                <TextInput id="pname" name="pname" type="text" required />
              </div>
              <br />
              <div className="flex justify-center gap-4">
                <Button  style={{ backgroundColor: '#FF8A27' }} type="submit">Submit</Button>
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
              Are you sure you want to delete this admin?
            </h3>
            <div className="flex justify-center gap-4">
              <Button  style={{ backgroundColor: '#FF8A27' }}>Yes</Button>
              <Button color="gray" onClick={() => setOpenDeleteModal(false)}>Cancel</Button>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default Createadmin;
