import React, { useState, useMemo, useEffect } from "react";
import styled from "styled-components";
import DataTable from "react-data-table-component";
import { Button, Checkbox, Label, Modal, TextInput,  FileInput } from "flowbite-react";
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

function Modalgroup() {
  const [filterText, setFilterText] = useState("");
  const [resetPaginationToggle, setResetPaginationToggle] = useState(false);
  const [openAddModal, setOpenAddModal] = useState(false);
  const [openAddModalexcel, setOpenAddModalexcel] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [Model, setModel] = useState([]);
  const [ModelLoad, setModelLoad] = useState(true);
  const [ModelGroup, setModelGroup] = useState([]);
  const [ModelGroupLoad, setModelGroupLoad] = useState(true);
  const [isDuplicate, setIsDuplicate] = useState(false);
  const [productcategory, setproductcategory] = useState([]);
  const [productcategoryLoad, setproductcategoryLoad] = useState(true);
  const [Input, setInput] = useState({});
  const [setNewmodel, Newmodel] = useState({});
  const [EditInput, setEditInput] = useState({});
  // const [category, setcategory] = useState('');

  const [Finalload, setFinalload] = useState(true);
 

  const [filteredModels, setFilteredModels] = useState([]);

  const onChangeValue = (e) => {
    console.log(Input);

    setInput({ ...Input, [e.target.name]: e.target.value });

    if (e.target.name === "model_group_name") {
      const filteredTypes = ModelGroup.filter(
        (item) =>
          item.model_group_name.toLowerCase() === e.target.value.toLowerCase()
      );
      setIsDuplicate(filteredTypes.length > 0);
    }

    if (e.target.name === "category") {
      setSelectedValue([]);
    }
  };

  const onEditChangeValue = (e) => {
    setEditInput({ ...EditInput, [e.target.name]: e.target.value });
    if (e.target.name === "category_name") {
      setSelectedValue([]);
    }
  };

  useEffect(() => {
    if (Object.values(Model).length === 0 && ModelLoad) {
      fetchmodel();
    }
    if (Object.values(ModelGroup).length === 0 && ModelGroupLoad) {
      fetchmodelGroup();
    }
    if (Object.values(productcategory).length === 0 && productcategoryLoad) {
      fetchproductcategory();
    }
    setTimeout(() => (Model ? setFinalload(false) : setFinalload(true)), 3000);
  }, [Model, ModelGroup, productcategory]);

  const fetchproductcategory = async () => {
    try {
      const response = await axios.get("/product_category/");
      const productcategoryData = response.data;
      setproductcategory(productcategoryData);
      setproductcategoryLoad(false);
    } catch (error) {
      console.error("Error fetching productcategory data:", error);
    }
  };
  const fetchmodel = async () => {
    try {
      const response = await axios.get("/model/");
      const ModelData = response.data;
      console.log("Fetched Model data:", ModelData);
      setModel(ModelData);
      setModelLoad(false);
      // setFinalload(false);
      console.log(Model);
    } catch (error) {
      console.error("Error fetching Model data:", error);
    }
  };

  const fetchmodelGroup = async () => {
    try {
      const response = await axios.get("/modelgroup/");
      const ModelGroupData = response.data;
      setModelGroup(ModelGroupData);
      setModelGroupLoad(false);
      console.log(ModelGroupData);
    } catch (error) {
      console.error("Error fetching Model data:", error);
    }
  };

  const addmodelGroup = async (event) => {
    event.preventDefault();

    let modelIdArray = [];

    selectedValue.forEach((item) => {
      modelIdArray.push(item.model_id);
    });

    if (selectedValue !== 0) {
      try {
        axios
          .post(`/modelgroup/`, {
            model_group_name: Input.model_group_name,
            category_name: Input.category,
            model_ids: modelIdArray,
          })
          .then((res) => {
            if (res.data.success === 1) {
              Swal.fire({
                icon: "success",
                text: "Model Group  Created",
                type: "success",
                timer: 2000,
                showConfirmButton: false,
              });
              fetchmodel();
              fetchmodelGroup();
              setOpenAddModal(false);
              setIsDuplicate(false);
            } else if (res.data.success === 2) {
              Swal.fire({
                icon: "error",
                text: "Model Group Name already exists...",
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
        text: "Please Fill All Fields...",
        type: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  const addmodelGroupexcel = async (event) => {
    event.preventDefault();
  
    const role = sessionStorage.getItem("flag");
    const user = sessionStorage.getItem("user");
  
    // Validation
    if (!Input.model_group_name || !Input.category || !user || !Input.file) {
      Swal.fire({
        icon: "error",
        text: "Please fill all required fields.",
        timer: 2000,
        showConfirmButton: false,
      });
      return;
    }
  
    // Prepare form data
    const formData = new FormData();
    formData.append("model_group_name", Input.model_group_name);
    formData.append("category_name", Input.category);
    formData.append("username", user);
    formData.append("role", role);
    formData.append("model_group_file", Input.file);
  
    try {
      console.log(formData);
      const response = await axios.post(`/modelgroup/eupload`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
  
      if (response.data.success === 1) {
        Swal.fire({
          icon: "success",
          text: "Model Group Created",
          timer: 2000,
          showConfirmButton: false,
        });
        fetchmodel();
        fetchmodelGroup();
        setOpenAddModalexcel(false);
        setIsDuplicate(false);
      } else if (response.data.success === 2) {
        Swal.fire({
          icon: "error",
          text: "Model Group Name already exists.",
          timer: 2000,
          showConfirmButton: false,
        });
      } else {
        Swal.fire({
          icon: "error",
          text: "Server problem. Please try again.",
          timer: 2000,
          showConfirmButton: false,
        });
      }
    } catch (error) {
      console.error("Error during the request:", error);
      Swal.fire({
        icon: "error",
        text: "An unexpected error occurred. Please try again.",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };
  
  const updatemodelGroup = async (event) => {
    event.preventDefault();

    let modelIdArray = [];

    selectedValue.forEach((item) => {
      modelIdArray.push(item.model_id);
    });

    try {
      axios
        .put(`/modelgroup/${EditInput.id}`, {
          model_group_name: EditInput.model_group_name,
          category_name: EditInput.category_name,
          model_ids: modelIdArray,
        })
        .then((res) => {
          if (res.data.success === 1) {
            Swal.fire({
              icon: "success",
              text: "Model Group Updated",
              type: "success",
              timer: 2000,
              showConfirmButton: false,
            });
            fetchmodel();
            fetchmodelGroup();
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
  };

  const deletemodelGroup = async () => {
    try {
      axios.delete(`/modelgroup/${EditInput.id}`).then((res) => {
        if (res.data.success === 1) {
          Swal.fire({
            icon: "success",
            text: "Model Group  deleted",
            type: "success",
            timer: 2000,
            showConfirmButton: false,
          });
          fetchmodelGroup();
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

  const data = Array.isArray(ModelGroup)
    ? ModelGroup.map((MG) => ({
        name: MG.model_group_name,
        model: MG.models.map((model) => model.model_name).join(", "),
        category: MG.category_finname,
        option: (
          <div style={{ display: "flex" }}>
            <Button
              color="warning"
              onClick={() => {
                setOpenEditModal(true);
                const transformedModels = MG.models.map((m) => ({
                  model_id: m.model_id,
                  model_name: m.model_name,
                }));
                setSelectedValue(transformedModels);
                setEditInput({
                  id: MG.model_group_id,
                  model_group_name: MG.model_group_name,
                  category_name: MG.category_name,
                });
              }}
            >
              <FaPencilAlt />
            </Button>
            {/*<Button color="failure" onClick={() => {setOpenDeleteModal(true); setEditInput({id:MG.model_group_id})}} style={{ marginLeft: '5px' }}><FaTrashAlt /></Button>*/}
          </div>
        ),
      }))
    : [];

  const columns = [
    {
      name: "Name",
      selector: (row) => row.name,
      sortable: true,
    },
    {
      name: "Categories",
      selector: (row) => row.category,
      sortable: true,
      wrap: true,
    },
    {
      name: "Models",
      selector: (row) => row.model,
      sortable: true,
      wrap: true,
    },
    {
      name: "Option",
      selector: (row) => row.option,
      sortable: true,
    },
  ];

  const filteredItems = data.filter(
    (item) =>
      item.name && item.name.toLowerCase().includes(filterText.toLowerCase()) ||
      item.category && item.category.toLowerCase().includes(filterText.toLowerCase()) ||
      item.model && item.model.toLowerCase().includes(filterText.toLowerCase())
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
    console.log(selectedList);
  };

  const onRemove = (selectedList, removedItem) => {
    setSelectedValue(selectedList);
  };

  return (
    <>
      {Finalload ? (
        <div className="p-4 ">
          <div className="p-4 rounded-lg dark:border-gray-700 overflow-x-auto b  mt-14">
            <div class="text-center">
              <div role="status">
                <svg
                  aria-hidden="true"
                  class="inline w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
                  viewBox="0 0 100 101"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                    fill="currentColor"
                  />
                  <path
                    d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                    fill="currentFill"
                  />
                </svg>
                <span class="sr-only">Loading...</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-4 ">
          <div className="p-4 rounded-lg dark:border-gray-700 overflow-x-auto b  mt-14">
            <div className="p-4 rounded-lg shadow bg-white">
            <div className="flex gap-4 mt-2 ms-4 items-center">
              <Button
                style={{ backgroundColor: "#FF8A27" }}
                onClick={() => setOpenAddModal(true)}
              >
                Add Model Group
              </Button>
              
              <Button
                style={{ backgroundColor: "#FF8A27" }}
                onClick={() => setOpenAddModalexcel(true)}
              >
                Add Model Group Excel
              </Button>
            </div>



              <DataTable
                title="Model Group"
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
          {/* add model */}
          <Modal
            show={openAddModal}
            size="xl"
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
                  Add Model Group
                </h3>
                <form onSubmit={addmodelGroup}>
                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="cname" value="Category" />
                    </div>
                    <select
                      id="category"
                      name="category"
                      onChange={onChangeValue}
                      class="bg-gray-50 mb-3 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    >
                      <option selected>Select a Category</option>
                     {/* <option value="mobile phone">Mobile Phone</option> */}
                            <option value="All">All</option>
                      {Array.isArray(productcategory) &&
                        productcategory.map((item, index) => (
                          <option key={item.id} value={item.id}>
                            {item.product_category_name}
                          </option>
                        ))}
                    </select>
                    <div className="mb-2 block">
                      <Label htmlFor="cname" value="Model Group name" />
                    </div>

                    <TextInput
                      id="model_group_name"
                      name="model_group_name"
                      type="text"
                      required
                      autoComplete="off"
                      onChange={onChangeValue}
                      color={isDuplicate ? "failure" : null}
                      helperText={
                        isDuplicate ? (
                          <>
                            <span className="font-medium">Oops!</span> Model
                            Group Name already taken!
                          </>
                        ) : null
                      }
                    />
                  </div>
                  <br />
                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="pname" value="Select Models" />
                    </div>
                    <Multiselect
                      displayValue="model_name"
                      onKeyPressFn={function noRefCheck() {}}
                      onSearch={function noRefCheck() {}}
                      onSelect={onSelect}
                      onRemove={onRemove}
                      // option={Model}
                      options={
                        Array.isArray(Model)
                          ?
                          Input.category == "All" ?
                          Model
                           :Model.filter(
                              (item) => item.category_name === Input.category
                            )
                          : []
                      }
                      placeholder="Select Model"
                      name="modelids"
                      id="modelids"
                      showCheckbox
                      selectedValues={selectedValue}
                    />
                  </div>
                  <br />
                  <div className="flex justify-center gap-4">
                    <Button
                      style={{ backgroundColor: "#FF8A27" }}
                      type="submit"
                    >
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
          {/*excel add model */}
          <Modal
            show={openAddModalexcel}
            size="xl"
            popup
            onClose={() => {
              setOpenAddModalexcel(false);
              setIsDuplicate(false);
            }}
          >
            <Modal.Header />
            <Modal.Body>
              <div className="space-y-6">
                <h3 className="text-xl font-medium text-gray-900  dark:text-white">
                  Add Model Group - Excel 
                </h3>
                <form onSubmit={addmodelGroupexcel}>
                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="cname" value="Category" />
                    </div>
                    <select
                      id="category"
                      name="category"
                      onChange={onChangeValue}
                      class="bg-gray-50 mb-3 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    >
                      <option selected>Select a Category</option>
                     {/* <option value="mobile phone">Mobile Phone</option> */}
                            <option value="All">All</option>
                      {Array.isArray(productcategory) &&
                        productcategory.map((item, index) => (
                          <option key={item.id} value={item.id}>
                            {item.product_category_name}
                          </option>
                        ))}
                    </select>
                    <div className="mb-2 block">
                      <Label htmlFor="cname" value="Model Group name" />
                    </div>

                    <TextInput
                      id="model_group_name"
                      name="model_group_name"
                      type="text"
                      required
                      autoComplete="off"
                      onChange={onChangeValue}
                      color={isDuplicate ? "failure" : null}
                      helperText={
                        isDuplicate ? (
                          <>
                            <span className="font-medium">Oops!</span> Model
                            Group Name already taken!
                          </>
                        ) : null
                      }
                    />
                  </div>
                  <br />
                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="pname" value="Select Models" />
                    </div>
                    <FileInput
                                  id="file-upload"
                                  name="file"
                                  accept=".xlsx,.xls"
                                  onChange={(e) => {
                                    const file = e.target.files[0];
                
                                    if (file) {
                                      const allowedTypes = [
                                        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                                        "application/vnd.ms-excel",
                                      ];
                                      if (!allowedTypes.includes(file.type)) {
                                        Swal.fire({
                                          icon: "error",
                                          text: "Please select a valid Excel file.",
                                          type: "error",
                                          timer: 2000,
                                          showConfirmButton: false,
                                        });
                
                                        return;
                                      }
                
                                      setInput({ ...Input, [e.target.name]: file });
                                    }
                                  }}
                                   />
                  </div>
                  <br />
                  <div className="flex justify-center gap-4">
                    <Button
                      style={{ backgroundColor: "#FF8A27" }}
                      type="submit"
                    >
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
          {/*edit model */}
          <Modal
            show={openEditModal}
            size="xl"
            popup
            onClose={() => setOpenEditModal(false)}
          >
            <Modal.Header />
            <Modal.Body>
              <div className="space-y-6">
                <h3 className="text-xl font-medium text-gray-900 dark:text-white">
                  Edit Model Group
                </h3>
                <form onSubmit={updatemodelGroup}>
                  <div className="mb-2 block">
                    <Label htmlFor="cname" value="Category" />
                  </div>
                  <select
                    id="category_name"
                    defaultValue={EditInput.category_name}
                    name="category_name"
                    onChange={(e) => onEditChangeValue(e)}
                    class="bg-gray-50 mb-3 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  >
                    <option selected>Select a Category</option>
                    {Array.isArray(productcategory) &&
                      productcategory.map((item, index) => (
                        <option key={item.id} value={item.id}>
                          {item.product_category_name}
                        </option>
                      ))}
                           <option value="All">All</option>
                  </select>
                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="cname" value="Model Group name" />
                    </div>
                    <TextInput
                      id="model_group_name"
                      name="model_group_name"
                      autoComplete="off"
                      value={EditInput.model_group_name}
                      type="text"
                      required
                      onChange={(e) => onEditChangeValue(e)}
                    />
                  </div>
                  <br />
                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="pname" value="Select Models" />
                    </div>
                    <Multiselect
                      displayValue="model_name"
                      onKeyPressFn={function noRefCheck() {}}
                      onSearch={function noRefCheck() {}}
                      onSelect={onSelect}
                      onRemove={onRemove}
                        options={
                        Array.isArray(Model)
                          ?
                          EditInput.category_name == "All" ?
                          Model
                           :Model.filter(
                              (item) => item.category_name === EditInput.category_name
                            )
                          : []
                      }
                      // options={Model ? Model.filter((item) => item.category_name === Input.category): []}
                      placeholder="Select Model"
                      selectedValues={selectedValue}
                      name="modelids"
                      id="modelids"
                      showCheckbox
                    />
                  </div>
                  <br />
                  <div className="flex justify-center gap-4">
                    <Button
                      style={{ backgroundColor: "#FF8A27" }}
                      type="submit"
                    >
                      Submit
                    </Button>
                    <Button
                      color="gray"
                      onClick={() => setOpenEditModal(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </div>
            </Modal.Body>
          </Modal>
          {/*excel delete model */}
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
                  Are you sure you want to delete this model group?
                </h3>
                <div className="flex justify-center gap-4">
                  <Button
                    style={{ backgroundColor: "#FF8A27" }}
                    onClick={() => deletemodelGroup()}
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

export default Modalgroup;
