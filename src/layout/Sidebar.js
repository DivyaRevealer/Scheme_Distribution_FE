import React from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";
import { initFlowbite } from "flowbite";
import { BsFillPersonPlusFill, BsMap } from "react-icons/bs";
import { MdMenuBook } from "react-icons/md";
import {
  TbSquareLetterPFilled,
  TbSquareLetterSFilled,
  TbSquareLetterIFilled,
} from "react-icons/tb";
import { TbLock } from "react-icons/tb";
import { TbCurrencyDollar } from "react-icons/tb";
import { MdFileUpload } from "react-icons/md";

import {
  Label,
  Modal,
  TextInput,
  Select,
  FileInput,
  Button,
} from "flowbite-react";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.css";
import Spinner from "./Spinner";
import * as XLSX from "xlsx";
import Multiselect from "multiselect-react-dropdown";

export default function Sidebar() {
  const [adminflag, setAdminflag] = useState(null);
  const [Input, SetInput] = useState({});
  const [targetInput, setTargetInput] = useState({});
  const [targetincentiveInput, setTargetincentiveInput] = useState({});

  const navigate = useNavigate();
  const handleLogout = () => {
    sessionStorage.removeItem("flag");
    navigate("/");
  };
  const [openModal, setOpenModal] = useState();
  const [openmasterModal, setOpenmasterModal] = useState();
  const [opentargetModal, setOpentargetModal] = useState();
  const [opentargetincentiveModal, setOpentargetincentiveModal] = useState();
  const [loading, setLoading] = useState(false);
  const [SchemePeriod, setSchemePeriod] = useState({});
  const [selectedModel, setSelectedModel] = useState("");
  const [selectedModel2, setSelectedModel2] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("");
  const [Model, setModel] = useState({});
  const [ModelGroup, setModelGroup] = useState({});
  const [showFocusmodel, setShowFocusmodel] = useState(false);
  const [showFocusmodelincentive, setShowFocusmodelincentive] = useState(false);
  const [masterInput, setMasterInput] = useState({});

  useEffect(() => {
    const flag = sessionStorage.getItem("flag");
    setAdminflag(flag);
    fetchSchemePeriod();
    fetchmodel();
    fetchmodelGroup();
    if (!flag) {
      navigate("/");
    }
    initFlowbite();
  }, []);

  const fetchmodel = async () => {
    try {
      const response = await axios.get("/model/");
      const ModelData = response.data;
      setModel(ModelData);
    } catch (error) {
      console.error("Error fetching Model data:", error);
    }
  };
  const fetchmodelGroup = async () => {
    try {
      const response = await axios.get("/modelgroup/");
      const ModelGroupData = response.data;
      setModelGroup(ModelGroupData);
      // console.log(ModelGroupData)
    } catch (error) {
      console.error("Error fetching Model data:", error);
    }
  };
  const resetForm = () => {
    SetInput({
      fdate: "",
      tdate: "",
      type: "",
      speriod: "",
      smonthperiod: "",
      file: null,
    });
    setTargetInput({
      applicableto: "",
      payoutsettlement: "",
      overall: "",
      quantity: "",
      schemeperiod: "",
      selectionType: "",
      searchTerm: "",
      model: "",
      file: null,
    });
    setShowFocusmodel(false);
    setMasterInput({
      selecttype: "",
      file: null,
    });
    setTargetincentiveInput({
      applicableto: "",
      //payoutsettlement: "",
      targettype: "",
      overall: "",
      quantity: "",
      schemeperiod: "",
      selectionType: "",
      searchTerm: "",
      model: "",
      file: null,
    });
    setShowFocusmodelincentive(false);
  };

  const fetchSchemePeriod = async () => {
    try {
      const response = await axios.get("/scheme_period/");
      setSchemePeriod(response.data);
      console.log(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const handleOverallChange = (e) => {
    const value = e.target.value;
    setTargetInput({ ...targetInput, [e.target.name]: e.target.value });
    if (value === "Focus") {
      setShowFocusmodel(true);
      setSearchTerm("");
      console.log(showFocusmodel);
    }
  };

  const handleSelectionChange = (e) => {
    setTargetInput({ ...targetInput, selectionType: e.target.value });
    setSelectedModel(""); // Reset the selected model
    setSearchTerm(""); // Clear search term
  };

  const handleOverallChangeincentive = (e) => {
    const value = e.target.value;
    setTargetincentiveInput({
      ...targetincentiveInput,
      [e.target.name]: e.target.value,
    });
    if (value === "Focus") {
      setShowFocusmodelincentive(true);
      setSearchTerm("");
      console.log(showFocusmodel);
    }
  };

  const handleSelectionChangeincentive = (e) => {
    setTargetincentiveInput({
      ...targetincentiveInput,
      selectionType: e.target.value,
    });
    setSelectedModel2(""); // Reset the selected model
    setSearchTerm(""); // Clear search term
  };
  const role = sessionStorage.getItem("flag");
  const user = sessionStorage.getItem("user");
  const [selectedDate, setSelectedDate] = useState(null);
  const formatMonthYear = (input) => {
    // Split the input into year and month
    const [year, month] = input.split("-").map(Number); // Convert string to numbers

    // Get the month name
    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    // Subtract 1 to get the previous month (0-indexed)
    const previousMonth = month - 1;

    // Handle case when the previous month is December of the previous year
    const formattedMonth =
      previousMonth === -1 ? monthNames[11] : monthNames[previousMonth];
    const formattedYear = previousMonth === -1 ? year - 1 : year; // Adjust year if going back to December

    return `${formattedMonth}-${formattedYear}`;
  };

  const uploadFile = async (event) => {
    event.preventDefault();
    let errorMessage = "";
    console.log(Input.smonthperiod);
    if (Input.type === "") {
      errorMessage += "Type is required. ";
    }
    if (!Input.file || Input.file === "") {
      errorMessage += "File is required. ";
       }

    /*if (Input.type === "OPC" || Input.type === "NPO" ) {
      if (!Input.speriod || Input.speriod === "") {
        errorMessage += "Scheme Period is required. ";
      }
    } else */
    if (Input.type === "Master OEC" || Input.type === "OPC" || Input.type === "NPO" || Input.type === "BDM Contribution" || 
        Input.type === "Store Master" || Input.type === "OEC Upload" || Input.type === "Employee Master" ||  Input.type === "Employee Map" ||
        Input.type === "Bulk Deal IMEI" ||  Input.type === "Finance Reject IMEI" ||  Input.type === "Sell Out IMEI With Activation" || 
        Input.type === "Finance IMEI" || Input.type === "On Invoice Scheme Deduction Amount" || Input.type === "Flat Incentive Details"
      ) {
      if (!Input.smonthperiod || Input.smonthperiod === "") {
        errorMessage +=
          "Scheme Month and Year is required. " + Input.smonthperiod;
      }
    } else {
      if (!Input.fdate || Input.fdate === "") {
        errorMessage += "From Date is required. ";
      } else if (!Input.tdate || Input.tdate === "") {
        errorMessage += "To Date is required. ";
      } else if (Input.fdate > Input.tdate) {
        errorMessage += "To Date must be greater than From date. ";
      }
    }

    if (errorMessage) {
      Swal.fire({
        icon: "error",
        text: errorMessage,
        timer: 2000,
        showConfirmButton: false,
      });
    } else {
      setLoading(true);

      try {
        let response;
        const formData = new FormData();
        if (
          Input.type === "Master OEC" ||
          Input.type === "OPC" ||
          Input.type === "NPO" ||
          Input.type === "BDM Contribution" ||
          Input.type === "Store Master" || 
          Input.type === "OEC Upload" || 
          Input.type === "Employee Master" || 
          Input.type === "Employee Map" ||
          Input.type === "Bulk Deal IMEI" || 
          Input.type === "Finance Reject IMEI" || 
          Input.type === "Sell Out IMEI With Activation" || 
          Input.type === "Finance IMEI" ||
          Input.type === "On Invoice Scheme Deduction Amount" ||
          Input.type === "Flat Incentive Details"
        ) {
          let [year, month] = Input.smonthperiod.split("-");

          formData.append("from_date", Input.fdate);
          formData.append("to_date", Input.tdate);
          formData.append("type", Input.type);
          //formData.append("mothandyear", Input.smonthperiod);
          formData.append("year", year);
          formData.append("month", month);
          formData.append("adminflag", adminflag);
          formData.append("period_id", Input.speriod);
          formData.append("username", user);
          formData.append("role", role);
        } else {
          formData.append("from_date", Input.fdate);
          formData.append("from_date", Input.fdate);
          formData.append("to_date", Input.tdate);
          formData.append("type", Input.type);
          formData.append("adminflag", adminflag);
          formData.append("period_id", Input.speriod);
          formData.append("username", user);
          formData.append("role", role);
        }
        if (Input.type === "Bulk Deal IMEI") {
          formData.append("bulk_deal_imei", Input.file);
          response = await axios.post(`/bulk_deal_imei_upload`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        } else if (Input.type === "On Invoice Scheme Deduction Amount") {
          formData.append("oninvoice_scheme_deduction_amt", Input.file);
          response = await axios.post(`/oninvoice_scheme_deduction_amt`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        }
        else if (Input.type === "Flat Incentive Details") {
          formData.append("flat_incentive_template", Input.file);
          response = await axios.post(`/flat_incentive`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        }
        else if (Input.type === "Finance Reject IMEI") {
          formData.append("finance_reject_imei", Input.file);
          response = await axios.post(`/finance_reject_imei`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        } else if (Input.type === "Sell Out IMEI With Activation") {
          formData.append("sellout_imei_with_activation_date", Input.file);
          response = await axios.post(
            `/sellout_imei_with_activation_date_upload`,
            formData,
            {
              headers: {
                "Content-Type": "multipart/form-data",
              },
            }
          );
        } else if (Input.type === "Sell In") {
          formData.append("sell_in", Input.file);
          response = await axios.post(`/sell_in_upload`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        } else if (Input.type === "OPC") {
          formData.append("opc", Input.file);
          response = await axios.post(`/opc_upload`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        } else if (Input.type === "NPO") {
          formData.append("po_npo", Input.file);
          response = await axios.post(`/po_npo_upload`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        } else if (Input.type === "Master OEC") {
          formData.append("oec", Input.file);
          response = await axios.post(`/master_oec_upload`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        } else if (Input.type === "Primary") {
          formData.append("primary", Input.file);
          response = await axios.post(`/primary_upload`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        } 
        else if (Input.type === "BDM Contribution") {
          formData.append("primarymap", Input.file);
          response = await axios.post(`/primarymapped`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        }
        else if(Input.type === "Finance IMEI" )
        {
          formData.append("finance_imei", Input.file);
          response = await axios.post(`/finance_imei`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        } else if (Input.type === "Employee Master") {
          formData.append("employeemaster", Input.file);
          response = await axios.post(`/employee_master`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        }  else if (Input.type === "Store Master") {
          formData.append("storemaster", Input.file);
          response = await axios.post(`/store_master`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        } else if (Input.type === "OEC Upload") {
          formData.append("oec_upload", Input.file);
          response = await axios.post(`/oec_master`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        } else if (Input.type === "Employee Map") {
          formData.append("employeemapping", Input.file);
          response = await axios.post(`/employee_mapping`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        }
        else {
          formData.append("sell_out", Input.file);
          response = await axios.post(`/sell_out_upload`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        }

        if (response.data.success === 1) {
          Swal.fire({
            icon: "success",
            html:
              "Uploaded<br> <b>" +
              response.data.inserted_count +
              "</b> rows inserted successfully.",
            type: "success",
            timer: 2000,
            showConfirmButton: false,
          });

          setTimeout(() => {
            resetForm();
            setOpenModal(false);
            // navigate("/scheme");
            // navigate(`/t/?id=${Sid}`);
          }, 2000);
        } else {
          Swal.fire({
            icon: "error",
            text: response.data.message,
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
        }
      } catch (error) {
        Swal.fire({
          icon: "error",
          text: "There was an error uploading the file.",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        console.error("There was an error uploading the file:", error);
      } finally {
        setLoading(false); // Stop the loader
      }
    }
  };

  const uploadtargetFile = async (event) => {
    event.preventDefault();
    let errorMessage = "";
    targetInput.model = selectedModel;
    console.log(targetInput);

    if (!targetInput.applicableto || targetInput.applicableto === "") {
      errorMessage += "Applicable to is required. ";
    }
    if (!targetInput.overall || targetInput.overall === "") {
      errorMessage += "Overall / Focus is required. ";
    }
    if (!targetInput.payoutsettlement || targetInput.payoutsettlement === "") {
      errorMessage += "Payout settlement is required. ";
    }
    if (!targetInput.quantity || targetInput.quantity === "") {
      errorMessage += "Quantity / Volume is required. ";
    }
    if (!targetInput.schemeperiod || targetInput.schemeperiod === "") {
      errorMessage += "Scheme Period is required. ";
    }
    if (targetInput.overall === "Focus") {
      if (targetInput.selectionType === "" || targetInput.model === "") {
        errorMessage += "Focus based on and relavant Model is required. ";
      }
    }

    if (targetInput.basedon === "" || targetInput.basedon === undefined) {
      errorMessage += "Based on is required. ";
    }
    if (!targetInput.file || targetInput.file === "") {
      errorMessage += "File is required. ";
    }
    if (errorMessage) {
      Swal.fire({
        icon: "error",
        text: errorMessage,
        timer: 2000,
        showConfirmButton: false,
      });
    } else {
      setLoading(true); // Start the loader

      const formData = new FormData();
      formData.append("applicableto", targetInput.applicableto);
      formData.append("payoutsettlement", targetInput.payoutsettlement);
      formData.append("overall", targetInput.overall);
      formData.append("quantity", targetInput.quantity);
      formData.append("schemeperiod", targetInput.schemeperiod);
      if (targetInput.overall === "Focus") {
        formData.append("model", targetInput.model);
        formData.append("focus_basedon", targetInput.selectionType);
      }
      formData.append("basedon", targetInput.basedon);
      console.log(formData);
      try {
        let response;

        formData.append("targetfile", targetInput.file);
        formData.append("username", user);
        formData.append("role", role);
        console.log(formData);
        response = await axios.post(`/target_fileupload`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        if (response.data.success === 1) {
          Swal.fire({
            icon: "success",
            html:
              "Uploaded<br> <b>" +
              response.data.inserted_count +
              "</b> rows inserted successfully.",
            type: "success",
            timer: 2000,
            showConfirmButton: false,
          });
          setTimeout(() => {
            setOpentargetModal(false);
            setShowFocusmodel(false);
            resetForm();
          }, 2000);
        } else {
          Swal.fire({
            icon: "error",
            text: response.data.message,
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          setTimeout(() => {
            setOpentargetModal(false);
            setShowFocusmodel(false);
            resetForm();
          }, 2000);
        }
      } catch (error) {
        Swal.fire({
          icon: "error",
          text: "There was an error uploading the file.",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        console.error("There was an error uploading the file:", error);
      } finally {
        setLoading(false); // Stop the loader
      }
    }
  };
  const uploadtargetincentiveFile = async (event) => {
    event.preventDefault();
    let errorMessage = "";
    targetincentiveInput.model = selectedModel2;
    console.log(targetincentiveInput);

    if (
      !targetincentiveInput.applicableto ||
      targetincentiveInput.applicableto === ""
    ) {
      errorMessage += "Applicable to is required. ";
    }
    if (!targetincentiveInput.overall || targetincentiveInput.overall === "") {
      errorMessage += "Overall / Focus is required. ";
    }

    if (
      !targetincentiveInput.quantity ||
      targetincentiveInput.quantity === ""
    ) {
      errorMessage += "Quantity / Volume is required. ";
    }
    if (
      !targetincentiveInput.schemeperiod ||
      targetincentiveInput.schemeperiod === ""
    ) {
      errorMessage += "Scheme Period is required. ";
    }
    if (
      !targetincentiveInput.targettype ||
      targetincentiveInput.targettype === ""
    ) {
      errorMessage += "Target Type is required. ";
    }
    if (targetincentiveInput.overall === "Focus") {
      if (
        targetincentiveInput.selectionType === "" ||
        targetincentiveInput.model === ""
      ) {
        errorMessage += "Focus based on and relavant Model is required. ";
      }
    }

    if (targetincentiveInput.basedon === "" || !targetincentiveInput.basedon) {
      errorMessage += "Based on is required. ";
    }
    if (!targetincentiveInput.file || targetincentiveInput.file === "") {
      errorMessage += "File is required. ";
    }
    if (errorMessage) {
      Swal.fire({
        icon: "error",
        text: errorMessage,
        timer: 2000,
        showConfirmButton: false,
      });
    } else {
      setLoading(true); // Start the loader

      const formData = new FormData();
      formData.append("applicableto", targetincentiveInput.applicableto);
      // formData.append('payoutsettlement', targetincentiveInput.payoutsettlement);
      formData.append("overall", targetincentiveInput.overall);
      formData.append("quantity", targetincentiveInput.quantity);
      formData.append("schemeperiod", targetincentiveInput.schemeperiod);
      formData.append("targettype", targetincentiveInput.targettype);
      if (targetincentiveInput.overall === "Focus") {
        formData.append("model", targetincentiveInput.model);
        formData.append("selectionType", targetincentiveInput.selectionType);
      }
      formData.append("basedon", targetincentiveInput.basedon);
      formData.append("username", user);
      formData.append("role", role);
      console.log(formData);
      try {
        let response;

        formData.append("file", targetincentiveInput.file);

        response = await axios.post(`/employee_target_fileupload`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        if (response.data.success === 1) {
          Swal.fire({
            icon: "success",
            html:
              "Uploaded<br> <b>" +
              response.data.inserted_count +
              "</b> rows inserted successfully.",
            type: "success",
            timer: 2000,
            showConfirmButton: false,
          });
          setTimeout(() => {
            setOpentargetincentiveModal(false);
            setShowFocusmodelincentive(false);
            resetForm();
          }, 2000);
        } else {
          Swal.fire({
            icon: "error",
            text: response.data.message,
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          setTimeout(() => {
            setOpentargetincentiveModal(false);
            setShowFocusmodelincentive(false);
            resetForm();
          }, 2000);
        }
      } catch (error) {
        Swal.fire({
          icon: "error",
          text: "There was an error uploading the file.",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        console.error("There was an error uploading the file:", error);
      } finally {
        setLoading(false); // Stop the loader
      }
    }
  };

  const uploadmasterFile = async (event) => {
    event.preventDefault();
    let errorMessage = "";
    console.log(masterInput.file);

    if (!masterInput.file) {
      errorMessage += "File is required. ";
    }
    if (masterInput.selecttype === "") {
      errorMessage += "Select type is required. ";
    }

    if (errorMessage) {
      Swal.fire({
        icon: "error",
        text: errorMessage,
        timer: 2000,
        showConfirmButton: false,
      });
    } else {
      setLoading(true); // Start the loader

      const formData = new FormData();
      formData.append("selecttype", masterInput.selecttype);

      try {
        let response;
        formData.append("username", user);
        formData.append("role", role);
        if (masterInput.selecttype === "Customer data") {
          formData.append("customerdatamaster", masterInput.file);

          response = await axios.post(`/customer_data_master`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        } else if (masterInput.selecttype === "Customer group") {
          formData.append("customergroupmaster", masterInput.file);
          response = await axios.post(`/customer_group_master`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        } else if (masterInput.selecttype === "Item Master") {
          formData.append("itemmaster", masterInput.file);
          response = await axios.post(`/item_master`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        } /* else if (masterInput.selecttype === "Employee Master") {
          formData.append("employeemaster", masterInput.file);
          response = await axios.post(`/employee_master`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        }  else if (masterInput.selecttype === "Store Master") {
          formData.append("storemaster", masterInput.file);
          response = await axios.post(`/store_master`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        } */ else if (masterInput.selecttype === "Price Master") {
          formData.append("price_master", masterInput.file);
          response = await axios.post(`/pricemaster`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        } else if (masterInput.selecttype === "Price Master") {
          formData.append("price_master", masterInput.file);
          response = await axios.post(`/pricemaster`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        } /*else if (masterInput.selecttype === "OEC Upload") {
          formData.append("oec_upload", masterInput.file);
          response = await axios.post(`/oec_master`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        } else if (masterInput.selecttype === "Employee Map") {
          formData.append("employeemapping", masterInput.file);
          response = await axios.post(`/employee_mapping`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        }*/

        if (response.data.success === 1) {
          Swal.fire({
            icon: "success",
            html:
              "Uploaded<br> <b>" +
              response.data.inserted_count +
              "</b> rows inserted successfully.",
            type: "success",
            timer: 2000,
            showConfirmButton: false,
          });
          setTimeout(() => {
            setOpenmasterModal(false);
            resetForm();
          }, 2000);
        } else {
          Swal.fire({
            icon: "error",
            text: response.data.message,
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          setTimeout(() => {
            setOpenmasterModal(false);
            resetForm();
          }, 2000);
        }
      } catch (error) {
        Swal.fire({
          icon: "error",
          text: "There was an error uploading the file.",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        console.error("There was an error uploading the file:", error);
      } finally {
        setLoading(false); // Stop the loader
      }
    }
  };

  const [searchTerm, setSearchTerm] = useState("");
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);

  // Determine the options based on the selectionType (Single or Group)
  const options =
    targetInput.selectionType === "Single"
      ? Array.isArray(Model)
        ? Model
        : []
      : Array.isArray(ModelGroup)
      ? ModelGroup
      : [];

  // Filter options based on the search term
  const filteredOptions = options.filter((item) => {
    const label =
      targetInput.selectionType === "Single"
        ? item.model_name
        : item.model_group_name;
    return label.toLowerCase().includes(searchTerm.toLowerCase());
  });

  // Handle option selection
  const handleSelect = (value, label) => {
    setSelectedModel(value);
    setSelectedModel2(value);
    setSearchTerm(label); // Set the label in the input field
    setIsDropdownVisible(false); // Close the dropdown after selection
  };

  // Determine the options based on the selectionType incentive (Single or Group)
  const ioptions =
    targetincentiveInput.selectionType === "Single"
      ? Array.isArray(Model)
        ? Model
        : []
      : Array.isArray(ModelGroup)
      ? ModelGroup
      : [];

  // Filter options based on the search term
  const ifilteredOptions = ioptions.filter((item) => {
    const label =
      targetincentiveInput.selectionType === "Single"
        ? item.model_name
        : item.model_group_name;
    return label.toLowerCase().includes(searchTerm.toLowerCase());
  });

  function convertHeadersToExcel(headers) {
    const headerObject = headers.reduce(
      (obj, header) => ({ ...obj, [header]: "" }),
      {}
    );
    const worksheet = XLSX.utils.json_to_sheet([headerObject]);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
    return XLSX.write(workbook, { bookType: "xlsx", type: "array" });
  }

  function UploadFormat() {
    // let headers;
    let filename;
    let fileUploadName;
    if (openModal) {
      filename = Input.type;
    } else if (opentargetModal || opentargetincentiveModal) {
      filename = "Target file";
    } else if (openmasterModal) {
      filename = masterInput.selecttype;
    }

    if (openModal && Input.type === "Bulk Deal IMEI") {
      // headers = ["IMEI"];
      fileUploadName = "bulk_deal_imei.xlsx";
    } else if (openModal && Input.type === "Finance Reject IMEI") {
      // headers = ["imei_no"];
      fileUploadName = "finance_reject_imei.xlsx";
    } else if (openModal && Input.type === "Sell Out IMEI With Activation") {
      // headers = [
      //   "dealer_code",
      //   "parent_code",
      //   "at_parent_level",
      //   "at_child_level",
      // ];
      // headers = ["SR NO","imei","activation"];
      fileUploadName = "sellout_imei_with_activation_date.xlsx";
    } else if (openModal && Input.type === "Sell In") {
      // headers = [
      //   "doc_date",
      //   "card_code",
      //   "card_name",
      //   "main_branch",
      //   "to_card_code",
      //   "to_card_name",
      //   "model_name",
      //   "item_name",
      //   "item_imei",
      //   "is_demo",
      //   "qty",
      // ];
      fileUploadName = "sell_in.xlsx";
    } else if (openModal && Input.type === "Sell Out") {
      // headers = [
      //   "doc_date",
      //   "card_code",
      //   "card_name",
      //   "report_status",
      //   "position_code",
      //   "main_branch",
      //   "to_card_code",
      //   "to_card_name",
      //   "model_name",
      //   "item_name",
      //   "item_imei",
      //   "demo",
      //   "quantity_statistics",
      //   "qty_value",
      // ];
      fileUploadName = "sell_out.xlsx";
    } else if (openModal && Input.type === "OPC") {
      // headers = [
      //   "dealer_code",
      //   "parent_code",
      //   "at_parent_level",
      //   "at_child_level",
      // ];
      fileUploadName = "opc.xlsx";
    } else if (openModal && Input.type === "NPO") {
      // headers = [
      //   "dlr_code",
      //   "dlr_name",
      //   "parent_code",
      //   "status_parent",
      //   "status_child",
      // ];
      fileUploadName = "po_npo.xlsx";
    } else if (openModal && Input.type === "On Invoice Scheme Deduction Amount") {
      // headers = ["imei_no"];
      fileUploadName = "oninvoice_scheme_deduction_amt.xlsx";
    }else if (openModal && Input.type === "Flat Incentive Details") {
      // headers = ["imei_no"];
      fileUploadName = "Flat_Incentive_Template.xlsx";
    }
    else if (openModal && Input.type === "Store Master") {
      fileUploadName = "store_master.xlsx";
    } else if ( openModal && Input.type === "Employee Master"
    ) {
      fileUploadName = "employee_master.xlsx";
    } else if (openModal && Input.type === "OEC Upload") {
      fileUploadName = "OEC_Master.xlsx";
    } else if (openModal && Input.type === "Employee Map") {
      fileUploadName = "employee_mapping_master.xlsx";
    }
    else if (openModal && Input.type === "Master OEC") {
      fileUploadName = "OEC_File_Upload.xlsx";
    } 
    else if (openModal && Input.type === "Finance IMEI") {
      fileUploadName = "Finance_IMEI.xlsx";
    } 
    else if (openModal && Input.type === "Primary") {
      fileUploadName = "Primary_File_Upload.xlsx";
    } else if (openModal && Input.type === "BDM Contribution") {
      fileUploadName = "BDM_contribution_File_Upload.xlsx";
    }
    else if (opentargetModal || opentargetincentiveModal) {
      // headers = ["customer_group_code", "target"];
      fileUploadName = "target_file.xlsx";
    }  else if (openmasterModal && masterInput.selecttype === "Item Master") {
      fileUploadName = "item_master.xlsx";
    }   else if (openmasterModal && masterInput.selecttype === "Customer data") {
      fileUploadName = "customer_data_master.xlsx";
    } else if (openmasterModal && masterInput.selecttype === "Customer group") {
      fileUploadName = "customer_group_master.xlsx";
    } else if (openmasterModal && masterInput.selecttype === "Price Master") {
      fileUploadName = "price_master.xlsx";
    } 
    
    else {
      Swal.fire({
        icon: "error",
        text: "Please select type ...",
        timer: 2000,
        showConfirmButton: false,
      });
      return;
    }

    // if (headers) {
    //   const excelData = convertHeadersToExcel(headers);
    //   const blob = new Blob([excelData], { type: "application/octet-stream" });
    //   const link = document.createElement("a");
    //   link.href = URL.createObjectURL(blob);
    //   link.download = `${filename}_UPload_Format.xlsx`; // Naming the file with headers
    //   link.click();
    // }

    if (fileUploadName) {
      const link = document.createElement("a");
      link.href = `${process.env.PUBLIC_URL}/downloadformat/${fileUploadName}`;
      link.download = `${filename}_UPload_Format.xlsx`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }

  return (
    <>
      <nav className="fixed top-0 z-50 w-full bg-white border-b border-gray-200 dark:bg-gray-800 dark:border-gray-700">
        <div className="px-3 py-3 lg:px-5 lg:pl-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center justify-start rtl:justify-end">
              <button
                type="button"
                className="inline-flex items-center p-2 text-sm text-gray-500 rounded-lg sm hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
                data-drawer-target="drawer-navigation"
                data-drawer-show="drawer-navigation"
                aria-controls="drawer-navigation"
                data-drawer-backdrop="true"
              >
                <span className="sr-only">Open sidebar</span>
                <svg
                  className="w-6 h-6"
                  aria-hidden="true"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    clip-rule="evenodd"
                    fill-rule="evenodd"
                    d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z"
                  ></path>
                </svg>
              </button>
              {/* <a href="https://flowbite.com" className="flex ms-2 md:me-24"> */}
              {/* <img src={require("../images/Oppo-Logo.png")} className="h-8 me-3" alt="FlowBite Logo" /> */}
              {/* <span className="self-center text-xl font-semibold sm:text-2xl whitespace-nowrap dark:text-white">Flowbite</span> */}
              {/* </a> */}
              <div class="text-2xl font-bold text-green-custom">
                Scheme Management
              </div>
            </div>
            <div className="flex items-center">
              <div className="flex items-center ms-3">
                <div>
                  {/* <button
                    type="button"
                    className="flex text-sm bg-gray-800 rounded-full focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-600"
                    aria-expanded="false"
                    data-dropdown-toggle="dropdown-user"
                  > */}
                  {/* <span className="sr-only">Open user menu</span> */}
                  <div
                    className="flex items-center space-x-4"
                    aria-expanded="false"
                    data-dropdown-toggle="dropdown-user"
                  >
                    <div className="text-gray-700 font-semibold">
                      {sessionStorage.getItem("user")}
                    </div>
                    <img
                      className="w-10 h-10 rounded-full object-cover"
                      src={require("../images/profile.jpg")}
                      alt="User photo"
                    />
                  </div>

                  {/* </button> */}
                </div>
                <div
                  class="z-50 hidden my-4 text-base list-none bg-white divide-y divide-gray-100 rounded shadow dark:bg-gray-700 dark:divide-gray-600"
                  id="dropdown-user"
                >
                  {/* <div class="px-4 py-3" role="none">
                              <p class="text-sm text-gray-900 dark:text-white" role="none">
                                 Neil Sims
                              </p>
                              <p class="text-sm font-medium text-gray-900 truncate dark:text-gray-300" role="none">
                                 neil.sims@flowbite.com
                              </p>
                           </div> */}
                  <ul class="py-1" role="none">
                    <li>
                      <div
                        class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-600 dark:hover:text-white"
                        onClick={handleLogout}
                        role="menuitem"
                      >
                        Sign out
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div
        id="drawer-navigation"
        className="fixed top-0 left-0 z-40 h-screen pt-20 overflow-y-auto transition-transform -translate-x-full bg-green-custom w-64 dark:bg-gray-800"
        tabindex="-1"
        aria-labelledby="drawer-navigation-label"
      >
        <h5
          id="drawer-navigation-label"
          className="ps-1 text-base font-semibold text-white uppercase dark:text-gray-400"
        >
          Menu
        </h5>
        <button
          type="button"
          data-drawer-hide="drawer-navigation"
          aria-controls="drawer-navigation"
          className=" pt-20  text-white  bg-transparent  hover:text-orange-custom rounded-lg text-sm w-8 h-8 absolute top-2.5 end-2.5 inline-flex items-center justify-center dark:hover:bg-gray-600 dark:hover:text-white"
        >
          <svg
            className="w-3 h-3"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 14 14"
          >
            <path
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
            />
          </svg>
          <span className="sr-only">Close menu</span>
        </button>
        <div className="py-4 overflow-y-auto">
          
          <ul className="space-y-2 font-medium">
            {(sessionStorage.getItem("flag") == "Superadmin" ||
                    sessionStorage.getItem("flag") == "Scheme") && (
              <li>
                <Link data-drawer-hide="drawer-navigation" to="/Dashboard">
                  <div
                    data-drawer-hide="drawer-navigation"
                    className="flex items-center p-2 text-slate-100 rounded-lg dark:text-white hover:bg-green-700 dark:hover:bg-gray-700 group"
                  >
                    <svg
                      className="w-5 h-5 text-orange-custom transition duration-75 dark:text-gray-400 group-hover:text-slate-100 dark:group-hover:text-white"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 22 21"
                    >
                      <path d="M16.975 11H10V4.025a1 1 0 0 0-1.066-.998 8.5 8.5 0 1 0 9.039 9.039.999.999 0 0 0-1-1.066h.002Z" />
                      <path d="M12.5 0c-.157 0-.311.01-.565.027A1 1 0 0 0 11 1.02V10h8.975a1 1 0 0 0 1-.935c.013-.188.028-.374.028-.565A8.51 8.51 0 0 0 12.5 0Z" />
                    </svg>
                    <span className="ms-3">Dashboard</span>
                  </div>
                </Link>
              </li>
                    )}
              {(sessionStorage.getItem("flag") == "Superadmin" ||
                    sessionStorage.getItem("flag") == "Incentive") && (
              <li>
                <Link data-drawer-hide="drawer-navigation" to="/IncentiveDashboard">
                  <div
                    data-drawer-hide="drawer-navigation"
                    className="flex items-center p-2 text-slate-100 rounded-lg dark:text-white hover:bg-green-700 dark:hover:bg-gray-700 group"
                  >
                    <svg
                      className="w-5 h-5 text-orange-custom transition duration-75 dark:text-gray-400 group-hover:text-slate-100 dark:group-hover:text-white"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 22 21"
                    >
                      <path d="M16.975 11H10V4.025a1 1 0 0 0-1.066-.998 8.5 8.5 0 1 0 9.039 9.039.999.999 0 0 0-1-1.066h.002Z" />
                      <path d="M12.5 0c-.157 0-.311.01-.565.027A1 1 0 0 0 11 1.02V10h8.975a1 1 0 0 0 1-.935c.013-.188.028-.374.028-.565A8.51 8.51 0 0 0 12.5 0Z" />
                    </svg>
                    <span className="ms-3">Incentive Dashboard</span>
                  </div>
                </Link>
              </li>
                    )}
            <li>
                <Link to="/mapping">
                  <div
                    data-drawer-hide="drawer-navigation"
                    className="flex items-center p-2 text-slate-100 rounded-lg dark:text-white hover:bg-green-700 dark:hover:bg-gray-700 group"
                  >
                    <BsMap className="w-5 h-5 text-orange-custom transition duration-75 dark:text-gray-400 group-hover:text-slate-100 dark:group-hover:text-white" />
                    <span className="ms-3">Mapping </span>
                  </div>
                </Link>
              </li>
            <li>
              <button
                type="button"
                className="flex items-center w-full p-2 text-base text-slate-100 transition duration-75 rounded-lg group hover:bg-green-700 dark:text-white dark:hover:bg-gray-700"
                aria-controls="dropdown-uploads"
                data-collapse-toggle="dropdown-uploads"
              >
                <MdFileUpload className="flex-shrink-0 w-5 h-5 text-orange-custom transition duration-75 dark:text-gray-400 group-hover:text-slate-100 dark:group-hover:text-white" />
                <span className="flex-1 ms-3 text-left rtl:text-right whitespace-nowrap">
                  Uploads
                </span>
                <svg
                  className="w-3 h-3"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 10 6"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m1 1 4 4 4-4"
                  />
                </svg>
              </button>
              <ul id="dropdown-uploads" className="hidden py-2 space-y-2">
                <li>
                  <Link
                    data-drawer-hide="drawer-navigation"
                    onClick={() => setOpenModal(true)}
                  >
                    <div
                      data-drawer-hide="drawer-navigation"
                      className="flex items-center p-2 text-slate-100 rounded-lg dark:text-white hover:bg-green-700 dark:hover:bg-gray-700 group"
                    >
                      <span className="ms-3">Files Upload</span>
                    </div>
                  </Link>
                </li>
                {(sessionStorage.getItem("flag") == "Superadmin" ||
                  sessionStorage.getItem("flag") == "Scheme") && (
                  <li>
                    <Link
                      data-drawer-hide="drawer-navigation"
                      onClick={() => setOpentargetModal(true)}
                    >
                      <div
                        data-drawer-hide="drawer-navigation"
                        className="flex items-center p-2 text-slate-100 rounded-lg dark:text-white hover:bg-green-700 dark:hover:bg-gray-700 group"
                      >
                        <span className="ms-3">S-Targets Upload</span>
                      </div>
                    </Link>
                  </li>
                )}
                {(sessionStorage.getItem("flag") == "Superadmin" ||
                  sessionStorage.getItem("flag") == "Incentive") && (
                  <li>
                    <Link
                      data-drawer-hide="drawer-navigation"
                      onClick={() => setOpentargetincentiveModal(true)}
                    >
                      <div
                        data-drawer-hide="drawer-navigation"
                        className="flex items-center p-2 text-slate-100 rounded-lg dark:text-white hover:bg-green-700 dark:hover:bg-gray-700 group"
                      >
                        <span className="ms-3">I-Targets Upload</span>
                      </div>
                    </Link>
                  </li>
                )}
                <li>
                  <Link
                    data-drawer-hide="drawer-navigation"
                    onClick={() => setOpenmasterModal(true)}
                  >
                    <div
                      data-drawer-hide="drawer-navigation"
                      className="flex items-center p-2 text-slate-100 rounded-lg dark:text-white hover:bg-green-700 dark:hover:bg-gray-700 group"
                    >
                      <span className="ms-3">Master Upload</span>
                    </div>
                  </Link>
                </li>
              </ul>
            </li>

            <li>
              <button
                type="button"
                className="flex items-center w-full p-2 text-base  text-slate-100 transition duration-75 rounded-lg group hover:bg-green-700  dark:text-white dark:hover:bg-gray-700"
                aria-controls="dropdown-example"
                data-collapse-toggle="dropdown-example"
              >
                <svg
                  className="flex-shrink-0 w-5 h-5 text-orange-custom transition duration-75 dark:text-gray-400 group-hover:text-slate-100 dark:group-hover:text-white"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 18 18"
                >
                  <path d="M6.143 0H1.857A1.857 1.857 0 0 0 0 1.857v4.286C0 7.169.831 8 1.857 8h4.286A1.857 1.857 0 0 0 8 6.143V1.857A1.857 1.857 0 0 0 6.143 0Zm10 0h-4.286A1.857 1.857 0 0 0 10 1.857v4.286C10 7.169 10.831 8 11.857 8h4.286A1.857 1.857 0 0 0 18 6.143V1.857A1.857 1.857 0 0 0 16.143 0Zm-10 10H1.857A1.857 1.857 0 0 0 0 11.857v4.286C0 17.169.831 18 1.857 18h4.286A1.857 1.857 0 0 0 8 16.143v-4.286A1.857 1.857 0 0 0 6.143 10Zm10 0h-4.286A1.857 1.857 0 0 0 10 11.857v4.286c0 1.026.831 1.857 1.857 1.857h4.286A1.857 1.857 0 0 0 18 16.143v-4.286A1.857 1.857 0 0 0 16.143 10Z" />
                </svg>
                <span className="flex-1 ms-3 text-left rtl:text-right whitespace-nowrap">
                  Master Records
                </span>
                <svg
                  className="w-3 h-3"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 10 6"
                >
                  <path
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="m1 1 4 4 4-4"
                  />
                </svg>
              </button>
              <ul id="dropdown-example" className="hidden py-2 space-y-2">
                <li>
                  <Link data-drawer-hide="drawer-navigation" to="/modelgroup">
                    {" "}
                    <div
                      data-drawer-hide="drawer-navigation"
                      className="flex items-center w-full p-2  text-slate-100 transition duration-75 rounded-lg pl-11 group hover:bg-green-700 dark:text-white dark:hover:bg-gray-700"
                    >
                      Model Group
                    </div>{" "}
                  </Link>
                </li>
                <li>
                  <Link data-drawer-hide="drawer-navigation" to="/priceBand">
                    {" "}
                    <div
                      data-drawer-hide="drawer-navigation"
                      className="flex items-center w-full p-2  text-slate-100 transition duration-75 rounded-lg pl-11 group hover:bg-green-700 dark:text-white dark:hover:bg-gray-700"
                    >
                      Price Band
                    </div>{" "}
                  </Link>
                </li>
                <li>
                  <Link data-drawer-hide="drawer-navigation" to="/SchemePeriod">
                    {" "}
                    <div
                      data-drawer-hide="drawer-navigation"
                      className="flex items-center w-full p-2  text-slate-100 transition duration-75 rounded-lg pl-11 group hover:bg-green-700 dark:text-white dark:hover:bg-gray-700"
                    >
                      Scheme / Incentive Period
                    </div>{" "}
                  </Link>
                </li>
                <li>
                  <Link data-drawer-hide="drawer-navigation" to="/Salaryband">
                    {" "}
                    <div
                      data-drawer-hide="drawer-navigation"
                      className="flex items-center w-full p-2  text-slate-100 transition duration-75 rounded-lg pl-11 group hover:bg-green-700 dark:text-white dark:hover:bg-gray-700"
                    >
                      Salary Band
                    </div>{" "}
                  </Link>
                </li>
              </ul>
            </li>

            {adminflag == "Superadmin" && (
              <li>
                <Link to="/createadmin">
                  <div
                    data-drawer-hide="drawer-navigation"
                    className="flex items-center p-2 text-slate-100 rounded-lg dark:text-white hover:bg-green-700 dark:hover:bg-gray-700 group"
                  >
                    <BsFillPersonPlusFill className="w-5 h-5 text-orange-custom transition duration-75 dark:text-gray-400 group-hover:text-slate-100 dark:group-hover:text-white" />
                    <span className="ms-3">Create admin </span>
                  </div>
                </Link>
              </li>
            )}
            {(sessionStorage.getItem("flag") == "Superadmin" ||
              sessionStorage.getItem("flag") == "Scheme") && (
              <li>
                <button
                  type="button"
                  className="flex items-center w-full p-2 text-base  text-slate-100 transition duration-75 rounded-lg group hover:bg-green-700  dark:text-white dark:hover:bg-gray-700"
                  aria-controls="scheme-dropdown"
                  data-collapse-toggle="scheme-dropdown"
                >
                  <TbSquareLetterSFilled className="flex-shrink-0 w-5 h-5 text-orange-custom transition duration-75 dark:text-gray-400 group-hover:text-slate-100 dark:group-hover:text-white" />
                  <span className="flex-1 ms-3 text-left rtl:text-right whitespace-nowrap">
                    Scheme
                  </span>
                  <svg
                    className="w-3 h-3"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 10 6"
                  >
                    <path
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="m1 1 4 4 4-4"
                    />
                  </svg>
                </button>
                <ul id="scheme-dropdown" className="hidden py-2 space-y-2">
                  <li>
                    <Link data-drawer-hide="drawer-navigation" to="/scheme">
                      {" "}
                      <div
                        data-drawer-hide="drawer-navigation"
                        className="flex items-center w-full p-2  text-slate-100 transition duration-75 rounded-lg pl-11 group hover:bg-green-700 dark:text-white dark:hover:bg-gray-700"
                      >
                        Scheme Summary
                      </div>{" "}
                    </Link>
                  </li>
                  <li>
                    <Link
                      data-drawer-hide="drawer-navigation"
                      to="/payoutcalculation"
                    >
                      {" "}
                      <div
                        data-drawer-hide="drawer-navigation"
                        className="flex items-center w-full p-2  text-slate-100 transition duration-75 rounded-lg pl-11 group hover:bg-green-700 dark:text-white dark:hover:bg-gray-700"
                      >
                        Payout calculation
                      </div>{" "}
                    </Link>
                  </li>
                </ul>
              </li>
            )}

            {(sessionStorage.getItem("flag") == "Superadmin" ||
              sessionStorage.getItem("flag") == "Incentive") && (
              <li>
                <button
                  type="button"
                  className="flex items-center w-full p-2 text-base  text-slate-100 transition duration-75 rounded-lg group hover:bg-green-700  dark:text-white dark:hover:bg-gray-700"
                  aria-controls="incentive-dropdown"
                  data-collapse-toggle="incentive-dropdown"
                >
                  <TbSquareLetterIFilled className="flex-shrink-0 w-5 h-5 text-orange-custom transition duration-75 dark:text-gray-400 group-hover:text-slate-100 dark:group-hover:text-white" />
                  <span className="flex-1 ms-3 text-left rtl:text-right whitespace-nowrap">
                    Incentive
                  </span>
                  <svg
                    className="w-3 h-3"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 10 6"
                  >
                    <path
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="m1 1 4 4 4-4"
                    />
                  </svg>
                </button>
                <ul id="incentive-dropdown" className="hidden py-2 space-y-2">
                  <li>
                    <Link data-drawer-hide="drawer-navigation" to="/Incentive">
                      {" "}
                      <div
                        data-drawer-hide="drawer-navigation"
                        className="flex items-center w-full p-2  text-slate-100 transition duration-75 rounded-lg pl-11 group hover:bg-green-700 dark:text-white dark:hover:bg-gray-700"
                      >
                        Incentive Summary
                      </div>{" "}
                    </Link>
                  </li>
                  <li>
                    <Link
                      data-drawer-hide="drawer-navigation"
                      to="/IncentivePayoutcalculation"
                    >
                      {" "}
                      <div
                        data-drawer-hide="drawer-navigation"
                        className="flex items-center w-full p-2  text-slate-100 transition duration-75 rounded-lg pl-11 group hover:bg-green-700 dark:text-white dark:hover:bg-gray-700"
                      >
                        Incentive calculation
                      </div>{" "}
                    </Link>
                  </li>
                </ul>
              </li>
            )}

            {/* <li>
                     <Link to="/payoutdetails">
                        <div
                           data-drawer-hide="drawer-navigation" className="flex items-center p-2 text-slate-100 rounded-lg dark:text-white hover:bg-green-700 dark:hover:bg-gray-700 group"
                        >

                           <TbSquareLetterPFilled className="w-5 h-5 text-orange-custom transition duration-75 dark:text-gray-400 group-hover:text-slate-100 dark:group-hover:text-white" />
                           <span className="ms-3">Payout Details</span>
                        </div>
                     </Link>
                  </li>
               
                  <li>
                     <Link to="/detailedsummary">
                        <div
                           data-drawer-hide="drawer-navigation" className="flex items-center p-2 text-slate-100 rounded-lg dark:text-white hover:bg-green-700 dark:hover:bg-gray-700 group"
                        >
                           <TbSquareLetterPFilled className="w-5 h-5 text-orange-custom transition duration-75 dark:text-gray-400 group-hover:text-slate-100 dark:group-hover:text-white" />
                           <span className="ms-3">Detailed Summary</span>
                        </div>
                     </Link>
                  </li> */}
            <li>
              <div
                data-drawer-hide="drawer-navigation"
                className="flex items-center p-2 text-slate-100 rounded-lg dark:text-white hover:bg-green-700 dark:hover:bg-gray-700 group"
                onClick={handleLogout}
              >
                <svg
                  className="flex-shrink-0 w-5 h-5 text-orange-custom transition duration-75 dark:text-gray-400 group-hover:text-slate-100 dark:group-hover:text-white"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 18 16"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M1 8h11m0 0L8 4m4 4-4 4m4-11h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-3"
                  />
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">Logout</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <Modal
        show={openModal}
        size="md"
        onClose={() => setOpenModal(false)}
        popup
      >
        <Modal.Header />
        <Modal.Body>
          <div>
            {loading && <Spinner />}
            <div className="space-y-6">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white">
                File Upload
              </h3>
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="email" value="Select  Type" />
                </div>
                <Select
                  id="basedon"
                  name="type"
                  required
                  onChange={(e) =>
                    SetInput({ ...Input, [e.target.name]: e.target.value })
                  }
                >
                  <option value="">Select an option</option>
                  <option> Bulk Deal IMEI</option>
                  <option> Finance Reject IMEI</option>
                  <option> Sell Out IMEI With Activation</option>
                  <option> Sell In</option>
                  <option> Sell Out</option>
                  <option> Primary</option>
                  <option> On Invoice Scheme Deduction Amount</option>
                  <option> Flat Incentive Details</option>
                  <option> OPC</option>
                  <option> NPO</option>
                  <option> Master OEC</option>
                  <option> BDM Contribution</option>
                  <option> Finance IMEI</option>
                  <option> Store Master</option>
                  <option> OEC Upload</option>
                  <option> Employee Master</option>
                  <option> Employee Map</option>
                  
                </Select>
              </div>
              {/*   <div>
                        <div className="mb-2 block">
                           <Label htmlFor="email" value="Month-Year" />
                        </div>
                        <TextInput
                           name="monthyear"
                           type="month"
                           required
                           onChange={(e) => SetInput({ ...Input, [e.target.name]: e.target.value, })}
                        />

                     </div>*/}
              {Input.type === "Master OEC" ||
              Input.type === "OPC" ||
              Input.type === "NPO" ||  
              Input.type ==="BDM Contribution" ||
              Input.type === "Store Master" || 
              Input.type === "OEC Upload" || 
              Input.type === "Employee Master" || 
              Input.type === "Employee Map" ||
              Input.type === "Bulk Deal IMEI" || 
              Input.type === "Finance Reject IMEI" || 
              Input.type === "Sell Out IMEI With Activation" || 
              Input.type === "On Invoice Scheme Deduction Amount" ||
              Input.type === "Flat Incentive Details" ||
              Input.type === "Finance IMEI"  ? (
                // Render for OEC type
                <div>
                  <div className="mb-2 block">
                    <Label htmlFor="email" value="Month and Year" />
                  </div>
                  <TextInput
                    name="smonthperiod"
                    type="month"
                    required
                    onChange={(e) =>
                      SetInput({ ...Input, [e.target.name]: e.target.value })
                    }
                  />
                </div> /*:  ? (
                        // Render for OPC or NPO types
                        <div>
                          <div className="mb-2 block">
                            <Label htmlFor="email" value="Scheme Period" />
                          </div>
                          <Select
                            id="speriod"
                            name="speriod"
                            required
                            onChange={(e) =>
                              SetInput({ ...Input, [e.target.name]: e.target.value })
                            }
                          >
                            <option value="">Select an option</option>
                            {Array.isArray(SchemePeriod) &&
                              SchemePeriod.map((SP) => (
                                <option key={SP.id} value={SP.id}>
                                  {SP.scheme_period_name} ({SP.from_date}-{SP.to_date})
                                </option>
                              ))}
                          </Select>
                        </div>
                      ) */
              ) : (
                // Render for other types
                <>
                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="email" value="From Date" />
                    </div>
                    <TextInput
                      name="fdate"
                      type="date"
                      required
                      onChange={(e) =>
                        SetInput({ ...Input, [e.target.name]: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="email" value="To Date" />
                    </div>
                    <TextInput
                      name="tdate"
                      type="date"
                      required
                      onChange={(e) =>
                        SetInput({ ...Input, [e.target.name]: e.target.value })
                      }
                    />
                  </div>
                </>
              )}
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="email" value="File Upload" />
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

                      SetInput({ ...Input, [e.target.name]: file });
                    }
                  }}
                />
              </div>
            </div>
            <br />
            <div className="flex justify-center gap-4">
              <Button
                style={{ backgroundColor: "#FF8A27" }}
                type="button"
                onClick={uploadFile}
              >
                {"Submit"}
              </Button>

              <Button
                className="bg-green-500 "
                type="button"
                onClick={() => UploadFormat()}
              >
                {"Download Template"}
              </Button>
            </div>
          </div>
        </Modal.Body>
      </Modal>

      <Modal
        show={opentargetModal}
        size="xl"
        onClose={() => {
          setOpentargetModal(false);
          setShowFocusmodel(false);
          resetForm();
        }}
        popup
      >
        <Modal.Header />
        <Modal.Body>
          <div>
            {loading && <Spinner />}
            <div className="space-y-6">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white">
                Target Upload
              </h3>

              <div className="container mx-auto">
                {/* First Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="schemeperiod" value="Scheme Period" />
                    </div>
                    <Select
                      id="schemeperiod"
                      name="schemeperiod"
                      required
                      onChange={(e) =>
                        setTargetInput({
                          ...targetInput,
                          [e.target.name]: e.target.value,
                        })
                      }
                      className="w-full"
                    >
                      <option value="">Select an option</option>
                      {Array.isArray(SchemePeriod) &&
                        SchemePeriod.map((SP) => (
                          <option key={SP.id} value={SP.id}>
                            {SP.scheme_period_name} ({SP.from_date} -{" "}
                            {SP.to_date})
                          </option>
                        ))}
                    </Select>
                  </div>

                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="applicableto" value="Applicable to" />
                    </div>
                    <Select
                      id="applicableto"
                      name="applicableto"
                      required
                      onChange={(e) =>
                        setTargetInput({
                          ...targetInput,
                          [e.target.name]: e.target.value,
                        })
                      }
                      className="w-full"
                    >
                      <option value="">Select an option</option>
                      <option>All</option>
                      <option>NPO</option>
                      <option>OPC</option>
                    </Select>
                  </div>
                </div>

                {/* Second Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="payoutsettlement" value="Dealer Level" />
                    </div>

                    <Select
                      id="payoutsettlement"
                      name="payoutsettlement"
                      required
                      onChange={(e) =>
                        setTargetInput({
                          ...targetInput,
                          [e.target.name]: e.target.value,
                        })
                      }
                      className="w-full"
                    >
                      <option value="">Select an option</option>
                      <option>Parent</option>
                      <option>Child</option>
                    </Select>
                  </div>

                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="overall" value="Select Overall / Focus" />
                    </div>
                    <Select
                      id="overall"
                      name="overall"
                      required
                      onChange={handleOverallChange}
                      className="w-full"
                    >
                      <option value="">Select an option</option>
                      <option>Overall</option>
                      <option>Focus</option>
                    </Select>
                  </div>
                </div>

                {/* Focus Based On Section 
                        {targetInput.overall === 'Focus' && (*/}
                {targetInput.overall === "Focus" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 border border-gray-300 p-4 rounded">
                    <div>
                      <div className="mb-2 block">
                        <Label
                          htmlFor="focus based on"
                          value="Focus Based On"
                        />
                        <div className="flex items-center space-x-4">
                          <label className="flex items-center space-x-2">
                            <input
                              type="radio"
                              name="selectionType"
                              value="Single"
                              checked={targetInput.selectionType === "Single"}
                              onChange={handleSelectionChange}
                            />
                            <span>Single</span>
                          </label>
                          <label className="flex items-center space-x-2">
                            <input
                              type="radio"
                              name="selectionType"
                              value="Multiple"
                              checked={targetInput.selectionType === "Multiple"}
                              onChange={handleSelectionChange}
                            />
                            <span>Multiple</span>
                          </label>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="mb-2 block">
                        <Label
                          htmlFor="model"
                          value="Select Model / Multiple"
                        />
                        {/* Input field for searching */}
                        <input
                          type="text"
                          value={searchTerm}
                          onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setIsDropdownVisible(true); // Show the dropdown when typing
                          }}
                          placeholder="Search and select..."
                          className="w-full px-4 py-2 border border-gray-300 rounded"
                        />

                        {/* Dropdown with filtered options */}
                        {isDropdownVisible && filteredOptions.length > 0 && (
                          <ul className="absolute z-10  w-1/3 bg-white border border-gray-300 rounded mt-1 max-h-60 overflow-auto">
                            {filteredOptions.map((item) => {
                              const value =
                                targetInput.selectionType === "Single"
                                  ? item.model_id
                                  : item.model_group_id;
                              const label =
                                targetInput.selectionType === "Single"
                                  ? item.model_name
                                  : item.model_group_name;
                              return (
                                <li
                                  key={value}
                                  className="cursor-pointer hover:bg-gray-200 px-4 py-2"
                                  onClick={() => handleSelect(value, label)} // Pass both value and label
                                >
                                  {label}
                                </li>
                              );
                            })}
                          </ul>
                        )}

                        {/* Message when no options match the search term */}
                        {isDropdownVisible && filteredOptions.length === 0 && (
                          <div className="absolute z-10 w-1/3 bg-white border border-gray-300 rounded mt-1 px-4 py-2">
                            No options found.
                          </div>
                        )}

                        {/*  <Select
                                       id="model"
                                       name="model"
                                       required
                                       onChange={(e) => setSelectedModel(e.target.value)}
                                       className="w-full"
                                    >
                                       <option value="">Select an option</option>
                                       {targetInput.selectionType === 'Single' &&
                                          Model &&
                                          Model.map((item) => (
                                             <option key={item.model_id} value={item.model_id}>
                                                {item.model_name}
                                             </option>
                                          ))}

                                       {targetInput.selectionType === 'Group' &&
                                          ModelGroup &&
                                          ModelGroup.map((item) => (
                                             <option key={item.model_group_id} value={item.model_group_id}>
                                                {item.model_group_name}
                                             </option>
                                          ))}
                                    </Select> */}
                      </div>
                    </div>
                  </div>
                )}

                {/* Third Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="mb-2 block">
                      <Label
                        htmlFor="quantity"
                        value="Select Quantity / Value"
                      />
                    </div>
                    <Select
                      id="quantity"
                      name="quantity"
                      required
                      onChange={(e) =>
                        setTargetInput({
                          ...targetInput,
                          [e.target.name]: e.target.value,
                        })
                      }
                      className="w-full"
                    >
                      <option value="">Select an option</option>
                      <option>Quantity</option>
                      <option>Value</option>
                    </Select>
                  </div>

                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="file-upload" value="Based On" />
                    </div>
                    <Select
                      id="basedon"
                      name="basedon"
                      required
                      onChange={(e) =>
                        setTargetInput({
                          ...targetInput,
                          [e.target.name]: e.target.value,
                        })
                      }
                    >
                      <option value="">Select an option</option>
                      <option>Sell In</option>
                      <option>Sell Out</option>
                      {/* <option>Both</option> */}
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="file-upload" value="File Upload" />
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
                              timer: 2000,
                              showConfirmButton: false,
                            });
                            return;
                          }

                          setTargetInput({
                            ...targetInput,
                            [e.target.name]: file,
                          });
                        }
                      }}
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
            </div>

            <br />

            <div className="flex justify-center gap-4">
              <Button
                style={{ backgroundColor: "#FF8A27" }}
                type="button"
                onClick={uploadtargetFile}
              >
                Submit
              </Button>

              <Button
                className="bg-green-500 "
                type="button"
                onClick={() => UploadFormat()}
              >
                {"Download Template"}
              </Button>
            </div>
          </div>
        </Modal.Body>
      </Modal>

      <Modal
        show={opentargetincentiveModal}
        size="xl"
        onClose={() => {
          setOpentargetincentiveModal(false);
          setShowFocusmodelincentive(false);
          resetForm();
        }}
        popup
      >
        <Modal.Header />
        <Modal.Body>
          <div>
            {loading && <Spinner />}
            <div className="space-y-6">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white">
                Target Upload - Incentive
              </h3>

              <div className="container mx-auto">
                {/* First Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="schemeperiod" value="Scheme Period" />
                    </div>
                    <Select
                      id="schemeperiod"
                      name="schemeperiod"
                      required
                      onChange={(e) =>
                        setTargetincentiveInput({
                          ...targetincentiveInput,
                          [e.target.name]: e.target.value,
                        })
                      }
                      className="w-full"
                    >
                      <option value="">Select an option</option>
                      {Array.isArray(SchemePeriod) &&
                        SchemePeriod.map((SP) => (
                          <option key={SP.id} value={SP.id}>
                            {SP.scheme_period_name} ({SP.from_date} -{" "}
                            {SP.to_date})
                          </option>
                        ))}
                    </Select>
                  </div>

                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="applicableto" value="Applicable to" />
                    </div>
                    <Select
                      id="applicableto"
                      name="applicableto"
                      required
                      onChange={(e) =>
                        setTargetincentiveInput({
                          ...targetincentiveInput,
                          [e.target.name]: e.target.value,
                        })
                      }
                      className="w-full"
                    >
                      <option value="">Select an option</option>
                      <option>Store</option>
                      <option>ZM</option>
                      <option>BDM</option>
                      <option>OSM</option>
                      <option>OEC</option>
                    </Select>
                  </div>
                </div>
                {/* Second Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="mb-2 block">
                      <Label
                        htmlFor="quantity"
                        value="Select Quantity / Value"
                      />
                    </div>
                    <Select
                      id="quantity"
                      name="quantity"
                      required
                      onChange={(e) =>
                        setTargetincentiveInput({
                          ...targetincentiveInput,
                          [e.target.name]: e.target.value,
                        })
                      }
                      className="w-full"
                    >
                      <option value="">Select an option</option>
                      <option>Quantity</option>
                      <option>Value</option>
                    </Select>
                  </div>

                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="file-upload" value="Based On" />
                    </div>
                    <Select
                      id="basedon"
                      name="basedon"
                      required
                      onChange={(e) =>
                        setTargetincentiveInput({
                          ...targetincentiveInput,
                          [e.target.name]: e.target.value,
                        })
                      }
                    >
                      <option value="">Select an option</option>
                      <option>Sell In</option>
                      <option>Sell Out</option>
                      <option>Primary</option>
                      {/* <option>Both</option> */}
                    </Select>
                  </div>
                </div>
                {/* Third Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="applicableto" value="Target Type" />
                    </div>
                    <Select
                      id="applicableto"
                      name="targettype"
                      required
                      onChange={(e) =>
                        setTargetincentiveInput({
                          ...targetincentiveInput,
                          [e.target.name]: e.target.value,
                        })
                      }
                      className="w-full"
                    >
                      <option value="">Select an option</option>
                      <option>T1</option>
                      <option>T2</option>
                      <option>Standard</option>
                    </Select>
                  </div>
                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="overall" value="Select Overall / Focus" />
                    </div>
                    <Select
                      id="overall"
                      name="overall"
                      required
                      onChange={handleOverallChangeincentive}
                      className="w-full"
                    >
                      <option value="">Select an option</option>
                      <option>Overall</option>
                      <option>Focus</option>
                    </Select>
                  </div>
                </div>

                {/* Focus Based On Section 
                        {targetincentiveInput.overall === 'Focus' && (*/}
                {targetincentiveInput.overall === "Focus" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 border border-gray-300 p-4 rounded">
                    <div>
                      <div className="mb-2 block">
                        <Label
                          htmlFor="focus based on"
                          value="Focus Based On"
                        />
                        <div className="flex items-center space-x-4">
                          <label className="flex items-center space-x-2">
                            <input
                              type="radio"
                              name="selectionType"
                              value="Single"
                              checked={
                                targetincentiveInput.selectionType === "Single"
                              }
                              onChange={handleSelectionChangeincentive}
                            />
                            <span>Single</span>
                          </label>
                          <label className="flex items-center space-x-2">
                            <input
                              type="radio"
                              name="selectionType"
                              value="Multiple"
                              checked={
                                targetincentiveInput.selectionType ===
                                "Multiple"
                              }
                              onChange={handleSelectionChangeincentive}
                            />
                            <span>Multiple</span>
                          </label>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="mb-2 block">
                        <Label
                          htmlFor="model"
                          value="Select Model / Multiple"
                        />
                        {/* Input field for searching */}
                        <input
                          type="text"
                          value={searchTerm}
                          onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setIsDropdownVisible(true); // Show the dropdown when typing
                          }}
                          placeholder="Search and select..."
                          className="w-full px-4 py-2 border border-gray-300 rounded"
                        />

                        {/* Dropdown with filtered options */}
                        {isDropdownVisible && ifilteredOptions.length > 0 && (
                          <ul className="absolute z-10 w-1/3 bg-white border border-gray-300 rounded mt-1 max-h-60 overflow-auto">
                            {ifilteredOptions.map((item) => {
                              const value =
                                targetincentiveInput.selectionType === "Single"
                                  ? item.model_id
                                  : item.model_group_id;
                              const label =
                                targetincentiveInput.selectionType === "Single"
                                  ? item.model_name
                                  : item.model_group_name;
                              return (
                                <li
                                  key={value}
                                  className="cursor-pointer hover:bg-gray-200 px-4 py-2"
                                  onClick={() => handleSelect(value, label)} // Pass both value and label
                                >
                                  {label}
                                </li>
                              );
                            })}
                          </ul>
                        )}

                        {/* Message when no options match the search term */}
                        {isDropdownVisible && ifilteredOptions.length === 0 && (
                          <div className="absolute z-10 w-1/3 bg-white border border-gray-300 rounded mt-1 px-4 py-2">
                            No options found.
                          </div>
                        )}
                        {/*
                                    <Select
                                       id="model"
                                       name="model"
                                       required
                                       onChange={(e) => setSelectedModel2(e.target.value)}
                                       className="w-full"
                                    >
                                       <option value="">Select an option</option>
                                       {targetincentiveInput.selectionType === 'Single' &&
                                          Model &&
                                          Model.map((item) => (
                                             <option key={item.model_id} value={item.model_id}>
                                                {item.model_name}
                                             </option>
                                          ))}

                                       {targetincentiveInput.selectionType === 'Group' &&
                                          ModelGroup &&
                                          ModelGroup.map((item) => (
                                             <option key={item.model_group_id} value={item.model_group_id}>
                                                {item.model_group_name}
                                             </option>
                                          ))}
                                    </Select>*/}
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="mb-2 block">
                      <Label htmlFor="file-upload" value="File Upload" />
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
                              timer: 2000,
                              showConfirmButton: false,
                            });
                            return;
                          }

                          setTargetincentiveInput({
                            ...targetincentiveInput,
                            [e.target.name]: file,
                          });
                        }
                      }}
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
            </div>

            <br />

            <div className="flex justify-center gap-4">
              <Button
                style={{ backgroundColor: "#FF8A27" }}
                type="button"
                onClick={uploadtargetincentiveFile}
              >
                Submit
              </Button>

              <Button
                className="bg-green-500 "
                type="button"
                onClick={() => UploadFormat()}
              >
                {"Download Template"}
              </Button>
            </div>
          </div>
        </Modal.Body>
      </Modal>

      <Modal
        show={openmasterModal}
        size="md"
        onClose={() => setOpenmasterModal(false)}
        popup
      >
        <Modal.Header />
        <Modal.Body>
          <div>
            {loading && <Spinner />}
            <div className="space-y-6">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white">
                Master File Upload
              </h3>
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="email" value="Select  Type" />
                </div>
                <Select
                  id="basedon"
                  name="selecttype"
                  required
                  onChange={(e) =>
                    setMasterInput({
                      ...masterInput,
                      [e.target.name]: e.target.value,
                    })
                  }
                >
                  <option value="">Select an option</option>
                  <option>Item Master</option>
                  <option> Customer data </option>
                  <option> Customer group</option>
                  <option>Price Master</option>                 
                  
                </Select>
              </div>

              <div>
                <div className="mb-2 block">
                  <Label htmlFor="email" value="File Upload" />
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

                      setMasterInput({ ...masterInput, [e.target.name]: file });
                    }
                  }}
                />
              </div>
            </div>
            <br />
            <div className="flex justify-center gap-4">
              <Button
                style={{ backgroundColor: "#FF8A27" }}
                type="button"
                onClick={uploadmasterFile}
              >
                {"Submit"}
              </Button>
              <Button
                className="bg-green-500 "
                type="button"
                onClick={() => UploadFormat()}
              >
                {"Download Template"}
              </Button>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}
