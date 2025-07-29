import React, { useState, useMemo, useEffect } from "react";
import styled from "styled-components";
import DataTable from "react-data-table-component";
import { Button, Checkbox, Label, Modal, TextInput } from 'flowbite-react';
import { FaPencilAlt, FaTrashAlt } from "react-icons/fa";
import { HiOutlineExclamationCircle } from 'react-icons/hi';
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.css';
import 'flowbite/dist/flowbite.css';
import '../style/datatablestyle.css';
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



function PayoutView() {
    const [filterText, setFilterText] = useState("");
    const [resetPaginationToggle, setResetPaginationToggle] = useState(false);
    const navigate = useNavigate();
    const [Scheme, setScheme] = useState({});
    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    const [deleteId, setdeleteId] = useState();

    useEffect(() => {

    }, []);

   

    const data = [
        {
            "count": 312,
            "dealer_code": "503006479",
            "model_id": 1956,
            "model_no": "A59 (4+128)",
            "oec_code": "503006397",
            "payout": 24336,
            "total_retail_price":"4367688"
        },
       
    ]



    const columns = [
        {
            name: "Dealer code",
            selector: (row) => row.dealer_code,
            sortable: true,
        },
        {
            name: "Model",
            selector: (row) => row.model_no,
            sortable: true,
        },
        {
            name: "Sales Count",
            selector: (row) => row.count,
            sortable: true,
        },
        {
            name: "Total Retail Price",
            selector: (row) => row.total_retail_price,
            sortable: true,
        },

        {
            name: "OEC Code",
            selector: (row) => row.oec_code,
            sortable: true,
        },
        {
            name: "Payout",
            selector: (row) => row.payout,
            sortable: true,
        },

    ];

    const filteredItems = data.filter(
        (item) =>
            item.dealer_code &&
            item.dealer_code.toLowerCase().includes(filterText.toLowerCase()) ||
            item.model_no &&
            item.model_no.toLowerCase().includes(filterText.toLowerCase())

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
            <div className="p-4 rounded-lg dark:border-gray-700 overflow-x-auto b  mt-14" >
                <div className="p-4 rounded-lg shadow bg-white">
                    <Button className="mt-7 " style={{ backgroundColor: '#FF8A27' }} type="button">
                        {"Excel Export"}
                    </Button>
                    <DataTable
                        title="Payout Details List"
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
}

export default PayoutView;
