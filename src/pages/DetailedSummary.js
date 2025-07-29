import React, { useState, useMemo, useEffect } from "react";
import styled from "styled-components";
import DataTable from "react-data-table-component";
import { Button, Label, TextInput, Select, Table } from 'flowbite-react';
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



function DetailedSummary() {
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
            name: "Dealer Id/Employee Name",
            selector: (row) => row.sid,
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
                    <div className="flex gap-4">
                        <div className="w-1/2">
                            <div className="mb-2 block  ">
                                <Label htmlFor="password" value="Scheme Name" />
                            </div>
                            <Select id="type" name="type"  >
                                <option>Select an option</option>
                                <option>Scheme1</option>
                                <option>Scheme2</option>
                            </Select>
                        </div>
                        <div className="w-1/2">
                            <div style={{ display: 'flex' }}>
                                <Button className="mt-7 " style={{ backgroundColor: '#FF8A27' }} type="button">
                                    {"Search"}
                                </Button>
                               
                                <Button className="ms-2 mt-7 " style={{ backgroundColor: '#FF8A27' }} type="button">
                                    {"Excel Export"}
                                </Button>
                            </div>

                        </div>
                    </div>
                    <br />
                    <table className="w-full leading-normal">
                        <thead>
                            <tr>
                                <th className="px-2 py-2 border-0 border-gray-200 text-gray-900 text-sm bg-light-blue-100">
                                    Scheme Id
                                </th>
                                <th className="px-2 py-2 border-0 border-gray-200 text-sm text-gray-900 bg-light-green-100">
                                    Scheme Name
                                </th>
                                <th className="px-2 py-2 border-0 border-gray-200 text-gray-900 text-sm bg-light-yellow-100">
                                    Period From
                                </th>
                                <th className="px-2 py-2 border-0 border-gray-200 text-gray-900 text-sm bg-light-pink-100">
                                    Period To
                                </th>
                                <th className="px-2 py-2 border-0 border-gray-200 text-gray-900 text-sm bg-light-purple-100">
                                    Sales Quantity
                                </th>
                                <th className="px-2 py-2 border-0 border-gray-200 text-gray-900 text-sm bg-light-orange-100">
                                    Sales Value
                                </th>
                                <th className="px-2 py-2 border-0 border-gray-200 text-gray-900 text-sm bg-light-teal-100">
                                    Payout
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="px-5 py-3 border-b-2 border-gray-200 bg-light-blue text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                    4
                                </td>
                                <td className="px-5 py-3 border-b-2 border-gray-200 bg-light-green text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                    AAA
                                </td>
                                <td className="px-5 py-3 border-b-2 border-gray-200 bg-light-yellow text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                    12-07-2024
                                </td>
                                <td className="px-5 py-3 border-b-2 border-gray-200 bg-light-pink text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                    15-07-2024
                                </td>
                                <td className="px-5 py-3 border-b-2 border-gray-200 bg-light-purple text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                    10
                                </td>
                                <td className="px-5 py-3 border-b-2 border-gray-200 bg-light-orange text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                    5
                                </td>
                                <td className="px-5 py-3 border-b-2 border-gray-200 bg-light-teal text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                    89
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <br />
                    <DataTable
                        title="Details"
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

export default DetailedSummary;
