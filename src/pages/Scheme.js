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

function Scheme() {
  const [filterText, setFilterText] = useState("");
  const [resetPaginationToggle, setResetPaginationToggle] = useState(false);
  const navigate = useNavigate();
  const [Scheme, setScheme] = useState({});
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteId, setdeleteId] = useState();
  const [load, setLoad] = useState(true);

  useEffect(() => {
    if (Object.values(Scheme).length === 0 && load) {
      Fetchscheme();
    }
  }, [Scheme, load]);

  const Fetchscheme = async () => {
    try {
      const response = await axios.get("/scheme/");
      const SchemeData = response.data;
      console.log(SchemeData);
      setScheme(SchemeData);
      setLoad(false);
    } catch (error) {
      console.error("Error fetching Model data:", error);
    }
  };

  // const data = Scheme.schemes
  //   ? Scheme.schemes.map((S) => ({
  //     sname: S.SchemeName,
  //     fdate: S.period.FromDate,
  //     tdate: S.period.ToDate,
  //     basedon: S.sales_data.BasedOn,
  //     ptype: S.sales_data.PayoutType,
  //     category: S.sales_data.Category,
  //     applicableTo: S.sales_data.ApplicableTo,
  //     type: S.sales_data.Type,
  //     schemetype: S.sales_data.SchemeType,
  //     option: (
  //       <div style={{ display: 'flex' }}>
  //         <Button color="warning" onClick={() => navigate(`/schemeupdate/?id=${S.SchemeID}`)}><FaPencilAlt /></Button>
  //         <Button color="failure" onClick={() => { setOpenDeleteModal(true); setdeleteId(S.SchemeID) }} style={{ marginLeft: '5px' }}><FaTrashAlt /></Button>
  //       </div>
  //     ),
  //   }))
  //   : [];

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
    "Target Based":"Target Based"
  };

  const data = Array.isArray(Scheme)
    ? Scheme.map((s) => ({
        sname: s.schemename,
        speroid: s.periodid,
        stype: schemes[s.schemetypeid] , 
        basedon: s.basedon,
        model: s.modeltype,
        productcategory: s.productcategoryid,
        applicableTo: s.applicabletoid,
        payoutsettlement: s.payoutsettlement,
        option: (
          <div style={{ display: "flex" }}>
            {s.schemetypeid === "Sell-in Bonanza" &&
              <Button
              color="success"
              onClick={() => navigate(`/Datebifurcation/?id=${s.id}&type=${s.schemetypeid}`)}
            >
              <MdOutlineDateRange />
            </Button>
            }
            
           
            <Button
              color="warning"
              style={{ marginLeft: "5px" }}
              onClick={() =>
                navigate(`/schemeupdate/?id=${s.id}&type=${s.schemetypeid}`)
              }
            >
              <FaPencilAlt />
            </Button>
          
            <Button
              color="failure"
              onClick={() => {
                {setOpenDeleteModal(true);
                  setdeleteId(s.id)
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

  const deleteScheme = async () => {
    try {
      axios.delete(`/scheme/${deleteId}`).then((res) => {
        if (res.data.success === 1) {
          Swal.fire({
            icon: "success",
            text: "Scheme deleted",
            type: "success",
            timer: 2000,
            showConfirmButton: false,
          });
          Fetchscheme();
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
      cell: (row) => <div title={row.sname}>{row.sname}</div>,
      width: "250px"
    },
    {
      name: "Peroid",
      selector: (row) => row.speroid,
      sortable: true,
      cell: (row) => <div title={row.speroid}>{row.speroid}</div>,
      width: "200px"
    },
    {
      name: "Type",
      selector: (row) => row.stype,
      sortable: true,
      cell: (row) => <div title={row.stype}>{row.stype}</div>,
      width: "200px"
    },
    {
      name: "Based On",
      selector: (row) => row.basedon,
      sortable: true,
      cell: (row) => <div title={row.basedon}>{row.basedon}</div>,
      width: "110px"
    },
    {
      name: "Model",
      selector: (row) => row.model,
      sortable: true,
      cell: (row) => <div title={row.model}>{row.model}</div>,
      width: "90px"
    },
    {
      name: "Product Category",
      selector: (row) => row.productcategory,
      sortable: true,
      cell: (row) => <div title={row.productcategory}>{row.productcategory}</div>,
      width: "150px"
    },
    {
      name: "Applicable To",
      selector: (row) => row.applicableTo,
      sortable: true,
      cell: (row) => <div title={row.applicableTo}>{row.applicableTo}</div>,  
      width: "130px"
    },
    {
      name: "Payout Settlement",
      selector: (row) => row.payoutsettlement,
      sortable: true,
      cell: (row) => <div title={row.payoutsettlement}>{row.payoutsettlement}</div>,
      width: "150px"
    },
    {
      name: "Option",
      selector: (row) => row.option,
      sortable: true,
      width: "200px", // You can adjust the grow property as desired
      grow: 2,
    },
  ];
  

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
            onClick={() => navigate("/schemecreation")}
          >
            Scheme Creation
          </Button>
          <DataTable
            title="Scheme List"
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
              Are you sure you want to delete this scheme?
            </h3>
            <div className="flex justify-center gap-4">
              <Button
                style={{ backgroundColor: "#FF8A27" }}
                onClick={() => deleteScheme()}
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

export default Scheme;
