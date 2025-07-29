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



function PayoutDetails() {
    const [filterText, setFilterText] = useState("");
    const [resetPaginationToggle, setResetPaginationToggle] = useState(false);
    const navigate = useNavigate();
    const [Scheme, setScheme] = useState({});
    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    const [deleteId, setdeleteId] = useState();

    useEffect(() => {

    }, []);

    //   const Fetchscheme = async () => {
    //     try {
    //       const response = await axios.get("/scheme/");
    //       const SchemeData = response.data;
    //       setScheme(SchemeData);
    //       console.log(SchemeData)
    //     } catch (error) {
    //       console.error("Error fetching Model data:", error);
    //     }
    //   };

    //   const data = Scheme.schemes
    //     ? Scheme.schemes.map((S) => ({

    //       sname: S.SchemeID,
    //       fdate: S.period.FromDate,
    //       tdate: S.period.ToDate,
    //       basedon: S.sales_data.BasedOn,
    //       ptype: S.sales_data.PayoutType,
    //       category: S.sales_data.Category,
    //       applicableTo: S.sales_data.ApplicableTo,
    //       type: S.sales_data.Type,
    //       schemetype: S.sales_data.SchemeType,
    //       option: (
    //         <div style={{ display: 'flex' }}>
    //           <Button color="warning" onClick={() => navigate(`/schemeupdate/?id=${S.SchemeID}`)}><FaPencilAlt /></Button>
    //           <Button color="failure" onClick={() => { setOpenDeleteModal(true); setdeleteId(S.SchemeID) }} style={{ marginLeft: '5px' }}><FaTrashAlt /></Button>
    //         </div>
    //       ),
    //     }))
    //     : [];

    const data = [
        {
            sid: 1,
            sname: "AAA",
            fdate: "12-07-2024",
            tdate: "15-07-2024",
            squantity: 12,
            svalue: 45,
            payout: 340
        },
        {
            sid: 1,
            sname: "AAA",
            fdate: "12-07-2024",
            tdate: "15-07-2024",
            squantity: 12,
            svalue: 45,
            payout: 340
        },
    ]



    const columns = [
        {
            name: "Scheme Id",
            selector: (row) => row.sid,
            sortable: true,
        },
        {
            name: "Scheme Name",
            selector: (row) => row.sname,
            sortable: true,
        },
        {
            name: " Period From",
            selector: (row) => row.fdate,
            sortable: true,
        },
        {
            name: "Period To",
            selector: (row) => row.tdate,
            sortable: true,
        },

        {
            name: "Sales Quantity",
            selector: (row) => row.squantity,
            sortable: true,
        },
        {
            name: "Sales Value",
            selector: (row) => row.svalue,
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
            item.sname &&
            item.sname.toLowerCase().includes(filterText.toLowerCase()) ||
            item.fdate &&
            item.fdate.toLowerCase().includes(filterText.toLowerCase()) ||
            item.tdate &&
            item.tdate.toLowerCase().includes(filterText.toLowerCase()) ||
            item.squantity &&
            item.squantity.toString().includes(filterText) ||
            item.svalue &&
            item.svalue.toString().includes(filterText) ||
            item.payout &&
            item.svalue.toString().includes(filterText)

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

export default PayoutDetails;
