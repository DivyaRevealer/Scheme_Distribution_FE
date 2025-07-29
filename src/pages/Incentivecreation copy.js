import {
  Button,
  Label,
  TextInput,
  Select,
  Table,
  Radio,
  Checkbox,
} from "flowbite-react";
import React, { useState, useEffect } from "react";
import "../style/schemecreation.css";
import Multiselect from "multiselect-react-dropdown";
import axios from "axios";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.css";
import { useNavigate } from "react-router-dom";
import { IoMdClose } from "react-icons/io";

function Incentivecreation() {
  const [Input, setInput] = useState({
    incentivename: "",
    incentiveperiod: "",
    incentivetype: "",
    basedon: "",
    model: "",
    productcategory: "",
    applicableto: "",
  });
  const [Model, setModel] = useState({});
  const [applicableto, setapplicableto] = useState({});
  const [productcategory, setproductcategory] = useState({});
  const [schemetype, setschemetype] = useState({});
  const [ModelGroup, setModelGroup] = useState({});
  const [SchemePeriod, setSchemePeriod] = useState({});
  const [selectedCategory, setSelectedCategory] = useState("");
  const [salaryband,setsalaryband]  = useState({});
  const navigate = useNavigate();

  const onChangeValue = (e) => {
    setInput({ ...Input, [e.target.name]: e.target.value });
  };

  const [selectedOptions, setSelectedOptions] = useState([]);
  const [noneSelected, setNoneSelected] = useState(false);

  const handleCheckboxChange = (event) => {
    const { id, checked } = event.target;

    setSelectedOptions((prev) =>
      checked ? [...prev, id] : prev.filter((option) => option !== id)
    );
  };

  useEffect(() => {
    fetchmodel();
    fetchmodelGroup();
    fetchapplicableto();
    fetchproductcategory();
    fetchschemetype();
    fetchSchemePeriod();
    fetchSalaryband();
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

  const fetchSchemePeriod = async () => {
    try {
      const response = await axios.get("/scheme_period/");
      setSchemePeriod(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const fetchapplicableto = async () => {
    try {
      const response = await axios.get("/incentive_applicable_to/");
      const applicabletoData = response.data;
      setapplicableto(applicabletoData);
    } catch (error) {
      console.error("Error fetching applicableto data:", error);
    }
  };

  const fetchschemetype = async () => {
    try {
      const response = await axios.get("/scheme_type/");
      const schemetypeData = response.data;
      setschemetype(schemetypeData);
    } catch (error) {
      console.error("Error fetching applicableto data:", error);
    }
  };

  const fetchproductcategory = async () => {
    try {
      const response = await axios.get("/product_category/");
      const productcategoryData = response.data;
      setproductcategory(productcategoryData);
    } catch (error) {
      console.error("Error fetching productcategory data:", error);
    }
  };

  const fetchSalaryband = async () => {
    try {
      const response = await axios.get("/salary_band/");
      const SalaryBandData = response.data;
      setsalaryband(SalaryBandData);
    } catch (error) {
      console.error("Error fetching Model data:", error);
    }
  };

  const fetchmodelGroup = async () => {
    try {
      const response = await axios.get("/modelgroup/");
      const ModelGroupData = response.data;
      setModelGroup(ModelGroupData);
    } catch (error) {
      console.error("Error fetching Model data:", error);
    }
  };

  const handleRadioChange = (event) => {
    setSelectedCategory(event.target.value);
  };

  // General Incentive Scheme

  // General Incentive Scheme -Sell in

  const [GSIrows, setGSIrows] = useState([{ tfrom: "", tto: "", payout: "" }]);
  const handleGSIInputChange = (index, field, value) => {
    if (field === "payout" || field === "tfrom" || field === "tto") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = GSIrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setGSIrows(newRows);
  };

  const handleGSIInputBlur = (index, field) => {
    const newRows = [...GSIrows];
    const currentRow = newRows[index];

    if (field === "tfrom" || field === "tto") {
      const tfromValue = parseFloat(currentRow.tfrom);
      const ttoValue = parseFloat(currentRow.tto);

      if (tfromValue >= ttoValue) {
        Swal.fire({
          icon: "error",
          text: "Target From must be less than Target To...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }

      if (index > 0) {
        const prevRow = newRows[index - 1];
        if (parseFloat(prevRow.tto) >= tfromValue) {
          Swal.fire({
            icon: "error",
            text: "Target To in the previous row must be less than Target From in the current row...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }

      if (index < newRows.length - 1) {
        const nextRow = newRows[index + 1];
        if (ttoValue >= parseFloat(nextRow.tfrom)) {
          Swal.fire({
            icon: "error",
            text: "Target To in the current row must be less than Target From in the next row...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }
    }

    setGSIrows(newRows);
  };

  const handleDeleteGSIRow = (index) => {
    const newRows = GSIrows.filter((row, i) => i !== index);
    setGSIrows(newRows);
  };
  const handleAddGSIRow = () => {
    setGSIrows([...GSIrows, { tfrom: "", tto: "", payout: "" }]);
  };

  //maximum general Incenive scheme sellin

  const setGSImaximumrangepayout = () => {
    const MtoValues = GSIrows.map((row) => parseFloat(row.tto));
    const maxMto = Math.max(...MtoValues);

    if (maxMto !== 0) {
      setGSIMRrows([
        { tfrom: maxMto +1, tto: 100000, payout: "" ,max : maxMto}
      ]);
      setGSIMRFlag(true);
    } else {
      Swal.fire({
        icon: "error",
        text: "Please fill the all values",
        type: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };
  const [GSIMRFlag, setGSIMRFlag] =useState(false);
  const [GSIMRrows, setGSIMRrows] = useState([{ tfrom: "", tto: 100000, payout: "" ,max : ""}]);
  const handleGSIMRInputChange = (index, field, value) => {
    if (field === "payout" || field === "tfrom" || field === "tto") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = GSIMRrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setGSIMRrows(newRows);
  };

  // General Incentive Scheme -Sell out
  const [GSOrows, setGSOrows] = useState([{ tfrom: "", tto: "", payout: "" }]);
  const handleGSOInputChange = (index, field, value) => {
    if (field === "payout" || field === "tfrom" || field === "tto") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = GSOrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setGSOrows(newRows);
  };

  const handleGSOInputBlur = (index, field) => {
    const newRows = [...GSOrows];
    const currentRow = newRows[index];

    if (field === "tfrom" || field === "tto") {
      const tfromValue = parseFloat(currentRow.tfrom);
      const ttoValue = parseFloat(currentRow.tto);

      if (tfromValue >= ttoValue) {
        Swal.fire({
          icon: "error",
          text: "Target From must be less than Target To...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }

      if (index > 0) {
        const prevRow = newRows[index - 1];
        if (parseFloat(prevRow.tto) >= tfromValue) {
          Swal.fire({
            icon: "error",
            text: "Target To in the previous row must be less than Target From in the current row...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }

      if (index < newRows.length - 1) {
        const nextRow = newRows[index + 1];
        if (ttoValue >= parseFloat(nextRow.tfrom)) {
          Swal.fire({
            icon: "error",
            text: "Target To in the current row must be less than Target From in the next row...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }
    }

    setGSOrows(newRows);
  };

  const handleDeleteGSORow = (index) => {
    const newRows = GSOrows.filter((row, i) => i !== index);
    setGSOrows(newRows);
  };
  const handleAddGSORow = () => {
    setGSOrows([...GSOrows, { tfrom: "", tto: "", payout: "" }]);
  };

  const setGSOmaximumrangepayout = () => {
    const MtoValues = GSOrows.map((row) => parseFloat(row.tto));
    const maxMto = Math.max(...MtoValues);

    if (maxMto !== 0) {
      setGSOMRrows([
        { tfrom: maxMto +1, tto: 100000, payout: "" ,max : maxMto}
      ]);
      setGSOMRFlag(true);
    } else {
      Swal.fire({
        icon: "error",
        text: "Please fill the all values",
        type: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };
  const [GSOMRFlag, setGSOMRFlag] =useState(false);
  const [GSOMRrows, setGSOMRrows] = useState([{ tfrom: "", tto: "", payout: "" }]);
  const handleGSOMRInputChange = (index, field, value) => {
    if (field === "payout" || field === "tfrom" || field === "tto") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = GSOMRrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setGSOMRrows(newRows);
  };

  // General Incentive Scheme -Focus Model - Sell-In
  const [FGSImodel, setFGSImodel] = useState("");
  const [GFSIrows, setGFSIrows] = useState([
    { tfrom: "", tto: "", payout: "" },
  ]);
  const handleGFSIInputChange = (index, field, value) => {
    if (field === "payout" || field === "tfrom" || field === "tto") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = GFSIrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setGFSIrows(newRows);
  };

  const handleGFSIInputBlur = (index, field) => {
    const newRows = [...GFSIrows];
    const currentRow = newRows[index];

    if (field === "tfrom" || field === "tto") {
      const tfromValue = parseFloat(currentRow.tfrom);
      const ttoValue = parseFloat(currentRow.tto);

      if (tfromValue >= ttoValue) {
        Swal.fire({
          icon: "error",
          text: "Target From must be less than Target To...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }

      if (index > 0) {
        const prevRow = newRows[index - 1];
        if (parseFloat(prevRow.tto) >= tfromValue) {
          Swal.fire({
            icon: "error",
            text: "Target To in the previous row must be less than Target From in the current row...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }

      if (index < newRows.length - 1) {
        const nextRow = newRows[index + 1];
        if (ttoValue >= parseFloat(nextRow.tfrom)) {
          Swal.fire({
            icon: "error",
            text: "Target To in the current row must be less than Target From in the next row...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }
    }

    setGFSIrows(newRows);
  };

  const handleDeleteGFSIRow = (index) => {
    const newRows = GFSIrows.filter((row, i) => i !== index);
    setGFSIrows(newRows);
  };
  const handleAddGFSIRow = () => {
    setGFSIrows([...GFSIrows, { tfrom: "", tto: "", payout: "" }]);
  };

  const setFGSImaximumrangepayout = () => {
    const MtoValues = GFSIrows.map((row) => parseFloat(row.tto));
    const maxMto = Math.max(...MtoValues);

    if (maxMto !== 0) {
      setGFSIMRrows([
        { tfrom: maxMto +1, tto: 100000, payout: "" ,max : maxMto}
      ]);
      setFGSIMRFlag(true);
    } else {
      Swal.fire({
        icon: "error",
        text: "Please fill the all values",
        type: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  const [FGSIMRFlag, setFGSIMRFlag] =useState(false);
  const [GFSIMRrows, setGFSIMRrows] = useState([
    { tfrom: "", tto: "", payout: "" },
  ]);
  const handleGFSIMRInputChange = (index, field, value) => {
    if (field === "payout" || field === "tfrom" || field === "tto") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = GFSIMRrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setGFSIMRrows(newRows);
  };

  // General Incentive Scheme -Focus Model - Sell-Out
  const [FGSOmodel, setFGSOmodel] = useState("");
  const [GFSOrows, setGFSOrows] = useState([
    { tfrom: "", tto: "", payout: "" },
  ]);
  const handleGFSOInputChange = (index, field, value) => {
    if (field === "payout" || field === "tfrom" || field === "tto") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = GFSOrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setGFSOrows(newRows);
  };

  const handleGFSOInputBlur = (index, field) => {
    const newRows = [...GFSOrows];
    const currentRow = newRows[index];

    if (field === "tfrom" || field === "tto") {
      const tfromValue = parseFloat(currentRow.tfrom);
      const ttoValue = parseFloat(currentRow.tto);

      if (tfromValue >= ttoValue) {
        Swal.fire({
          icon: "error",
          text: "Target From must be less than Target To...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }

      if (index > 0) {
        const prevRow = newRows[index - 1];
        if (parseFloat(prevRow.tto) >= tfromValue) {
          Swal.fire({
            icon: "error",
            text: "Target To in the previous row must be less than Target From in the current row...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }

      if (index < newRows.length - 1) {
        const nextRow = newRows[index + 1];
        if (ttoValue >= parseFloat(nextRow.tfrom)) {
          Swal.fire({
            icon: "error",
            text: "Target To in the current row must be less than Target From in the next row...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }
    }

    setGFSOrows(newRows);
  };

  const handleDeleteGFSORow = (index) => {
    const newRows = GFSOrows.filter((row, i) => i !== index);
    setGFSOrows(newRows);
  };
  const handleAddGFSORow = () => {
    setGFSOrows([...GFSOrows, { tfrom: "", tto: "", payout: "" }]);
  };

  const setFGSOmaximumrangepayout = () => {
    const MtoValues = GFSOrows.map((row) => parseFloat(row.tto));
    const maxMto = Math.max(...MtoValues);

    if (maxMto !== 0) {
      setGFSOMRrows([
        { tfrom: maxMto +1, tto: 100000, payout: "" ,max : maxMto}
      ]);
      setFGSOMRFlag(true);
    } else {
      Swal.fire({
        icon: "error",
        text: "Please fill the all values",
        type: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  const [FGSOMRFlag, setFGSOMRFlag] =useState(false);
  const [GFSOMRrows, setGFSOMRrows] = useState([
    { tfrom: "", tto: "", payout: "" },
  ]);
  const handleGFSOMRInputChange = (index, field, value) => {
    if (field === "payout" || field === "tfrom" || field === "tto") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = GFSOMRrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setGFSOMRrows(newRows);
  };

  // General Incentive Scheme -OEC Productivity

  const [GOECrows, setGOECrows] = useState([
    { pfrom: "", pto: "", payout: "" },
  ]);
  const handleGOECInputChange = (index, field, value) => {
    if (field === "pto" || field === "pfrom" || field === "payout") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = GOECrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setGOECrows(newRows);
  };

  const handleGOECInputBlur = (index, field) => {
    const newRows = [...GOECrows];
    const currentRow = newRows[index];

    if (field === "pfrom" || field === "pto") {
      const pfromValue = parseFloat(currentRow.pfrom);
      const ptoValue = parseFloat(currentRow.pto);

      if (pfromValue >= ptoValue) {
        Swal.fire({
          icon: "error",
          text: "Prod From must be less than Prod To...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }

      if (index > 0) {
        const prevRow = newRows[index - 1];
        if (parseFloat(prevRow.pto) >= pfromValue) {
          Swal.fire({
            icon: "error",
            text: "Prod To in the previous row must be less than Prod From in the current row...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }

      if (index < newRows.length - 1) {
        const nextRow = newRows[index + 1];
        if (ptoValue >= parseFloat(nextRow.pfrom)) {
          Swal.fire({
            icon: "error",
            text: "Prod To in the current row must be less than Prod From in the next row...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }
    }

    setGOECrows(newRows);
  };

  const handleDeleteGOECRow = (index) => {
    const newRows = GOECrows.filter((row, i) => i !== index);
    setGOECrows(newRows);
  };
  const handleAddGOECRow = () => {
    setGOECrows([...GOECrows, { pfrom: "", pto: "", payout: "" }]);
  };

  const setGOECmaximumrangepayout = () => {
    const MtoValues = GOECrows.map((row) => parseFloat(row.pto));
    const maxMto = Math.max(...MtoValues);

    if (maxMto !== 0) {
      setGOECMRrows([
        { pfrom: maxMto +1 , pto: 10000, payout: "",max:maxMto }
      ]);
      setGOECMRFlag(true);
    } else {
      Swal.fire({
        icon: "error",
        text: "Please fill the all values",
        type: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  const [FGOECMRFlag, setGOECMRFlag] =useState(false);
  const [GOECMRrows, setGOECMRrows] = useState([
    { pfrom: "", pto: 10000, payout: "" ,max:"" },
  ]);
  const handleGOECMRInputChange = (index, field, value) => {
    if (field === "pto" || field === "pfrom" || field === "payout") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = GOECMRrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setGOECMRrows(newRows);
  };


  // MOP Flat Incentive
  const [MOProws, setMOProws] = useState([{ mfrom: "", mto: "", payout: "" }]);
  const handleMOPInputChange = (index, field, value) => {
    if (field === "mto" || field === "mfrom" || field === "payout") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = MOProws.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setMOProws(newRows);
  };

  const handleMOPInputBlur = (index, field) => {
    const newRows = [...MOProws];
    const currentRow = newRows[index];

    if (field === "mfrom" || field === "mto") {
      const mfromValue = parseFloat(currentRow.mfrom);
      const mtoValue = parseFloat(currentRow.mto);

      if (mfromValue >= mtoValue) {
        Swal.fire({
          icon: "error",
          text: "MOP From must be less than MOP To...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }

      if (index > 0) {
        const prevRow = newRows[index - 1];
        if (parseFloat(prevRow.mto) >= mfromValue) {
          Swal.fire({
            icon: "error",
            text: "MOP To in the previous row must be less than MOP From in the current row...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }

      if (index < newRows.length - 1) {
        const nextRow = newRows[index + 1];
        if (mtoValue >= parseFloat(nextRow.mfrom)) {
          Swal.fire({
            icon: "error",
            text: "MOP To in the current row must be less than MOP From in the next row...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }
    }

    setMOProws(newRows);
  };

  const handleDeleteMOPRow = (index) => {
    const newRows = MOProws.filter((row, i) => i !== index);
    setMOProws(newRows);
  };
  const handleAddMOPRow = () => {
    setMOProws([...MOProws, { mfrom: "", mto: "", payout: "" }]);
  };

  const setMOPmaximumrangepayout = () => {
    const MtoValues = MOProws.map((row) => parseFloat(row.mto));
    const maxMto = Math.max(...MtoValues);

    if (maxMto !== 0) {
      setMOPMRrows([
        {
          mfrom:maxMto+1, mto: 100000, payout: "" ,max :maxMto
        },
      ]);
      setMOPMRFlag(true);
    } else {
      Swal.fire({
        icon: "error",
        text: "Please fill the all values",
        type: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  const [MOPMRFlag, setMOPMRFlag] =useState(false);
  const [MOPMRrows, setMOPMRrows] = useState([{ mfrom: "", mto: 100000, payout: "" ,max :"" }]);
  const handleMOPMRInputChange = (index, field, value) => {
    if (field === "mto" || field === "mfrom" || field === "payout") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = MOPMRrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setMOPMRrows(newRows);
  };

  // Senior OSM Incentive

  //Salary Achievement OEC Count
  const [SOSMrows, setSOSMrows] = useState([{ from: "", to: "", payout: "" }]);
  const handleSOSMInputChange = (index, field, value) => {
    if (field === "to" || field === "from" || field === "payout") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = SOSMrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setSOSMrows(newRows);
  };

  const handleSOSMInputBlur = (index, field) => {
    const newRows = [...SOSMrows];
    const currentRow = newRows[index];

    if (field === "from" || field === "to") {
      const fromValue = parseFloat(currentRow.from);
      const toValue = parseFloat(currentRow.to);

      if (fromValue >= toValue) {
        Swal.fire({
          icon: "error",
          text: " From must be less than  To...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }

      if (index > 0) {
        const prevRow = newRows[index - 1];
        if (parseFloat(prevRow.to) >= fromValue) {
          Swal.fire({
            icon: "error",
            text: "To in the previous row must be less than  From in the current row...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }

      if (index < newRows.length - 1) {
        const nextRow = newRows[index + 1];
        if (toValue >= parseFloat(nextRow.from)) {
          Swal.fire({
            icon: "error",
            text: " To in the current row must be less than From in the next row...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }
    }

    setSOSMrows(newRows);
  };

  const handleDeleteSOSMRow = (index) => {
    const newRows = SOSMrows.filter((row, i) => i !== index);
    setSOSMrows(newRows);
  };
  const handleAddSOSMRow = () => {
    setSOSMrows([...SOSMrows, { from: "", to: "", payout: "" }]);
  };

  const setSOSMRmaximumrangepayout = () => {
    const MtoValues = SOSMrows.map((row) => parseFloat(row.to));
    const maxMto = Math.max(...MtoValues);

    if (maxMto !== 0) {
      setSOSMRrows([
        { from: maxMto+1 , to: 100000, payout: "" ,max:maxMto }
      ]);
      setSOSMFlag(true);
    } else {
      Swal.fire({
        icon: "error",
        text: "Please fill the all values",
        type: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  //maximum range for salary achievement
  const [SOSMFlag, setSOSMFlag] = useState(false);
  const [SOSMRrows, setSOSMRrows] = useState([{ from: "", to: 100000, payout: "" }]);
  const handleSOSMRInputChange = (index, field, value) => {
    if (field === "to" || field === "from" || field === "payout") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = SOSMRrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setSOSMRrows(newRows);
  };

  //Low Productivity OEC Count

  const [POSMrows, setPOSMrows] = useState([{ from: "", to: "", payout: "" }]);
  const handlePOSMInputChange = (index, field, value) => {
    if (field === "to" || field === "from" || field === "payout") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = POSMrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setPOSMrows(newRows);
  };

  const handlePOSMInputBlur = (index, field) => {
    const newRows = [...POSMrows];
    const currentRow = newRows[index];

    if (field === "from" || field === "to") {
      const fromValue = parseFloat(currentRow.from);
      const toValue = parseFloat(currentRow.to);

      if (fromValue >= toValue) {
        Swal.fire({
          icon: "error",
          text: " From must be less than  To...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }

      if (index > 0) {
        const prevRow = newRows[index - 1];
        if (parseFloat(prevRow.to) >= fromValue) {
          Swal.fire({
            icon: "error",
            text: "To in the previous row must be less than  From in the current row...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }

      if (index < newRows.length - 1) {
        const nextRow = newRows[index + 1];
        if (toValue >= parseFloat(nextRow.from)) {
          Swal.fire({
            icon: "error",
            text: " To in the current row must be less than From in the next row...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }
    }

    setPOSMrows(newRows);
  };

  const handleDeletePOSMRow = (index) => {
    const newRows = POSMrows.filter((row, i) => i !== index);
    setPOSMrows(newRows);
  };
  const handleAddPOSMRow = () => {
    setPOSMrows([...POSMrows, { from: "", to: "", payout: "" }]);
  };

  //maximum range payout
  const setPOSMRmaximumrangepayout = () => {
    const MtoValues = POSMrows.map((row) => parseFloat(row.to));
    const maxMto = Math.max(...MtoValues);

    if (maxMto !== 0) {
      setPOSMRrows([
        { from: maxMto+1 , to: 100000, payout: "" ,max:maxMto }
      ]);
      setPOSMRFlag(true);
    } else {
      Swal.fire({
        icon: "error",
        text: "Please fill the all values",
        type: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };
  const [POSMRFlag, setPOSMRFlag] = useState(false);
  const [POSMRrows, setPOSMRrows] = useState([{ from: "", to: 100000, payout: "" ,max : ""}]);
  const handlePOSMRInputChange = (index, field, value) => {
    if (field === "to" || field === "from" || field === "payout") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = POSMRrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setPOSMRrows(newRows);
  };

  // Slab Based Additional Incentive
  const [SBAImodel, setSBAImodel] = useState("");
  const [SBAIrows, setSBAIrows] = useState([
    { sfrom: "", sto: "", payout: "" },
  ]);
  const handleSBAIInputChange = (index, field, value) => {
    if (field === "payout" || field === "sfrom" || field === "sto") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = SBAIrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setSBAIrows(newRows);
  };

  const handleSBAIInputBlur = (index, field) => {
    const newRows = [...SBAIrows];
    const currentRow = newRows[index];

    if (field === "sfrom" || field === "sto") {
      const sfromValue = parseFloat(currentRow.sfrom);
      const stoValue = parseFloat(currentRow.sto);

      if (sfromValue >= stoValue) {
        Swal.fire({
          icon: "error",
          text: "Slab From must be less than Slab To...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }

      if (index > 0) {
        const prevRow = newRows[index - 1];
        if (parseFloat(prevRow.sto) >= sfromValue) {
          Swal.fire({
            icon: "error",
            text: "Slab To in the previous row must be less than Slab From in the current row...",
            type: "error",
            timer: 2000,
            showConfirmBuston: false,
          });
          return;
        }
      }

      if (index < newRows.length - 1) {
        const nextRow = newRows[index + 1];
        if (stoValue >= parseFloat(nextRow.sfrom)) {
          Swal.fire({
            icon: "error",
            text: "Slab To in the current row must be less than Slab From in the next row...",
            type: "error",
            timer: 2000,
            showConfirmBuston: false,
          });
          return;
        }
      }
    }

    setSBAIrows(newRows);
  };

  const handleDeleteSBAIRow = (index) => {
    const newRows = SBAIrows.filter((row, i) => i !== index);
    setSBAIrows(newRows);
  };
  const handleAddSBAIRow = () => {
    setSBAIrows([...SBAIrows, { sfrom: "", sto: "", payout: "" }]);
  };

  const setSBAImaximumrangepayout = () => {
    const MtoValues = SBAIrows.map((row) => parseFloat(row.sto));
    const maxMto = Math.max(...MtoValues);

    if (maxMto !== 0) {
      setSBAIMRrows([
        { sfrom: maxMto +1 , sto: 100000, payout: "" ,max:maxMto},
      ]);
      setSBAIflag(true);
    } else {
      Swal.fire({
        icon: "error",
        text: "Please fill the all values",
        type: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  const [SBAIflag, setSBAIflag] = useState(false);
  const [SBAIMRrows, setSBAIMRrows] = useState([
    { sfrom: "", sto: 100000, payout: "" ,max:""},
  ]);
  const handleSBAIMRInputChange = (index, field, value) => {
    if (field === "payout" || field === "sfrom" || field === "sto") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = SBAIMRrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setSBAIMRrows(newRows);
  };

  //Master OEC Reward
  const [MOECmodel, setMOECmodel] = useState({model : "" ,target_type:""});
  const [MOECrows, setMOECrows] = useState([
    { kpi: "100% Productivity target achieved", payout: "" },
    { kpi: "90% to 99% T2 target achieved", payout: "" },
    { kpi: "100% T2 target achieved", payout: "" },
    { kpi: "All OEC's achieve 100% target on selected series", payout: "" },
  ]);
  const handleMOECInputChange = (index, field, value) => {
    if (field === "payout") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = MOECrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setMOECrows(newRows);
  };

  //Prebook Offer single
  const [PBSrows, setPBSrows] = useState([
    {
      slabfrom: "",
      slabto: "",
      target: "",
    },
  ]);
  const handleInputPBSChange = (index, field, value) => {
    if (field === "target" || field === "slabfrom" || field === "slabto") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    setPBSrows((prevRows) => {
      const newRows = prevRows.map((row, i) =>
        i === index ? { ...row, [field]: value } : row
      );
      return newRows;
    });
  };

  const handleInputPBSBlur = (index, field) => {
    const newRows = [...PBSrows];
    const currentRow = newRows[index];

    if (field === "slabfrom" || field === "slabto") {
      const fromValue = parseFloat(currentRow.slabfrom);
      const toValue = parseFloat(currentRow.slabto);

      if (fromValue >= toValue) {
        Swal.fire({
          icon: "error",
          text: "Slab From must be less than Slab To.",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }

      if (index > 0) {
        const prevRow = newRows[index - 1];
        if (parseFloat(prevRow.slabto) >= fromValue) {
          Swal.fire({
            icon: "error",
            text: "Slab To in the previous row must be less than Slab From in the current row.",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }

      if (index < newRows.length - 1) {
        const nextRow = newRows[index + 1];
        if (toValue >= parseFloat(nextRow.slabfrom)) {
          Swal.fire({
            icon: "error",
            text: "Slab To in the current row must be less than Slab From in the next row.",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }
    }

    setPBSrows(newRows);
  };

  const handleDeletePBSRow = (index) => {
    const newRows = PBSrows.filter((row, i) => i !== index);
    setPBSrows(newRows);
  };
  const handlePBSAddRow = () => {
    setPBSrows([...PBSrows, { slabfrom: "", slabto: "", target: "" }]);
  };
  const [showsPBSpayout, setshowsPREModel] = useState(true); // for cumalitive enable
  const [showsPBSmodelPayout, setShowsPBSmodelPayout] = useState(false); //for cumalative payout model enable
  const [selectedValue, setSelectedValue] = useState([]);
  const onSelect = (selectedList, selectedItem) => {
    setSelectedValue(selectedList);
    setSelectedModels(selectedList);
    // console.log(selectedValue);
  };

  const onRemove = (selectedList, removedItem) => {
    setSelectedValue(selectedList);
    setSelectedModels(selectedList);
  };

  const [selectedModels, setSelectedModels] = useState([]);

  //Prebook Offer Multiple
  const [cPBMrows, setcPBMrows] = useState([
    {
      slabfrom: "",
      slabto: "",
      target: "",
    },
  ]);
  const handleInputPBMChange = (index, field, value) => {
    if (field === "target" || field === "slabfrom" || field === "slabto") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = cPBMrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setcPBMrows(newRows);
  };

  const handleInputPBMBlur = (index, field) => {
    const newRows = [...cPBMrows];
    const currentRow = newRows[index];

    if (field === "slabfrom" || field === "slabto") {
      const fromValue = parseFloat(currentRow.slabfrom);
      const toValue = parseFloat(currentRow.slabto);

      if (fromValue >= toValue) {
        Swal.fire({
          icon: "error",
          text: "Slab From must be less than Slab To.",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }

      if (index > 0) {
        const prevRow = newRows[index - 1];
        if (parseFloat(prevRow.slabto) >= fromValue) {
          Swal.fire({
            icon: "error",
            text: "Slab To in the previous row must be less than Slab From in the current row.",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }

      if (index < newRows.length - 1) {
        const nextRow = newRows[index + 1];
        if (toValue >= parseFloat(nextRow.slabfrom)) {
          Swal.fire({
            icon: "error",
            text: "Slab To in the current row must be less than Slab From in the next row.",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }
    }

    setcPBMrows(newRows);
  };

  const [showsPBMmodelPayout, setshowsPBMmodelPayout] = useState(false); //for cumalative payout model enable

  const handleDeletecPBMRow = (index) => {
    const newRows = cPBMrows.filter((row, i) => i !== index);
    setcPBMrows(newRows);
  };
  const handlecPBMAddRow = () => {
    setcPBMrows([...cPBMrows, { slabfrom: "", slabto: "", target: "" }]);
  };



  // maximum prebook range value
  const [showsPRMR, setshowsPRMR] = useState(false);

  const setPBmaximumrangepayout = () => {
    if (Input.model === "Single") {
      const rtoValues = PBSrows.map((row) => parseFloat(row.slabto));
      const maxrto = Math.max(...rtoValues);

      if (maxrto !== 0) {
        setMRrows([{ slabfrom: maxrto + 1, slabto: 100000, max: maxrto }]);
        setshowsPRMR(true);
      } else {
        Swal.fire({
          icon: "error",
          text: "Please fill the all values",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
      }
    } else if (Input.model == "Multiple") {
      const rtoValues = cPBMrows.map((row) => parseFloat(row.slabto));
      const maxrto = Math.max(...rtoValues);

      if (maxrto !== 0) {
        setMRrows([{ slabfrom: maxrto + 1, slabto: 100000, max: maxrto }]);
        setshowsPRMR(true);
      } else {
        Swal.fire({
          icon: "error",
          text: "Please fill the all values",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
      }
    }
  };

  const [MRrows, setMRrows] = useState([
    {
      slabfrom: "",
      slabto: 100000,
      max: "",
    },
  ]);

  const handleInputMRChange = (index, field, value) => {
    const newRows = MRrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setMRrows(newRows);
  };

  const [Focus, SetFocus] = useState({ targett1: "", targett2: "" ,targett1_type: "", targett2_type: "" });
  // for Focus Model Incentive single model
  const [FMISrows, setFMISrows] = useState([
    { model: "", emit1: "", emit2: "", wemit1: "", wemit2: "" },
  ]);

  const handleFMISInputChange = (index, field, value) => {
    if (field === "model") {
      if (FMISrows.some((row, i) => i !== index && row.model === value)) {
        Swal.fire({
          icon: "error",
          text: "Model must be unique...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    } else if (
      field === "emit1" ||
      field === "emit2" ||
      field === "wemit1" ||
      field === "wemit2"
    ) {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = FMISrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setFMISrows(newRows);
  };

  const handleDeleteFMISRow = (index) => {
    const newRows = FMISrows.filter((row, i) => i !== index);
    setFMISrows(newRows);
  };
  const handleAddFMISRow = () => {
    setFMISrows([
      ...FMISrows,
      { model: "", emit1: "", emit2: "", wemit1: "", wemit2: "" },
    ]);
  };

  // for Focus Model Incentive multiple model
  const [FMIMrows, setFMIMrows] = useState([
    { model: "", emit1: "", emit2: "", wemit1: "", wemit2: "" },
  ]);

  const handleFMIMInputChange = (index, field, value) => {
    if (field === "model") {
      if (FMIMrows.some((row, i) => i !== index && row.model === value)) {
        Swal.fire({
          icon: "error",
          text: "Model must be unique...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    } else if (
      field === "emit1" ||
      field === "emit2" ||
      field === "wemit1" ||
      field === "wemit2"
    ) {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = FMIMrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setFMIMrows(newRows);
  };

  const handleDeleteFMIMRow = (index) => {
    const newRows = FMIMrows.filter((row, i) => i !== index);
    setFMIMrows(newRows);
  };
  const handleAddFMIMRow = () => {
    setFMIMrows([
      ...FMIMrows,
      { model: "", emit1: "", emit2: "", wemit1: "", wemit2: "" },
    ]);
  };

  // PLS Incentive Scheme unit
  const [units, setUnits] = useState([{ id: 1, value: "" }]);

  const handleInputChange = (index, event) => {
    const value = event.target.value;
    if (
      (value >= 0 || value === "") &&
      !units.some((unit, i) => unit.value === value && i !== index)
    ) {
      const updatedUnits = [...units];
      updatedUnits[index].value = value;
      setUnits(updatedUnits);
    } else {
      Swal.fire({
        icon: "error",
        text: " Duplicate value or invalid input!..",
        type: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };
  const addInputField = () => {
    setUnits([...units, { id: units.length + 1, value: "" }]);
  };
  const removeInputField = (index) => {
    const updatedUnits = [...units];
    updatedUnits.splice(index, 1);
    setUnits(updatedUnits);
  };

  const [showsPLSmodelPayout, setshowsPLSmodelPayout] = useState(false);

  // PLS Addl Sell-Out ALL

  const [PLSrows, setPLSrows] = useState([
    { salaryband: "" },
  ]);
  const handlePLSInputChange = (index, field, value) => {
    if (field === "salaryband") {
      if (PLSrows.some((row, i) => i !== index && row.salaryband === value)) {
        Swal.fire({
          icon: "error",
          text: "salaryband must be unique...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = PLSrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setPLSrows(newRows);
  };


  const handleDeletePLSRow = (index) => {
    const newRows = PLSrows.filter((row, i) => i !== index);
    setPLSrows(newRows);
  };
  const handleAddPLSRow = () => {
    setPLSrows([...PLSrows, { salaryband: "" }]);
  };

  // Growth Over Base Incentive

  const [showsGOBmodelPayout, setshowsGOBmodelPayout] = useState(false);

  const [unitPercentage, setUnitPercentage] = useState([
    { id: 1, unitValue: "", percentageValue: "" },
  ]);

  const handleUnitPercentageChange = (index, event, field) => {
    const value = event.target.value;
    const updatedUnitPercentage = [...unitPercentage];

    // Ensure the value is not negative, and prevent duplicates for unitValue
    if (value >= 0 || value === "") {
      if (
        field === "unitValue" &&
        !unitPercentage.some(
          (unit, i) => unit.unitValue === value && i !== index
        )
      ) {
        updatedUnitPercentage[index].unitValue = value;
      } else if (field === "percentageValue") {
        updatedUnitPercentage[index].percentageValue = value;
      } else {
        Swal.fire({
          icon: "error",
          text: "Duplicate unit value or invalid input!",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }

      setUnitPercentage(updatedUnitPercentage);
    } else {
      Swal.fire({
        icon: "error",
        text: "Invalid input! No negative values allowed.",
        type: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  const addUnitPercentageField = () => {
    setUnitPercentage([
      ...unitPercentage,
      { id: unitPercentage.length + 1, unitValue: "", percentageValue: "" },
    ]);
  };

  const removeUnitPercentageField = (index) => {
    const updatedUnitPercentage = [...unitPercentage];
    updatedUnitPercentage.splice(index, 1);
    setUnitPercentage(updatedUnitPercentage);
  };

  const [GOBrows, setGOBrows] = useState([{ model: "" }]);
  const handleGOBInputChange = (index, field, value) => {
    if (field === "model") {
      if (GOBrows.some((row, i) => i !== index && row.model === value)) {
        Swal.fire({
          icon: "error",
          text: "model must be unique...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = GOBrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setGOBrows(newRows);
  };

  const handleDeleteGOBRow = (index) => {
    const newRows = GOBrows.filter((row, i) => i !== index);
    setGOBrows(newRows);
  };
  const handleAddGOBRow = () => {
    setGOBrows([...GOBrows, { model: "" }]);
  };
  const addincentive = () => {
    
    if (
      Input.incentivename &&
      Input.incentiveperiod &&
      Input.incentivetype &&
      Input.basedon &&
      Input.model &&
      Input.productcategory &&
      Input.applicableto &&
      Input.incentivename !== "" &&
      Input.incentiveperiod !== "" &&
      Input.incentivetype !== "" &&
      Input.basedon !== "" &&
      Input.model !== "" &&
      Input.productcategory !== "" &&
      Input.applicableto !== ""&&
      Input.payouttype !== ""
    ) {

      if (Input.incentivetype === "MOP Flat Incentive") {
        let mfrom_array = [];
        let mto_array = [];
        let payout_Array = [];
        let payoutdetails ={}
        let flag =0;
        if (Input.model === "All") {
          MOProws.forEach((item) => {
            if (item.mfrom != "" && item.mto != "" && item.payout != "") {
              mfrom_array.push(parseInt(item.mfrom, 10));
              mto_array.push(parseInt(item.mto, 10));
              payout_Array.push(parseInt(item.payout, 10));
            }
            else {
              flag = 1;
            }
          });
          MOPMRrows.forEach((item) => {
            if (item.mfrom != "" && item.mto != "" && item.payout != "") {
              mfrom_array.push(parseInt(item.mfrom, 10));
              mto_array.push(parseInt(item.mto, 10));
              payout_Array.push(parseInt(item.payout, 10));
            }
            else {
              flag = 1;
            }
          });

          payoutdetails={
            rangedetails :MOProws,
            maximumrange : MOPMRrows
          }

          if(flag == 1)
          {
            Swal.fire({
              icon: "error",
              text: "Please Give payout values  ...",
              type: "error",
              timer: 2000,
              showConfirmButton: false,
            });
          }
          else
          {
            try {
              axios
                .post(`/mop_flat/`, {
                  incentive_name: Input.incentivename,
                  period_id: Input.incentiveperiod,
                  incentive_type: Input.incentivetype,
                  based_on: Input.basedon,
                  model_type: Input.model,
                  product_category_id: Input.productcategory,
                  applicable_to_id: Input.applicableto,
                  payouttype: Input.payouttype,
                  mop_from: mfrom_array,
                  mop_to: mto_array,
                  mop_payout: payout_Array,
                  payout_details :payoutdetails
                })
                .then((res) => {
                  if (res.data.success === 1) {
                    Swal.fire({
                      icon: "success",
                      text: "Incentive Created",
                      type: "success",
                      timer: 2000,
                      showConfirmButton: false,
                    });
                    //   setTimeout(() => {
                    //     // navigate("/scheme");
                    //     navigate(
                    //       `/termsandconditions/?id=${res.data.scheme_master_id}`
                    //     );
                    //   }, 2000);
                  } else if (res.data.success === 2) {
                    Swal.fire({
                      icon: "error",
                      text: "SchemeName already exists...",
                      type: "error",
                      timer: 2000,
                      showConfirmButton: false,
                    });
                  } else if (res.data.success === 10) {
                    Swal.fire({
                      icon: "error",
                      text: "please fill payout values...",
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
          }
        }
      } else if (Input.incentivetype === "Slab based additional Incentive") {
        let sfrom_array = [];
        let sto_array = [];
        let payout_Array = [];
        let payout_details={};
        let flag =0;
          SBAIrows.forEach((item) => {
            if (item.sfrom != "" && item.sto != "" && item.payout != "") {
              sfrom_array.push(parseInt(item.sfrom, 10));
              sto_array.push(parseInt(item.sto, 10));
              payout_Array.push(parseInt(item.payout, 10));
            }
            else
            {
              flag=1;
            }
          });

          SBAIMRrows.forEach((item) => {
            if (item.sfrom != "" && item.sto != "" && item.payout != "") {
              sfrom_array.push(parseInt(item.sfrom, 10));
              sto_array.push(parseInt(item.sto, 10));
              payout_Array.push(parseInt(item.payout, 10));
            }
            else
            {
              flag=1;
            }
          });

          payout_details ={
            rangevalues : SBAIrows,
            maximumrange : SBAIMRrows
          }

          if(flag == 1)
          {
            Swal.fire({
              icon: "error",
              text: "Please Give payout values  ...",
              type: "error",
              timer: 2000,
              showConfirmButton: false,
            });
          }
          else {
            try {
              axios
                .post(`/slab_based/`, {
                  incentive_name: Input.incentivename,
                  period_id: Input.incentiveperiod,
                  incentive_type: Input.incentivetype,
                  based_on: Input.basedon,
                  model_type: Input.model,

                  product_category_id: Input.productcategory,
                  applicable_to_id: Input.applicableto,
                  payouttype: Input.payouttype,
                  model: SBAImodel,
                  from: sfrom_array,
                  to: sto_array,
                  payout: payout_Array,
                  payout_details:payout_details,
                })
                .then((res) => {
                  if (res.data.success === 1) {
                    Swal.fire({
                      icon: "success",
                      text: "Incentive Created",
                      type: "success",
                      timer: 2000,
                      showConfirmButton: false,
                    });
                    //   setTimeout(() => {
                    //     // navigate("/scheme");
                    //     navigate(
                    //       `/termsandconditions/?id=${res.data.scheme_master_id}`
                    //     );
                    //   }, 2000);
                  } else if (res.data.success === 2) {
                    Swal.fire({
                      icon: "error",
                      text: "SchemeName already exists...",
                      type: "error",
                      timer: 2000,
                      showConfirmButton: false,
                    });
                  } else if (res.data.success === 10) {
                    Swal.fire({
                      icon: "error",
                      text: "please fill payout values...",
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
          }
        
      } else if (Input.incentivetype === "Master OEC Reward") {
        let kpi_array = [];
        let payout_Array = [];

       
          MOECrows.forEach((item) => {
            if (item.kpi != "" && item.payout != "") {
              kpi_array.push(item.kpi);
              payout_Array.push(parseInt(item.payout, 10));
            }
          });
          try {
            axios
              .post(`/master_oec_reward/`, {
                incentive_name: Input.incentivename,
                period_id: Input.incentiveperiod,
                incentive_type: Input.incentivetype,
                based_on: Input.basedon,
                model_type: Input.model,

                product_category_id: Input.productcategory,
                applicable_to_id: Input.applicableto,
                payouttype: Input.payouttype,
                model: MOECmodel.model,
                target_type:MOECmodel.target_type,
                kpy: kpi_array,
                payout: payout_Array,
              })
              .then((res) => {
                if (res.data.success === 1) {
                  Swal.fire({
                    icon: "success",
                    text: "Incentive Created",
                    type: "success",
                    timer: 2000,
                    showConfirmButton: false,
                  });
                  //   setTimeout(() => {
                  //     // navigate("/scheme");
                  //     navigate(
                  //       `/termsandconditions/?id=${res.data.scheme_master_id}`
                  //     );
                  //   }, 2000);
                } else if (res.data.success === 2) {
                  Swal.fire({
                    icon: "error",
                    text: "SchemeName already exists...",
                    type: "error",
                    timer: 2000,
                    showConfirmButton: false,
                  });
                } else if (res.data.success === 10) {
                  Swal.fire({
                    icon: "error",
                    text: "please fill payout values...",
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
        
      } else if (Input.incentivetype === "Focus Model Incentive") {
        let emit1_array = [];
        let emit2_array = [];
        let wemit1_array = [];
        let wemit2_array = [];
        let model_array = [];
        if (Input.model === "Single") {
          FMISrows.forEach((item) => {
            if (
              item.emit1 != "" &&
              item.emit2 != "" &&
              item.wemit1 != "" &&
              item.wemit2 != "" &&
              item.model != ""
            ) {
              emit1_array.push(parseInt(item.emit1, 10));
              emit2_array.push(parseInt(item.emit2, 10));
              wemit1_array.push(parseInt(item.wemit1, 10));
              wemit2_array.push(parseInt(item.wemit2, 10));
              model_array.push(parseInt(item.model, 10));
            }
          });
          try {
            axios
              .post(`/focus/`, {
                incentive_name: Input.incentivename,
                period_id: Input.incentiveperiod,
                incentive_type: Input.incentivetype,
                based_on: Input.basedon,
                model_type: Input.model,
                product_category_id: Input.productcategory,
                applicable_to_id: Input.applicableto,
                payouttype: Input.payouttype,
                t1_target: Focus.targett1,
                t2_target: Focus.targett2,
                t1_target_type: Focus.targett1_type,
                t2_target_type: Focus.targett2_type,
                model: model_array,
                we_t1: emit1_array,
                we_t2: emit2_array,
                wo_t1: wemit1_array,
                wo_t2: wemit2_array,
              })
              .then((res) => {
                if (res.data.success === 1) {
                  Swal.fire({
                    icon: "success",
                    text: "Incentive Created",
                    type: "success",
                    timer: 2000,
                    showConfirmButton: false,
                  });
                  //   setTimeout(() => {
                  //     // navigate("/scheme");
                  //     navigate(
                  //       `/termsandconditions/?id=${res.data.scheme_master_id}`
                  //     );
                  //   }, 2000);
                } else if (res.data.success === 2) {
                  Swal.fire({
                    icon: "error",
                    text: "SchemeName already exists...",
                    type: "error",
                    timer: 2000,
                    showConfirmButton: false,
                  });
                } else if (res.data.success === 10) {
                  Swal.fire({
                    icon: "error",
                    text: "please fill payout values...",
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
        } else if (Input.model === "Multiple") {
          FMIMrows.forEach((item) => {
            if (
              item.emit1 != "" &&
              item.emit2 != "" &&
              item.wemit1 != "" &&
              item.wemit2 != "" &&
              item.model != ""
            ) {
              emit1_array.push(parseInt(item.emit1, 10));
              emit2_array.push(parseInt(item.emit2, 10));
              wemit1_array.push(parseInt(item.wemit1, 10));
              wemit2_array.push(parseInt(item.wemit2, 10));
              model_array.push(parseInt(item.model, 10));
            }
          });
          try {
            axios
              .post(`/focus/`, {
                incentive_name: Input.incentivename,
                period_id: Input.incentiveperiod,
                incentive_type: Input.incentivetype,
                based_on: Input.basedon,
                model_type: Input.model,

                product_category_id: Input.productcategory,
                applicable_to_id: Input.applicableto,
                t1_target: Focus.targett1,
                t2_target: Focus.targett2,
                model: model_array,
                we_t1: emit1_array,
                we_t2: emit2_array,
                wo_t1: wemit1_array,
                wo_t2: wemit2_array,
              })
              .then((res) => {
                if (res.data.success === 1) {
                  Swal.fire({
                    icon: "success",
                    text: "Scheme Created",
                    type: "success",
                    timer: 2000,
                    showConfirmButton: false,
                  });
                  //   setTimeout(() => {
                  //     // navigate("/scheme");
                  //     navigate(
                  //       `/termsandconditions/?id=${res.data.scheme_master_id}`
                  //     );
                  //   }, 2000);
                } else if (res.data.success === 2) {
                  Swal.fire({
                    icon: "error",
                    text: "SchemeName already exists...",
                    type: "error",
                    timer: 2000,
                    showConfirmButton: false,
                  });
                } else if (res.data.success === 10) {
                  Swal.fire({
                    icon: "error",
                    text: "please fill payout values...",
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
        }
      }
      else if (Input.incentivetype === "Senior OSM Incentive") {
     
         let  SOSfrom =[];
         let  SOSto =[];
         let SOSpayout =[];
         let  POSfrom =[];
         let  POSto =[];
         let POSpayout =[];
        let payout_details ={}
        let flag=0;
        if (Input.model === "All") {

          SOSMrows.forEach((item) => {
            if (item.from != "" && item.payout != "" && item.to != "") {
              SOSfrom.push(parseInt(item.from, 10));
              SOSto.push(parseInt(item.to, 10));
              SOSpayout.push(parseInt(item.payout, 10));
            }
            else
            {
              flag=1;
            }
          });

          
          SOSMRrows.forEach((item) => {
            if (item.from != "" && item.payout != "" && item.to != "") {
              SOSfrom.push(parseInt(item.from, 10));
              SOSto.push(parseInt(item.to, 10));
              SOSpayout.push(parseInt(item.payout, 10));
            }
            else
            {
              flag=1;
            }
          });

          POSMrows.forEach((item) => {
            if (item.from != "" && item.payout != "" && item.to != "") {
              POSfrom.push(parseInt(item.from, 10));
              POSto.push(parseInt(item.to, 10));
              POSpayout.push(parseInt(item.payout, 10));
            }
            else
            {
              flag=1;
            }
          });

          POSMRrows.forEach((item) => {
            if (item.from != "" && item.payout != "" && item.to != "") {
              POSfrom.push(parseInt(item.from, 10));
              POSto.push(parseInt(item.to, 10));
              POSpayout.push(parseInt(item.payout, 10));
            }
            else
            {
              flag=1;
            }
          });

          payout_details={
            salary_OEC_rangevalues :SOSMrows,
            salary_OEC_maximumvalues :SOSMRrows,
            Prod_OEC_rangevalues :POSMrows,
            Prod_OEC_maximumvalues :POSMRrows,
          }


          if (SOSfrom.length !== 0 && SOSto.length !== 0 && SOSpayout.length !== 0 && POSfrom.length !== 0 && POSto.length !== 0 && POSpayout.length !== 0 && flag ==0) {
            try {
              axios
                .post(`/senior_osm/`, {
                  incentive_name: Input.incentivename,
                  period_id: Input.incentiveperiod,
                  incentive_type: Input.incentivetype,
                  based_on: Input.basedon,
                  model_type: Input.model,
                  product_category_id: Input.productcategory,
                  applicable_to_id: Input.applicableto,
                  payouttype: Input.payouttype,
                  salary_ach_from:SOSfrom,
                  salary_ach_to:SOSto,
                  salary_ach_payout:SOSpayout,
                  low_prod_from:POSfrom,
                  low_prod_to:POSto,
                  low_prod_payout:POSpayout,
                  payout_details:payout_details
                })
                .then((res) => {
                  if (res.data.success === 1) {
                    Swal.fire({
                      icon: "success",
                      text: "Incentive Created",
                      type: "success",
                      timer: 2000,
                      showConfirmButton: false,
                    });
                    //   setTimeout(() => {
                    //     // navigate("/scheme");
                    //     navigate(
                    //       `/termsandconditions/?id=${res.data.scheme_master_id}`
                    //     );
                    //   }, 2000);
                  } else if (res.data.success === 2) {
                    Swal.fire({
                      icon: "error",
                      text: "SchemeName already exists...",
                      type: "error",
                      timer: 2000,
                      showConfirmButton: false,
                    });
                  } else if (res.data.success === 10) {
                    Swal.fire({
                      icon: "error",
                      text: "please fill payout values...",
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
          }
          else {
            Swal.fire({
              icon: "error",
              text: "Please Give Payout values  ...",
              type: "error",
              timer: 2000,
              showConfirmButton: false,
            });

          }

        }
        
      }
      else if (Input.incentivetype === "PLS Incentive Scheme") {
     
       if (Input.model === "All") {

          let SalarybandArray =[];
          let result = {};

          PLSrows.forEach((item) => {

              SalarybandArray.push(parseInt(item.salaryband, 10));
              
                for (let key in item) {
                    if (item.hasOwnProperty(key)) {

                        if (key === "salaryband" ) {
                            continue;
                        }

                        if (!result[key]) {
                            result[key] = [];
                        }

                        result[key].push(parseInt(item[key], 10));
                    }
                }
            });



         if (SalarybandArray.length !== 0) {
           try {
             axios
               .post(`/pls/`, {
                 incentive_name: Input.incentivename,
                 period_id: Input.incentiveperiod,
                 incentive_type: Input.incentivetype,
                 based_on: Input.basedon,
                 model_type: Input.model,
                 product_category_id: Input.productcategory,
                 applicable_to_id: Input.applicableto,
                 payouttype: Input.payouttype,
                 salary_band:SalarybandArray,
                 sellout_unit_per_slab: result
               })
               .then((res) => {
                 if (res.data.success === 1) {
                   Swal.fire({
                     icon: "success",
                     text: "Incentive Created",
                     type: "success",
                     timer: 2000,
                     showConfirmButton: false,
                   });
                   //   setTimeout(() => {
                   //     // navigate("/scheme");
                   //     navigate(
                   //       `/termsandconditions/?id=${res.data.scheme_master_id}`
                   //     );
                   //   }, 2000);
                 } else if (res.data.success === 2) {
                   Swal.fire({
                     icon: "error",
                     text: "SchemeName already exists...",
                     type: "error",
                     timer: 2000,
                     showConfirmButton: false,
                   });
                 } else if (res.data.success === 10) {
                   Swal.fire({
                     icon: "error",
                     text: "please fill payout values...",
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
         }
         else {
           Swal.fire({
             icon: "error",
             text: "Please Give Payout values  ...",
             type: "error",
             timer: 2000,
             showConfirmButton: false,
           });

         }

       }
       
      }
      else if (Input.incentivetype === "Pre-Book Offer") {

        let modelArray = [];
        let slabfromArray = [];
        let slabtoArray = [];
        let targetArray = [];
        let result = {};
        let payout_details = {};
        let flag = 0;

        if (Input.model === "Single") {

          selectedModels.forEach((item) => {
            modelArray.push(parseInt(item.model_id, 10));
          });

          PBSrows.forEach((item) => {
            slabfromArray.push(parseInt(item.slabfrom, 10));
            slabtoArray.push(parseInt(item.slabto, 10));
            targetArray.push(parseInt(item.target, 10));

            for (let key in item) {
              if (item.hasOwnProperty(key)) {
                if (key === "slabfrom" || key === "slabto" || key === "target") {
                  continue;
                }
                if (!result[key]) {
                  result[key] = [];
                }
                result[key].push(parseInt(item[key], 10));
              }
            }
          });

        } else if (Input.model === "Multiple") {

          selectedModels.forEach((item) => {
            modelArray.push(parseInt(item.model_group_id, 10));
          });

          cPBMrows.forEach((item) => {
            slabfromArray.push(parseInt(item.slabfrom, 10));
            slabtoArray.push(parseInt(item.slabto, 10));
            targetArray.push(parseInt(item.target, 10));

            for (let key in item) {
              if (item.hasOwnProperty(key)) {
                if (key === "slabfrom" || key === "slabto" || key === "target") {
                  continue;
                }
                if (!result[key]) {
                  result[key] = [];
                }
                result[key].push(parseInt(item[key], 10));
              }
            }
          });

        }


        MRrows.forEach((item) => {
          slabfromArray.push(parseInt(item.slabfrom, 10));
          slabtoArray.push(parseInt(item.slabto, 10));
          targetArray.push(parseInt(item.target, 10));

          let noEmptyValues = true;
          for (let key in item) {
            if (item.hasOwnProperty(key)) {
              if (key === "slabfrom" || key === "slabto" || key === "max" || key === "target") {
                continue;
              }
              if (
                item[key] === "" ||
                item[key] === null ||
                item[key] === undefined
              ) {
                noEmptyValues = false;
                break;
              }

              if (!result[key]) {
                result[key] = [];
              }

              result[key].push(parseInt(item[key], 10));
            }
          }

          if (!noEmptyValues) {
            Swal.fire({
              icon: "error",
              text: "Please fill maximum payout details..",
              type: "error",
              timer: 2000,
              showConfirmButton: false,
            });

            flag = 1;
          }
        });

        if (Input.model === "Single") {
          payout_details = {
            rangevalues: PBSrows,
            maximumvalues: MRrows,
          };
        } else if (Input.model === "Multiple") {
          payout_details= {
            rangevalues: cPBMrows,
            maximumvalues: MRrows,
          };
        }

        if (selectedCategory === "Only Target" && targetArray.length === 0) {
          Swal.fire({
            icon: "error",
            text: "Please fill payout the fields...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }

        if (selectedCategory === "Slab & Target" && (slabfromArray.length === 0 || slabtoArray.length === 0)) {
          Swal.fire({
            icon: "error",
            text: "Please fill payout the fields...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }

        if (flag == 0) {

          try {
            axios.post(`/incentive_prebook_offer/`, {
              incentive_name: Input.incentivename,
              period_id: Input.incentiveperiod,
              incentive_type: Input.incentivetype,
              based_on: Input.basedon,
              model_type: Input.model,
              product_category_id: Input.productcategory,
              applicable_to_id: Input.applicableto,
              payouttype: Input.payouttype,
              slab_flag: selectedCategory,
              slab_from: slabfromArray,
              slab_to: slabtoArray,
              models: modelArray,
              target_ach_percent: targetArray,
              payout: result,
              payout_details:payout_details,
            }).then((res) => {
              if (res.data.success === 1) {
                Swal.fire({
                  icon: "success",
                  text: "Incentive Created",
                  type: "success",
                  timer: 2000,
                  showConfirmButton: false,
                });

              } else if (res.data.success === 2) {
                Swal.fire({
                  icon: "error",
                  text: "SchemeName already exists...",
                  type: "error",
                  timer: 2000,
                  showConfirmButton: false,
                });
              } else if (res.data.success === 10) {
                Swal.fire({
                  icon: "error",
                  text: "please fill payout values...",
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
            });
          } catch (error) {
            console.error("Error creating incentive:", error);
            Swal.fire({
              icon: "error",
              text: "An error occurred while creating the incentive.",
              type: "error",
              timer: 2000,
              showConfirmButton: false,
            });
          }
        }
        else
        {
          Swal.fire({
            icon: "error",
            text: "Please Give payout values  ...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });

        }
      }
      else if (Input.incentivetype === "General Incentive Scheme") {

        if (selectedOptions.length !== 0) {
         
          let GSItfrom = [];
          let GSItto = [];
          let GSIpayout = [];
          let GSOtfrom = [];
          let GSOtto = [];
          let GSOpayout = [];
          let GFSItfrom = [];
          let GFSIttto = [];
          let GFSItpayout = [];
          let GFSOtfrom = [];
          let GFSOttto = [];
          let GFSOtpayout = [];
          let GOECfrom = [];
          let GOECtto = [];
          let GOECpayout = [];
          let payout_details ={};
          let flag=0;
          if (selectedOptions.includes("Sell-In")) {
            GSIrows.forEach((item) => {
              if (item.tfrom != "" && item.tto != "" && item.payout != "") {
                GSItfrom.push(parseInt(item.tfrom, 10));
                GSItto.push(parseInt(item.tto, 10));
                GSIpayout.push(parseInt(item.payout, 10));
              }
              else
              {
                flag =1;
              }
            })
            GSIMRrows.forEach((item) => {
              if (item.tfrom != "" && item.tto != "" && item.payout != "") {
                GSItfrom.push(parseInt(item.tfrom, 10));
                GSItto.push(parseInt(item.tto, 10));
                GSIpayout.push(parseInt(item.payout, 10));
              }
              else
              {
                flag =1;
              }
            })
          }
          else {
            GSItfrom = [];
            GSItto = [];
            GSIpayout = [];
          }
          if (selectedOptions.includes("Sell-Out")) {
            GSOrows.forEach((item) => {
              if (item.tfrom != "" && item.tto != "" && item.payout != "") {
                GSOtfrom.push(parseInt(item.tfrom, 10));
                GSOtto.push(parseInt(item.tto, 10));
                GSOpayout.push(parseInt(item.payout, 10));
              }
              else
              {
                flag =1;
              }
            })
            GSOMRrows.forEach((item) => {
              if (item.tfrom != "" && item.tto != "" && item.payout != "") {
                GSOtfrom.push(parseInt(item.tfrom, 10));
                GSOtto.push(parseInt(item.tto, 10));
                GSOpayout.push(parseInt(item.payout, 10));
              }
              else
              {
                flag =1;
              }
            })
          }
          else {
            GSOtfrom = [];
            GSOtto = [];
            GSOpayout = [];
          }
     
          if (selectedOptions.includes("Focus Model - Sell-In")) {
            GFSIrows.forEach((item) => {
              if (item.tfrom != "" && item.tto != "" && item.payout != "") {
                GFSItfrom.push(parseInt(item.tfrom, 10));
                GFSIttto.push(parseInt(item.tto, 10));
                GFSItpayout.push(parseInt(item.payout, 10));
              }
              else
              {
                flag =1;
              }
            })

            GFSIMRrows.forEach((item) => {
              if (item.tfrom != "" && item.tto != "" && item.payout != "") {
                GFSItfrom.push(parseInt(item.tfrom, 10));
                GFSIttto.push(parseInt(item.tto, 10));
                GFSItpayout.push(parseInt(item.payout, 10));
              }
              else
              {
                flag =1;
              }
            })
          } else {
            GFSItfrom = [];
            GFSIttto = [];
            GFSItpayout = [];
            setFGSImodel("");
          }
          

        if ( selectedOptions.includes("Focus Model - Sell-Out")) {
          GFSOrows.forEach((item) => {
            if (item.tfrom != "" && item.tto != "" && item.payout != "") {
              GFSOtfrom.push(parseInt(item.tfrom, 10));
              GFSOttto.push(parseInt(item.tto, 10));
              GFSOtpayout.push(parseInt(item.payout, 10));
            }
            else
            {
              flag =1;
            }
            
          })
          GFSOMRrows.forEach((item) => {
            if (item.tfrom != "" && item.tto != "" && item.payout != "") {
              GFSOtfrom.push(parseInt(item.tfrom, 10));
              GFSOttto.push(parseInt(item.tto, 10));
              GFSOtpayout.push(parseInt(item.payout, 10));
            }
            else
            {
              flag =1;
            }
            
          })
        }
        else {
          GFSOtfrom = [];
          GFSOttto = [];
          GFSOtpayout = [];
          setFGSOmodel("");
        }

         
        if (selectedOptions.includes("Productivity")) {
          GOECrows.forEach((item) => {
            if (item.pfrom != "" && item.pto != "" && item.payout != "") {
              GOECfrom.push(parseInt(item.pfrom, 10));
              GOECtto.push(parseInt(item.pto, 10));
              GOECpayout.push(parseInt(item.payout, 10));
            }
            else
            {
              flag=1;
            }
          })
          GOECMRrows.forEach((item) => {
            if (item.pfrom != "" && item.pto != "" && item.payout != "") {
              GOECfrom.push(parseInt(item.pfrom, 10));
              GOECtto.push(parseInt(item.pto, 10));
              GOECpayout.push(parseInt(item.payout, 10));
            }
            else
            {
              flag=1;
            }
          })
        } else {
          GOECfrom = [];
          GOECtto = [];
          GOECpayout = [];
        }
    
        payout_details ={
          Sell_In_RangeValues :GSIrows,
          Sell_In_MaxValues :GSIMRrows,
          Sell_Out_RangeValues :GSOrows,
          Sell_Out_MaxValues :GSOMRrows,
          FSell_In_RangeValues :GFSIrows,
          FSell_In_MaxValues :GFSIMRrows,
          FSell_Out_RangeValues :GFSOrows,
          FSell_Out_MaxValues :GFSOMRrows,
          OEC_RangeValues :GOECrows,
          OEC_MaxValues :GOECMRrows,
        }
          if(flag == 0)
          {
          try {
            axios.post(`/general/`, {
              incentive_name: Input.incentivename,
              period_id: Input.incentiveperiod,
              incentive_type: Input.incentivetype,
              based_on: Input.basedon,
              model_type: Input.model,
              product_category_id: Input.productcategory,
              applicable_to_id: Input.applicableto,
              payouttype: Input.payouttype,
              checked_val:selectedOptions,
              sellin_target_from : GSItfrom,
              sellin_target_to : GSItto,
              sellin_payout: GSIpayout,
              sellout_target_from: GSOtfrom,
              sellout_target_to: GSOtto,
              sellout_payout:  GSOpayout,
              fsellin_model:FGSImodel,
              fsellin_target_from: GFSItfrom,
              fsellin_target_to:  GFSIttto,
              fsellin_payout:GFSItpayout,
              fsellout_model:FGSOmodel,
              fsellout_target_from:GFSOtfrom,
              fsellout_target_to: GFSOttto,
              fsellout_payout:GFSOtpayout,
              oec_prod_from:GOECfrom,
              oec_prod_to:GOECtto,
              oec_payout:GOECpayout,
              payout_details :payout_details
            }).then((res) => {
              if (res.data.success === 1) {
                Swal.fire({
                  icon: "success",
                  text: "Incentive Created",
                  type: "success",
                  timer: 2000,
                  showConfirmButton: false,
                });

              } else if (res.data.success === 2) {
                Swal.fire({
                  icon: "error",
                  text: "SchemeName already exists...",
                  type: "error",
                  timer: 2000,
                  showConfirmButton: false,
                });
              } else if (res.data.success === 10) {
                Swal.fire({
                  icon: "error",
                  text: "please fill payout values...",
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
            });
          } catch (error) {
            console.error("Error creating incentive:", error);
            Swal.fire({
              icon: "error",
              text: "An error occurred while creating the incentive.",
              type: "error",
              timer: 2000,
              showConfirmButton: false,
            });
          }
          }
          else
          {
            Swal.fire({
              icon: "error",
              text: "Please Give payout values  ...",
              type: "error",
              timer: 2000,
              showConfirmButton: false,
            });
          }
        }

        else {
          Swal.fire({
            icon: "error",
            text: "Please Choose General Incentive Scheme...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
        }
      }
      else if (Input.incentivetype === "Growth Over Base Incentive") {
     
        const unitPercentageJson = {};
        let modelArray =[];
        let result = {};

        unitPercentage.forEach(item => {
          unitPercentageJson[item.unitValue] = parseInt(item.percentageValue, 10);
        });

        GOBrows.forEach((item) => {
          modelArray.push(parseInt(item.model, 10));

          for (let key in item) {
            if (item.hasOwnProperty(key)) {
              if (key === "model") {
                continue;
              }
              if (!result[key]) {
                result[key] = [];
              }
              result[key].push(parseInt(item[key], 10));
            }
          }
        });

        try {
          axios.post(`/growth_based/`, {
            incentive_name: Input.incentivename,
            period_id: Input.incentiveperiod,
            incentive_type: Input.incentivetype,
            based_on: Input.basedon,
            model_type: Input.model,
            product_category_id: Input.productcategory,
            applicable_to_id: Input.applicableto,
            payouttype: Input.payouttype,
            unit_point:unitPercentageJson,
            model :modelArray  ,
            payout :result ,
          }).then((res) => {
            if (res.data.success === 1) {
              Swal.fire({
                icon: "success",
                text: "Incentive Created",
                type: "success",
                timer: 2000,
                showConfirmButton: false,
              });

            } else if (res.data.success === 2) {
              Swal.fire({
                icon: "error",
                text: "SchemeName already exists...",
                type: "error",
                timer: 2000,
                showConfirmButton: false,
              });
            } else if (res.data.success === 10) {
              Swal.fire({
                icon: "error",
                text: "please fill payout values...",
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
          });
        } catch (error) {
          console.error("Error creating incentive:", error);
          Swal.fire({
            icon: "error",
            text: "An error occurred while creating the incentive.",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
        }
       

      }


    }
    else
    {
      Swal.fire({
        icon: "error",
        text: "Please fill all the values...",
        type: "error",
        timer: 2000,
        showConfirmButton: false,
      });

    }
  };

  return (
    <div className="p-4 ">
      <div className="p-4 rounded-lg dark:border-gray-700 overflow-x-auto b  mt-14">
        <div className="p-4 rounded-lg shadow bg-white">
          <div className="space-y-6">
            <h3 className="text-xl font-medium text-gray-900 dark:text-white">
              Add Incentive
            </h3>
            <form method="post">
              <div className="flex gap-4">
                <div className="w-1/2">
                  <div className="mb-2 block  ">
                    <Label htmlFor="password" value="Incentive  Name" />
                  </div>
                  <TextInput
                    name="incentivename"
                    type="text"
                    required
                    autoComplete="off"
                    onChange={(e) => onChangeValue(e)}
                  />
                </div>
                <div className="w-1/2">
                  <div className="mb-2 block  ">
                    <Label htmlFor="password" value="Incentive Period" />
                  </div>
                  <Select
                    id="type"
                    name="incentiveperiod"
                    required
                    onChange={(e) => onChangeValue(e)}
                  >
                    <option value="">Select an option</option>
                    {Array.isArray(SchemePeriod) &&
                      SchemePeriod.map((SP, index) => (
                        <option key={SP.id} value={SP.id}>
                          {SP.scheme_period_name} ({SP.from_date}-{SP.to_date})
                        </option>
                      ))}
                  </Select>
                </div>
              </div>
              <br />
              <div className="flex gap-4">
                <div className="w-1/2">
                  <div className="mb-2 block ">
                    <Label htmlFor="password" value="Incentive Type" />
                  </div>
                  <Select
                    id="incentivetype"
                    name="incentivetype"
                    required
                    onChange={(e) => onChangeValue(e)}
                  >
                    <option>Select an option</option>
                    <option value="General Incentive Scheme">
                      General Incentive Scheme
                    </option>
                    <option value="PLS Incentive Scheme">
                      PLS Incentive Scheme
                    </option>
                    <option value="Focus Model Incentive">
                      Focus Model Incentive
                    </option>
                    <option value="MOP Flat Incentive">
                      MOP Flat Incentive
                    </option>
                    <option value="Senior OSM Incentive">
                      Senior OSM Incentive
                    </option>
                    <option value="Slab based additional Incentive">
                      Slab based additional Incentive
                    </option>
                    <option value="Master OEC Reward">Master OEC Reward</option>
                    <option value="Growth Over Base Incentive">
                      Growth Over Base Incentive
                    </option>
                    <option value="Pre-Book Offer">Pre-Book Offer</option>
                    {/* {Array.isArray(schemetype) &&
                                            schemetype.map((item, index) => (
                                                <option key={item.id} value={item.scheme_type_name}>
                                                    {item.scheme_type_name}
                                                </option>
                                            ))} */}
                  </Select>
                </div>

                <div className="w-1/2">
                  <div className="mb-2 block ">
                    <Label htmlFor="password" value="Based On" />
                  </div>
                  <Select
                    id="basedon"
                    name="basedon"
                    required
                    onChange={(e) => onChangeValue(e)}
                  >
                    <option value="">Select an option</option>
                    <option>Sell In</option>
                    <option>Sell Out</option>
                    {/* <option>Both</option> */}
                  </Select>
                </div>
              </div>
              <br />

              <div className="flex gap-4">
                <div className="w-1/2">
                  <div className="mb-2 block ">
                    <Label htmlFor="password" value="Model" />
                  </div>
                  <Select
                    id="model"
                    name="model"
                    required
                    onChange={(e) => onChangeValue(e)}
                  >
                    <option>Select an option</option>
                    <option>Single</option>
                    <option>Multiple</option>
                    <option>All</option>
                  </Select>
                </div>

                <div className="w-1/2">
                  <div className="mb-2 block  ">
                    <Label htmlFor="password" value="Product Category" />
                  </div>
                  <Select
                    id="productcategory"
                    name="productcategory"
                    required
                    onChange={(e) => onChangeValue(e)}
                  >
                    <option value="">Select an option</option>

                    {/* <option>Mobile</option>
                                        <option>IOT</option> */}
                    {Array.isArray(productcategory) &&
                      productcategory.map((item, index) => (
                        <option key={item.id} value={item.id}>
                          {item.product_category_name}
                        </option>
                      ))}
                  </Select>
                </div>
              </div>
              <br />
              <div className="flex gap-4">
                <div className="w-1/2">
                  <div className="mb-2 block  ">
                    <Label htmlFor="password" value="Applicable To" />
                  </div>
                  <Select
                    id="applicableto"
                    name="applicableto"
                    required
                    onChange={(e) => onChangeValue(e)}
                  >
                    <option>Select an option</option>
                    {/* <option>ZM</option>
                    <option>BDM</option>
                    <option>OSM</option>
                    <option>OEC</option> */}
                    {Array.isArray(applicableto) &&
                      applicableto.map((item, index) => (
                        <option key={item.id} value={item.id}>
                          {item.incentive_applicable_to}
                        </option>
                      ))}
                  </Select>
                </div>
                <div className="w-1/2">
                  <div className="mb-2 block">
                    <Label htmlFor="countries" value="Payout Type" />
                  </div>
                  <Select
                    id="payouttype"
                    name="payouttype"
                    required
                    onChange={(e) => onChangeValue(e)}
                  >
                    <option>Select an option</option>
                    <option>Percentage</option>
                    <option>Amount</option>
                  </Select>
                </div>
              </div>

              <br />
              <br />
              <hr className="border-green-500" />
              <br />
              {Input.incentivetype === "General Incentive Scheme" ? (
                <>
                  <div className="flex gap-4 items-center justify-center mb-4">
                    <div className="w-1/2">
                      <div className="mb-2 block">
                        <Label
                          htmlFor="checkboxGroup"
                          value="Choose General Incentive Scheme"
                        />
                      </div>
                      <div className="flex flex-col gap-4">
                        {[
                          "Sell-In",
                          "Sell-Out",
                          "Focus Model - Sell-In",
                          "Focus Model - Sell-Out",
                          "Productivity",
                        ].map((label) => (
                          <div className="flex items-center gap-2" key={label}>
                            <Checkbox
                              id={label}
                              onChange={handleCheckboxChange}
                              checked={selectedOptions.includes(label)}
                              disabled={noneSelected}
                            />
                            <Label htmlFor={label}>{label}</Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <br />
                  {selectedOptions.includes("Sell-In") && (
                    <>
                      <h4 className="text-l font-bold text-gray-900 dark:text-white">
                        Sell-In
                      </h4>
                      <br />
                      <div className="overflow-x-auto">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Target From</Table.HeadCell>
                            <Table.HeadCell>Target To</Table.HeadCell>
                            <Table.HeadCell>Payout</Table.HeadCell>
                            <Table.HeadCell>Delete</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {GSIrows.map((row, index) => (
                              <Table.Row
                                key={index}
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                              >
                                <Table.Cell>
                                  <TextInput
                                    name="tfrom"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.tfrom}
                                    onChange={(e) =>
                                      handleGSIInputChange(
                                        index,
                                        "tfrom",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() =>
                                      handleGSIInputBlur(index, "tfrom")
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="tto"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.tto}
                                    onChange={(e) =>
                                      handleGSIInputChange(
                                        index,
                                        "tto",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() =>
                                      handleGSIInputBlur(index, "tto")
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.payout}
                                    onChange={(e) =>
                                      handleGSIInputChange(
                                        index,
                                        "payout",
                                        e.target.value
                                      )
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <IoMdClose
                                    size={24}
                                    style={{ color: "red", cursor: "pointer" }}
                                    onClick={() => handleDeleteGSIRow(index)}
                                  />
                                </Table.Cell>
                              </Table.Row>
                            ))}
                          </Table.Body>
                        </Table>
                        <br />
                      </div>
                      <br />
                      <div className="flex justify-center gap-4">
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={handleAddGSIRow}
                        >
                          {"Add "}
                        </Button>
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={setGSImaximumrangepayout}
                        >
                          {"Get Maximum Range Payout"}
                        </Button>
                      </div>
                      <br />
                      {GSIMRFlag && 
                         <div className="overflow-x-auto max-w-md mx-auto">
                         <Table hoverable>
                           <Table.Head>
                             <Table.HeadCell>Maximum Range</Table.HeadCell>
                             <Table.HeadCell>Payout</Table.HeadCell>
                           </Table.Head>
                           <Table.Body className="divide-y">
                             {GSIMRrows.map((row, index) => (
                               <Table.Row
                                 key={index}
                                 className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                               >
                                
                                 <Table.Cell>
                                  {row.max} Above       
                                 </Table.Cell>
                                 <Table.Cell>
                                   <TextInput
                                     name="payout"
                                     type="number"
                                     min="1"
                                     required
                                     autoComplete="off"
                                     value={row.payout}
                                     onChange={(e) =>
                                      handleGSIMRInputChange(
                                         index,
                                         "payout",
                                         e.target.value
                                       )
                                     }
                                   />
                                 </Table.Cell>
                                 
                               </Table.Row>
                             ))}
                           </Table.Body>
                         </Table>
                         <br />
                       </div>
                      }

                      <br />
                    </>
                  )}
                  <br />
                  {selectedOptions.includes("Sell-Out") && (
                    <>
                      <h4 className="text-l font-bold text-gray-900 dark:text-white">
                        Sell-Out
                      </h4>
                      <br />
                      <div className="overflow-x-auto">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Target From</Table.HeadCell>
                            <Table.HeadCell>Target To</Table.HeadCell>
                            <Table.HeadCell>Payout</Table.HeadCell>
                            <Table.HeadCell>Delete</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {GSOrows.map((row, index) => (
                              <Table.Row
                                key={index}
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                              >
                                <Table.Cell>
                                  <TextInput
                                    name="tfrom"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.tfrom}
                                    onChange={(e) =>
                                      handleGSOInputChange(
                                        index,
                                        "tfrom",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() =>
                                      handleGSOInputBlur(index, "tfrom")
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="tto"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.tto}
                                    onChange={(e) =>
                                      handleGSOInputChange(
                                        index,
                                        "tto",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() =>
                                      handleGSOInputBlur(index, "tto")
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.payout}
                                    onChange={(e) =>
                                      handleGSOInputChange(
                                        index,
                                        "payout",
                                        e.target.value
                                      )
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <IoMdClose
                                    size={24}
                                    style={{ color: "red", cursor: "pointer" }}
                                    onClick={() => handleDeleteGSORow(index)}
                                  />
                                </Table.Cell>
                              </Table.Row>
                            ))}
                          </Table.Body>
                        </Table>
                        <br />
                      </div>
                      <br />
                      <div className="flex justify-center gap-4">
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={handleAddGSORow}
                        >
                          {"Add "}
                        </Button>
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={setGSOmaximumrangepayout}
                        >
                          {"Get Maximum Range Payout"}
                        </Button>
                      </div>

                      <br />
                      {GSOMRFlag &&
                         <div className="overflow-x-auto max-w-md mx-auto">
                         <Table hoverable>
                           <Table.Head>
                             <Table.HeadCell>Maximum Range</Table.HeadCell>
                             <Table.HeadCell>Payout</Table.HeadCell>
                           </Table.Head>
                           <Table.Body className="divide-y">
                             {GSOMRrows.map((row, index) => (
                               <Table.Row
                                 key={index}
                                 className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                               >
                                 <Table.Cell>
                                   {row.max} Above    
                                 </Table.Cell>
                                 <Table.Cell>
                                   <TextInput
                                     name="payout"
                                     type="number"
                                     min="1"
                                     required
                                     autoComplete="off"
                                     value={row.payout}
                                     onChange={(e) =>
                                      handleGSOMRInputChange(
                                         index,
                                         "payout",
                                         e.target.value
                                       )
                                     }
                                   />
                                 </Table.Cell>
                               </Table.Row>
                             ))}
                           </Table.Body>
                         </Table>
                         <br />
                       </div>
                      }
                    </>
                  )}
                  <br />
                  {selectedOptions.includes("Focus Model - Sell-In") && (
                    <>
                      <h4 className="text-l font-bold text-gray-900 dark:text-white">
                        Focus Model - Sell-In
                      </h4>
                      <br />
                      {selectedOptions.includes("Focus Model - Sell-In") &&
                      Input.model === "Single" ? (
                        <>
                          <div className="flex justify-center gap-4">
                            <div className="w-1/2">
                              <div className="mb-2 block ">
                                <Label htmlFor="password" value="Model" />
                              </div>
                              <Select
                                id="model"
                                name="model"
                                required
                                onChange={(e) => setFGSImodel(e.target.value)}
                                className="w-full"
                              >
                                <option>Select an option</option>
                                {Model &&
                                  Model.filter(
                                    (item) =>
                                      item.category_name ===
                                      Input.productcategory
                                  ).map((Model, index) => (
                                    <option
                                      key={Model.model_id}
                                      value={Model.model_id}
                                    >
                                      {Model.model_name}
                                    </option>
                                  ))}
                              </Select>
                            </div>
                          </div>
                          <br />
                        </>
                      ) : null}
                      {selectedOptions.includes("Focus Model - Sell-In") &&
                      Input.model === "Multiple" ? (
                        <>
                          <div className="flex justify-center gap-4">
                            <div className="w-1/2">
                              <div className="mb-2 block ">
                                <Label htmlFor="password" value="Model Group" />
                              </div>
                              <Select
                                id="model"
                                name="model"
                                required
                                onChange={(e) => setFGSImodel(e.target.value)}
                                className="w-full"
                              >
                                <option>Select an option</option>
                                {ModelGroup &&
                                  ModelGroup.filter(
                                    (item) =>
                                      item.category_name ===
                                      Input.productcategory
                                  ).map((Model, index) => (
                                    <option
                                      key={Model.model_group_id}
                                      value={Model.model_group_id}
                                    >
                                      {Model.model_group_name}
                                    </option>
                                  ))}
                              </Select>
                            </div>
                          </div>
                          <br />
                        </>
                      ) : null}
                      <div className="overflow-x-auto">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Target From</Table.HeadCell>
                            <Table.HeadCell>Target To</Table.HeadCell>
                            <Table.HeadCell>Payout</Table.HeadCell>
                            <Table.HeadCell>Delete</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {GFSIrows.map((row, index) => (
                              <Table.Row
                                key={index}
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                              >
                                <Table.Cell>
                                  <TextInput
                                    name="tfrom"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.tfrom}
                                    onChange={(e) =>
                                      handleGFSIInputChange(
                                        index,
                                        "tfrom",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() =>
                                      handleGFSIInputBlur(index, "tfrom")
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="tto"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.tto}
                                    onChange={(e) =>
                                      handleGFSIInputChange(
                                        index,
                                        "tto",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() =>
                                      handleGFSIInputBlur(index, "tto")
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.payout}
                                    onChange={(e) =>
                                      handleGFSIInputChange(
                                        index,
                                        "payout",
                                        e.target.value
                                      )
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <IoMdClose
                                    size={24}
                                    style={{ color: "red", cursor: "pointer" }}
                                    onClick={() => handleDeleteGFSIRow(index)}
                                  />
                                </Table.Cell>
                              </Table.Row>
                            ))}
                          </Table.Body>
                        </Table>
                        <br />
                      </div>
                      <br />
                      <div className="flex justify-center gap-4">
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={handleAddGFSIRow}
                        >
                          {"Add "}
                        </Button>
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={setFGSImaximumrangepayout}
                        >
                          {"Get Maximum Range Payout"}
                        </Button>
                      </div>
                      <br />
                      {FGSIMRFlag &&
                        <>
                          <div className="overflow-x-auto max-w-md mx-auto">
                            <Table hoverable>
                              <Table.Head>
                                <Table.HeadCell>Maximum Range</Table.HeadCell>
                                <Table.HeadCell>Payout</Table.HeadCell>
                              </Table.Head>
                              <Table.Body className="divide-y">
                                {GFSIMRrows.map((row, index) => (
                                  <Table.Row
                                    key={index}
                                    className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                  >
                                    <Table.Cell>
                                      {row.max} Above                                     
                                    </Table.Cell>
                                    <Table.Cell>
                                      <TextInput
                                        name="payout"
                                        type="number"
                                        min="1"
                                        required
                                        autoComplete="off"
                                        value={row.payout}
                                        onChange={(e) =>
                                          handleGFSIMRInputChange(
                                            index,
                                            "payout",
                                            e.target.value
                                          )
                                        }
                                      />
                                    </Table.Cell>                            
                                  </Table.Row>
                                ))}
                              </Table.Body>
                            </Table>
                            <br />
                          </div>
                        </>
                      }
                    </>
                  )}
                  {selectedOptions.includes("Focus Model - Sell-Out") && (
                    <>
                      <h4 className="text-l font-bold text-gray-900 dark:text-white">
                        Focus Model - Sell-Out
                      </h4>
                      <br />
                      {selectedOptions.includes("Focus Model - Sell-Out") &&
                      Input.model === "Single" ? (
                        <>
                          <div className="flex justify-center gap-4">
                            <div className="w-1/2">
                              <div className="mb-2 block ">
                                <Label htmlFor="password" value="Model" />
                              </div>
                              <Select
                                id="model"
                                name="model"
                                required
                                onChange={(e) => setFGSOmodel(e.target.value)}
                                className="w-full"
                              >
                                <option>Select an option</option>
                                {Model &&
                                  Model.filter(
                                    (item) =>
                                      item.category_name ===
                                      Input.productcategory
                                  ).map((Model, index) => (
                                    <option
                                      key={Model.model_id}
                                      value={Model.model_id}
                                    >
                                      {Model.model_name}
                                    </option>
                                  ))}
                              </Select>
                            </div>
                          </div>
                          <br />
                        </>
                      ) : null}
                      {selectedOptions.includes("Focus Model - Sell-Out") &&
                      Input.model === "Multiple" ? (
                        <>
                          <div className="flex justify-center gap-4">
                            <div className="w-1/2">
                              <div className="mb-2 block ">
                                <Label htmlFor="password" value="Model Group" />
                              </div>
                              <Select
                                id="model"
                                name="model"
                                required
                                onChange={(e) => setFGSOmodel(e.target.value)}
                                className="w-full"
                              >
                                <option>Select an option</option>
                                {ModelGroup &&
                                  ModelGroup.filter(
                                    (item) =>
                                      item.category_name ===
                                      Input.productcategory
                                  ).map((Model, index) => (
                                    <option
                                      key={Model.model_group_id}
                                      value={Model.model_group_id}
                                    >
                                      {Model.model_group_name}
                                    </option>
                                  ))}
                              </Select>
                            </div>
                          </div>
                          <br />
                        </>
                      ) : null}
                      <div className="overflow-x-auto">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Target From</Table.HeadCell>
                            <Table.HeadCell>Target To</Table.HeadCell>
                            <Table.HeadCell>Payout</Table.HeadCell>
                            <Table.HeadCell>Delete</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {GFSOrows.map((row, index) => (
                              <Table.Row
                                key={index}
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                              >
                                <Table.Cell>
                                  <TextInput
                                    name="tfrom"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.tfrom}
                                    onChange={(e) =>
                                      handleGFSOInputChange(
                                        index,
                                        "tfrom",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() =>
                                      handleGFSOInputBlur(index, "tfrom")
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="tto"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.tto}
                                    onChange={(e) =>
                                      handleGFSOInputChange(
                                        index,
                                        "tto",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() =>
                                      handleGFSOInputBlur(index, "tto")
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.payout}
                                    onChange={(e) =>
                                      handleGFSOInputChange(
                                        index,
                                        "payout",
                                        e.target.value
                                      )
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <IoMdClose
                                    size={24}
                                    style={{ color: "red", cursor: "pointer" }}
                                    onClick={() => handleDeleteGFSORow(index)}
                                  />
                                </Table.Cell>
                              </Table.Row>
                            ))}
                          </Table.Body>
                        </Table>
                        <br />
                      </div>
                      <br />
                      <div className="flex justify-center gap-4">
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={handleAddGFSORow}
                        >
                          {"Add "}
                        </Button>
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={setFGSOmaximumrangepayout}
                        >
                          {"Get Maximum Range Payout"}
                        </Button>
                      </div>
                      <br />
                      {FGSOMRFlag &&
                        <div className="overflow-x-auto max-w-md mx-auto">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Maximum Range</Table.HeadCell>
                            <Table.HeadCell>Payout</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {GFSOMRrows.map((row, index) => (
                              <Table.Row
                                key={index}
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                              >
                              
                                <Table.Cell>
                                 {row.max}
                                   
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.payout}
                                    onChange={(e) =>
                                      handleGFSOMRInputChange(
                                        index,
                                        "payout",
                                        e.target.value
                                      )
                                    }
                                  />
                                </Table.Cell>
                              
                              </Table.Row>
                            ))}
                          </Table.Body>
                        </Table>
                        <br />
                      </div> }

                      <br />
                    </>
                  )}
                  {selectedOptions.includes("Productivity") && (
                    <>
                      <h4 className="text-l font-bold text-gray-900 dark:text-white">
                        Productivity
                      </h4>
                      <br />
                      <div className="overflow-x-auto">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Prod - From</Table.HeadCell>
                            <Table.HeadCell>Prod - To</Table.HeadCell>
                            <Table.HeadCell>Payout</Table.HeadCell>
                            <Table.HeadCell>Delete</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {GOECrows.map((row, index) => (
                              <Table.Row
                                key={index}
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                              >
                                <Table.Cell>
                                  <TextInput
                                    name="Pfrom"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.pfrom}
                                    onChange={(e) =>
                                      handleGOECInputChange(
                                        index,
                                        "pfrom",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() =>
                                      handleGOECInputBlur(index, "pfrom")
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="pto"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.pto}
                                    onChange={(e) =>
                                      handleGOECInputChange(
                                        index,
                                        "pto",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() =>
                                      handleGOECInputBlur(index, "pto")
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.payout}
                                    onChange={(e) =>
                                      handleGOECInputChange(
                                        index,
                                        "payout",
                                        e.target.value
                                      )
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <IoMdClose
                                    size={24}
                                    style={{ color: "red", cursor: "pointer" }}
                                    onClick={() => handleDeleteGOECRow(index)}
                                  />
                                </Table.Cell>
                              </Table.Row>
                            ))}
                          </Table.Body>
                        </Table>
                        <br />
                      </div>
                      <br />
                      <div className="flex justify-center gap-4">
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={handleAddGOECRow}
                        >
                          {"Add "}
                        </Button>
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={setGOECmaximumrangepayout}
                        >
                          {"Get Maximum Range Payout"}
                        </Button>
                      </div>
                      <br />
                      {FGOECMRFlag && 
                      <div className="overflow-x-auto max-w-md mx-auto">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Maximum Range</Table.HeadCell>
                            <Table.HeadCell>Payout</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {GOECMRrows.map((row, index) => (
                              <Table.Row
                                key={index}
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                              >
                                <Table.Cell>
                                  {row.max} above                                 
                                </Table.Cell>           
                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.payout}
                                    onChange={(e) =>
                                      handleGOECMRInputChange(
                                        index,
                                        "payout",
                                        e.target.value
                                      )
                                    }
                                  />
                                </Table.Cell>
                              </Table.Row>
                            ))}
                          </Table.Body>
                        </Table>
                        <br />
                      </div>}
                      <br />
                    </>
                  )}
                  <br />
                </>
              ) : null}
              {Input.incentivetype === "MOP Flat Incentive" &&
              Input.model === "All" ? (
                <>
                  <div className="overflow-x-auto">
                    <Table hoverable>
                      <Table.Head>
                        <Table.HeadCell>MOP - From</Table.HeadCell>
                        <Table.HeadCell>MOP - To</Table.HeadCell>
                        <Table.HeadCell>Payout</Table.HeadCell>
                        <Table.HeadCell>Delete</Table.HeadCell>
                      </Table.Head>
                      <Table.Body className="divide-y">
                        {MOProws.map((row, index) => (
                          <Table.Row
                            key={index}
                            className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                          >
                            <Table.Cell>
                              <TextInput
                                name="mfrom"
                                type="number"
                                min="1"
                                required
                                autoComplete="off"
                                value={row.mfrom}
                                onChange={(e) =>
                                  handleMOPInputChange(
                                    index,
                                    "mfrom",
                                    e.target.value
                                  )
                                }
                                onBlur={() =>
                                  handleMOPInputBlur(index, "mfrom")
                                }
                              />
                            </Table.Cell>
                            <Table.Cell>
                              <TextInput
                                name="mto"
                                type="number"
                                min="1"
                                required
                                autoComplete="off"
                                value={row.mto}
                                onChange={(e) =>
                                  handleMOPInputChange(
                                    index,
                                    "mto",
                                    e.target.value
                                  )
                                }
                                onBlur={() => handleMOPInputBlur(index, "mto")}
                              />
                            </Table.Cell>
                            <Table.Cell>
                              <TextInput
                                name="payout"
                                type="number"
                                min="1"
                                required
                                autoComplete="off"
                                value={row.payout}
                                onChange={(e) =>
                                  handleMOPInputChange(
                                    index,
                                    "payout",
                                    e.target.value
                                  )
                                }
                              />
                            </Table.Cell>
                            <Table.Cell>
                              <IoMdClose
                                size={24}
                                style={{ color: "red", cursor: "pointer" }}
                                onClick={() => handleDeleteMOPRow(index)}
                              />
                            </Table.Cell>
                          </Table.Row>
                        ))}
                      </Table.Body>
                    </Table>
                    <br />
                  </div>
                  <br />
                  <div className="flex justify-center gap-4">
                    <Button
                      style={{ backgroundColor: "#FF8A27" }}
                      type="button"
                      onClick={handleAddMOPRow}
                    >
                      {"Add "}
                    </Button>
                    <Button
                      style={{ backgroundColor: "#FF8A27" }}
                      type="button"
                      onClick={setMOPmaximumrangepayout}
                    >
                      {"Get Maximum Range Input "}
                    </Button>
                  </div>
                  <br/>
                  {MOPMRFlag &&
                      <>
                        <div className="overflow-x-auto max-w-md mx-auto">
                          <Table hoverable>
                            <Table.Head >
                              <Table.HeadCell>Maximum Range</Table.HeadCell>                           
                              <Table.HeadCell>Payout</Table.HeadCell>
                            </Table.Head>
                            <Table.Body className="divide-y">
                              {MOPMRrows.map((row, index) => (
                                <Table.Row
                                  key={index}
                                  className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                >
                                  <Table.Cell>
                                    {row.max} above
                                  </Table.Cell>
                                  
                                  <Table.Cell>
                                    <TextInput
                                      name="payout"
                                      type="number"
                                      min="1"
                                      required
                                      autoComplete="off"
                                      value={row.payout}
                                      onChange={(e) =>
                                        handleMOPMRInputChange(
                                          index,
                                          "payout",
                                          e.target.value
                                        )
                                      }
                                    />
                                  </Table.Cell>
                               
                                </Table.Row>
                              ))}
                            </Table.Body>
                          </Table>
                          <br />
                        </div>
                        <br />
                      </>
                  }

                  <br />
                </>
              ) : null}
              {Input.incentivetype === "Senior OSM Incentive" &&
              Input.model === "All" ? (
                <>
                  <div className="flex gap-8">
                    <div className="w-1/2 ">
                      <h4 className="text-l font-bold text-gray-900 dark:text-white">
                        100% Salary Achievement OEC Count
                      </h4>
                      <br />
                      <div className="overflow-x-auto border border-gray-300 rounded-lg mr-4">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell> From</Table.HeadCell>
                            <Table.HeadCell> To</Table.HeadCell>
                            <Table.HeadCell>Payout</Table.HeadCell>
                            <Table.HeadCell>Delete</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {SOSMrows.map((row, index) => (
                              <Table.Row
                                key={index}
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                              >
                                <Table.Cell>
                                  <TextInput
                                    name="from"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.from}
                                    onChange={(e) =>
                                      handleSOSMInputChange(
                                        index,
                                        "from",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() =>
                                      handleSOSMInputBlur(index, "from")
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="to"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.tto}
                                    onChange={(e) =>
                                      handleSOSMInputChange(
                                        index,
                                        "to",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() =>
                                      handleSOSMInputBlur(index, "to")
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.payout}
                                    onChange={(e) =>
                                      handleSOSMInputChange(
                                        index,
                                        "payout",
                                        e.target.value
                                      )
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <IoMdClose
                                    size={24}
                                    style={{ color: "red", cursor: "pointer" }}
                                    onClick={() => handleDeleteSOSMRow(index)}
                                  />
                                </Table.Cell>
                              </Table.Row>
                            ))}
                          </Table.Body>
                        </Table>
                        <br />
                      </div>
                      <br />
                      <div className="flex justify-center gap-4">
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={handleAddSOSMRow}
                        >
                          {"Add "}
                        </Button>
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={setSOSMRmaximumrangepayout}
                        >
                          {"Get Maximum Range Payout"}
                        </Button>
                      </div>
                      <br />
                      {SOSMFlag &&
                        <>
                          <div className="overflow-x-auto border border-gray-300 rounded-lg mr-4">
                            <Table hoverable>
                              <Table.Head>
                                <Table.HeadCell>Maximum Range</Table.HeadCell>
                                <Table.HeadCell>Payout</Table.HeadCell>
                              </Table.Head>
                              <Table.Body className="divide-y">
                                {SOSMRrows.map((row, index) => (
                                  <Table.Row
                                    key={index}
                                    className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                  >
                                    <Table.Cell>
                                     {row.max} Above                                       
                                    </Table.Cell>
                                    <Table.Cell>
                                      <TextInput
                                        name="payout"
                                        type="number"
                                        min="1"
                                        required
                                        autoComplete="off"
                                        value={row.payout}
                                        onChange={(e) =>
                                          handleSOSMRInputChange(
                                            index,
                                            "payout",
                                            e.target.value
                                          )
                                        }
                                      />
                                    </Table.Cell>
                                  </Table.Row>
                                ))}
                              </Table.Body>
                            </Table>
                            <br />
                          </div>
                          <br />
                        </>
                      }
                    </div>
                    <div className="w-1/2">
                      <h4 className="text-l font-bold text-gray-900 dark:text-white">
                        Low Productivity OEC Count% (Below 30 Qty)
                      </h4>
                      <br />
                      <div className="overflow-x-auto border border-gray-300 rounded-lg mr-4">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>From</Table.HeadCell>
                            <Table.HeadCell>To</Table.HeadCell>
                            <Table.HeadCell>Payout</Table.HeadCell>
                            <Table.HeadCell>Delete</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {POSMrows.map((row, index) => (
                              <Table.Row
                                key={index}
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                              >
                                <Table.Cell>
                                  <TextInput
                                    name="from"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.from}
                                    onChange={(e) =>
                                      handlePOSMInputChange(
                                        index,
                                        "from",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() =>
                                      handlePOSMInputBlur(index, "from")
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="to"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.tto}
                                    onChange={(e) =>
                                      handlePOSMInputChange(
                                        index,
                                        "to",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() =>
                                      handlePOSMInputBlur(index, "to")
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.payout}
                                    onChange={(e) =>
                                      handlePOSMInputChange(
                                        index,
                                        "payout",
                                        e.target.value
                                      )
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <IoMdClose
                                    size={24}
                                    style={{ color: "red", cursor: "pointer" }}
                                    onClick={() => handleDeletePOSMRow(index)}
                                  />
                                </Table.Cell>
                              </Table.Row>
                            ))}
                          </Table.Body>
                        </Table>
                        <br />
                      </div>
                      <br />
                      <div className="flex justify-center gap-4">
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={handleAddPOSMRow}
                        >
                          {"Add "}
                        </Button>
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={setPOSMRmaximumrangepayout}
                        >
                          {"Get Maximum Range Payout"}
                        </Button>
                      </div>
                      <br />
                      {POSMRFlag &&
                          <>
                            <div className="overflow-x-auto border border-gray-300 rounded-lg mr-4">
                              <Table hoverable>
                                <Table.Head>
                                  <Table.HeadCell>Maximum Range</Table.HeadCell>
                                  <Table.HeadCell>Payout</Table.HeadCell>
                                </Table.Head>
                                <Table.Body className="divide-y">
                                  {POSMRrows.map((row, index) => (
                                    <Table.Row
                                      key={index}
                                      className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                    >
                                      <Table.Cell>
                                        {row.max} Above                           
                                      </Table.Cell>
                                      <Table.Cell>
                                        <TextInput
                                          name="payout"
                                          type="number"
                                          min="1"
                                          required
                                          autoComplete="off"
                                          value={row.payout}
                                          onChange={(e) =>
                                            handlePOSMRInputChange(
                                              index,
                                              "payout",
                                              e.target.value
                                            )
                                          }
                                        />
                                      </Table.Cell>                                   
                                    </Table.Row>
                                  ))}
                                </Table.Body>
                              </Table>
                              <br />
                            </div>
                          </>
                      }
                    </div>
                  </div>
                </>
              ) : null}
              {Input.incentivetype === "Slab based additional Incentive" &&
                (Input.model === "Single" || Input.model === "Multiple" || Input.model === "All" ) && (
                  <>
                  {Input.incentivetype ===
                    "Slab based additional Incentive" &&
                    Input.model === "Single" ? (
                    <>
                      <div className="flex justify-center gap-4">
                        <div className="w-1/2">
                          <div className="mb-2 block ">
                            <Label htmlFor="password" value="Model" />
                          </div>
                          <Select
                            id="model"
                            name="model"
                            required
                            onChange={(e) => setSBAImodel(e.target.value)}
                            className="w-full"
                          >
                            <option>Select an option</option>
                            {Model &&
                              Model.filter(
                                (item) =>
                                  item.category_name === Input.productcategory
                              ).map((Model, index) => (
                                <option
                                  key={Model.model_id}
                                  value={Model.model_id}
                                >
                                  {Model.model_name}
                                </option>
                              ))}
                          </Select>
                        </div>
                      </div>
                      <br />
                    </>
                  ) : null}
                    {Input.incentivetype ===
                      "Slab based additional Incentive" &&
                    Input.model === "Multiple" ? (
                      <>
                        <div className="flex justify-center gap-4">
                          <div className="w-1/2">
                            <div className="mb-2 block ">
                              <Label htmlFor="password" value="Model Group" />
                            </div>
                            <Select
                              id="model"
                              name="model"
                              required
                              onChange={(e) => setSBAImodel(e.target.value)}
                              className="w-full"
                            >
                              <option>Select an option</option>
                              {ModelGroup &&
                                ModelGroup.filter(
                                  (item) =>
                                    item.category_name === Input.productcategory
                                ).map((Model, index) => (
                                  <option
                                    key={Model.model_group_id}
                                    value={Model.model_group_id}
                                  >
                                    {Model.model_group_name}
                                  </option>
                                ))}
                            </Select>
                          </div>
                        </div>
                        <br />
                      </>
                    ) : null}
                    <div className="overflow-x-auto">
                      <Table hoverable>
                        <Table.Head>
                          <Table.HeadCell>Slab From</Table.HeadCell>
                          <Table.HeadCell>Slab To</Table.HeadCell>
                          <Table.HeadCell>Payout</Table.HeadCell>
                          <Table.HeadCell>Delete</Table.HeadCell>
                        </Table.Head>
                        <Table.Body className="divide-y">
                          {SBAIrows.map((row, index) => (
                            <Table.Row
                              key={index}
                              className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                            >
                              <Table.Cell>
                                <TextInput
                                  name="sfrom"
                                  type="number"
                                  min="1"
                                  required
                                  autoComplete="off"
                                  value={row.sfrom}
                                  onChange={(e) =>
                                    handleSBAIInputChange(
                                      index,
                                      "sfrom",
                                      e.target.value
                                    )
                                  }
                                  onBlur={() =>
                                    handleSBAIInputBlur(index, "sfrom")
                                  }
                                />
                              </Table.Cell>
                              <Table.Cell>
                                <TextInput
                                  name="sto"
                                  type="number"
                                  min="1"
                                  required
                                  autoComplete="off"
                                  value={row.sto}
                                  onChange={(e) =>
                                    handleSBAIInputChange(
                                      index,
                                      "sto",
                                      e.target.value
                                    )
                                  }
                                  onBlur={() =>
                                    handleSBAIInputBlur(index, "sto")
                                  }
                                />
                              </Table.Cell>
                              <Table.Cell>
                                <TextInput
                                  name="payout"
                                  type="number"
                                  min="1"
                                  required
                                  autoComplete="off"
                                  value={row.payout}
                                  onChange={(e) =>
                                    handleSBAIInputChange(
                                      index,
                                      "payout",
                                      e.target.value
                                    )
                                  }
                                />
                              </Table.Cell>
                              <Table.Cell>
                                <IoMdClose
                                  size={24}
                                  style={{ color: "red", cursor: "pointer" }}
                                  onClick={() => handleDeleteSBAIRow(index)}
                                />
                              </Table.Cell>
                            </Table.Row>
                          ))}
                        </Table.Body>
                      </Table>
                      <br />
                    </div>
                    <br />
                   
                    <div className="flex justify-center gap-4">
                      <Button
                        style={{ backgroundColor: "#FF8A27" }}
                        type="Button"
                        onClick={handleAddSBAIRow}
                      >
                        {"Add "}
                      </Button> 

                      <Button
                        style={{ backgroundColor: "#FF8A27" }}
                        type="Button"
                        onClick={setSBAImaximumrangepayout}
                      >
                        {"Maximum Payout details "}
                      </Button>
                    </div>

                    <br />
                  {SBAIflag &&
                    <>
                      <div className="overflow-x-auto max-w-md mx-auto">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Maximum Range</Table.HeadCell>
                            <Table.HeadCell>Payout</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {SBAIMRrows.map((row, index) => (
                              <Table.Row
                                key={index}
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                              >
                               
                                <Table.Cell>
                                 {row.max} above                                  
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.payout}
                                    onChange={(e) =>
                                      handleSBAIMRInputChange(
                                        index,
                                        "payout",
                                        e.target.value
                                      )
                                    }
                                  />
                                </Table.Cell>                              
                              </Table.Row>
                            ))}
                          </Table.Body>
                        </Table>
                        <br />
                      </div>
                      <br />
                    </>
                  }
                  </>
                )}

              {Input.incentivetype === "Master OEC Reward" &&
                (Input.model === "Single" || Input.model === "Multiple" || Input.model === "All") && (
                  <>
                    {Input.incentivetype === "Master OEC Reward" &&
                    Input.model === "Single" ? (
                      <>
                        <div className="flex justify-center gap-4">
                          <div className="w-1/2">
                            <div className="mb-2 block ">
                              <Label htmlFor="password" value="Model" />
                            </div>
                            <Select
                              id="model"
                              name="model"
                              required
                              onChange={(e) => setMOECmodel({ ...MOECmodel, model: e.target.value })}
                              className="w-full"
                            >
                              <option>Select an option</option>
                              {Model &&
                                Model.filter(
                                  (item) =>
                                    item.category_name === Input.productcategory
                                ).map((Model, index) => (
                                  <option
                                    key={Model.model_id}
                                    value={Model.model_id}
                                  >
                                    {Model.model_name}
                                  </option>
                                ))}
                            </Select>
                          </div>
                        </div>
                        <br />
                      </>
                    ) : null}
                    {Input.incentivetype === "Master OEC Reward" &&
                    Input.model === "Multiple" ? (
                      <>
                        <div className="flex justify-center gap-4">
                          <div className="w-1/2">
                            <div className="mb-2 block ">
                              <Label htmlFor="password" value="Model Group" />
                            </div>
                            <Select
                              id="model"
                              name="model"
                              required
                              onChange={(e) => setMOECmodel({ ...MOECmodel, model: e.target.value })}
                              className="w-full"
                            >
                              <option>Select an option</option>
                              {ModelGroup &&
                                ModelGroup.filter(
                                  (item) =>
                                    item.category_name === Input.productcategory
                                ).map((Model, index) => (
                                  <option
                                    key={Model.model_group_id}
                                    value={Model.model_group_id}
                                  >
                                    {Model.model_group_name}
                                  </option>
                                ))}
                            </Select>
                          </div>
                        </div>
                        <br />
                      </>
                    ) : null}

                  <div className="flex justify-center gap-4">
                    <div className="w-1/2">
                      <div className="mb-2 block ">
                        <Label htmlFor="password" value="Target Type" />
                      </div>
                      <Select
                          id="targettype"
                          name="targettype"
                          required
                          onChange={(e) => setMOECmodel({ ...MOECmodel, target_type: e.target.value })}
                          
                        >
                          <option value="">Select an option</option>
                          <option value="opc_parent_overall_volume">
                            OPC-Parent-Overall-Volume
                          </option>
                          <option value="all_child_focus_qty">
                            All-Child-Focus-Qty
                          </option>
                          <option value="all_child_focus_volume">
                            All-Child-Focus-Volume
                          </option>
                          <option value="opc_child_overall_qty">
                            OPC-Child-Overall-Qty
                          </option>
                          <option value="singleopc_parent_focus_qty">
                            SingleOPC-Parent-Focus-Qty
                          </option>
                        </Select>
                    </div>
                  </div>
                  <br />


                    <div className="overflow-x-auto">
                      <Table hoverable>
                        <Table.Head>
                          <Table.HeadCell>KPI</Table.HeadCell>
                          <Table.HeadCell>Payout</Table.HeadCell>
                        </Table.Head>
                        <Table.Body className="divide-y">
                          {MOECrows.map((row, index) => (
                            <Table.Row
                              key={index}
                              className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                            >
                              <Table.Cell>
                                <TextInput
                                  name="kpi"
                                  type="text"
                                  required
                                  autoComplete="off"
                                  value={row.kpi}
                                  readOnly
                                />
                              </Table.Cell>
                              <Table.Cell>
                                <TextInput
                                  name="payout"
                                  type="number"
                                  min="1"
                                  required
                                  autoComplete="off"
                                  value={row.payout}
                                  onChange={(e) =>
                                    handleMOECInputChange(
                                      index,
                                      "payout",
                                      e.target.value
                                    )
                                  }
                                />
                              </Table.Cell>
                            </Table.Row>
                          ))}
                        </Table.Body>
                      </Table>
                      <br />
                    </div>
                    <br />
                  </>
                )}

              {Input.incentivetype === "Pre-Book Offer" &&
              (Input.model === "Multiple" || Input.model === "Single") ? (
                <>
                  <div className="flex justify-center">
                    <fieldset className="flex flex-col gap-4 max-w-md text-start">
                      <legend className="mb-4 text-center">
                        Choose Category
                      </legend>
                      <div className="flex items-center gap-2">
                        <Radio
                          id="united-state"
                          name="categories"
                          value="Slab & Target"
                          checked={selectedCategory === "Slab & Target"}
                          onChange={handleRadioChange}
                        />
                        <Label htmlFor="united-state">Slab & Target</Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <Radio
                          id="germany"
                          name="categories"
                          value="Only Target"
                          checked={selectedCategory === "Only Target"}
                          onChange={handleRadioChange}
                        />
                        <Label htmlFor="germany">Only Target</Label>
                      </div>
                    </fieldset>
                  </div>
                  <br />
                  {Input.incentivetype === "Pre-Book Offer" &&
                  Input.model === "Single" ? (
                    <>
                      <div className="overflow-x-auto">
                        <div className="row">
                          <div className="col-6">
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
                                Model
                                  ? Model.filter(
                                      (item) =>
                                        item.category_name ===
                                        Input.productcategory
                                    )
                                  : []
                              }
                              placeholder="Select Model"
                              name="modelids"
                              id="modelids"
                              showCheckbox
                            />
                          </div>
                        </div>
                        <div className="flex justify-center gap-4 m-3">
                          <Button
                            style={{ backgroundColor: "#FF8A27" }}
                            type="button"
                            onClick={() => setShowsPBSmodelPayout(true)}
                          >
                            Get Payout Input
                          </Button>
                        </div>
                        <br />
                      </div>
                    </>
                  ) : null}

                  {Input.incentivetype === "Pre-Book Offer" &&
                  Input.model === "Multiple" ? (
                    <>
                      <div className="overflow-x-auto">
                        <div className="row">
                          <div className="col-6">
                            <div className="mb-2 block">
                              <Label
                                htmlFor="pname"
                                value="Select ModelGroups"
                              />
                            </div>
                            <Multiselect
                              displayValue="model_group_name"
                              onKeyPressFn={function noRefCheck() {}}
                              onSearch={function noRefCheck() {}}
                              onSelect={onSelect}
                              onRemove={onRemove}
                              options={
                                ModelGroup
                                  ? ModelGroup.filter(
                                      (item) =>
                                        item.category_name ===
                                        Input.productcategory
                                    )
                                  : []
                              }
                              placeholder="Select Model Group"
                              name="modelids"
                              id="modelids"
                              showCheckbox
                            />
                          </div>
                        </div>
                        <div className="flex justify-center gap-4 m-3">
                          <Button
                            style={{ backgroundColor: "#FF8A27" }}
                            type="button"
                            onClick={() => setshowsPBMmodelPayout(true)}
                          >
                            Get Payout Input
                          </Button>
                        </div>
                        <br />
                      </div>
                    </>
                  ) : null}
                </>
              ) : null}

              {Input.incentivetype === "Pre-Book Offer" &&
              Input.model == "Single" &&
              selectedCategory === "Only Target" ? (
                <>
                  <div className="overflow-x-auto">
                    {showsPBSmodelPayout &&
                      Input.incentivetype === "Pre-Book Offer" &&
                      Input.model === "Single" && (
                        <>
                          <Table hoverable>
                            <Table.Head>
                              {selectedModels.map((model, index) => (
                                <Table.HeadCell key={index}>
                                  {model.model_name}
                                </Table.HeadCell>
                              ))}
                              <Table.HeadCell>Target Ach 100%</Table.HeadCell>
                              <Table.HeadCell>Delete</Table.HeadCell>
                            </Table.Head>
                            <Table.Body className="divide-y">
                              {PBSrows.map((row, index) => (
                                <Table.Row
                                  key={index}
                                  className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                >
                                  {selectedModels.map((model, modelIndex) => (
                                    <Table.Cell key={modelIndex}>
                                      <TextInput
                                        name={model.model_name}
                                        type="number"
                                        min="1"
                                        autoComplete="off"
                                        required
                                        value={row[model.model_id] || ""}
                                        onChange={(e) =>
                                          handleInputPBSChange(
                                            index,
                                            model.model_id,
                                            e.target.value
                                          )
                                        }
                                      />
                                    </Table.Cell>
                                  ))}
                                  <Table.Cell>
                                    <TextInput
                                      name="target"
                                      type="number"
                                      min="1"
                                      autoComplete="off"
                                      required
                                      value={row.target}
                                      onChange={(e) =>
                                        handleInputPBSChange(
                                          index,
                                          "target",
                                          e.target.value
                                        )
                                      }
                                      onBlur={() =>
                                        handleInputPBSBlur(index, "target")
                                      }
                                    />
                                  </Table.Cell>
                                  <Table.Cell>
                                    <IoMdClose
                                      size={24}
                                      style={{
                                        color: "red",
                                        cursor: "pointer",
                                      }}
                                      onClick={() => handleDeletePBSRow(index)}
                                    />
                                  </Table.Cell>
                                </Table.Row>
                              ))}
                            </Table.Body>
                          </Table>

                          <div className="flex justify-center gap-4 mt-4">
                            <Button
                              style={{
                                backgroundColor: "#FF8A27",
                                margin: "5px",
                              }}
                              type="button"
                              onClick={handlePBSAddRow}
                            >
                              {"Add "}
                            </Button>
                          </div>
                        </>
                      )}
                  </div>
                </>
              ) : null}

              {Input.incentivetype === "Pre-Book Offer" &&
              Input.model == "Multiple" &&
              selectedCategory === "Only Target" ? (
                <>
                  <div className="overflow-x-auto">
                    {showsPBMmodelPayout &&
                      Input.incentivetype === "Pre-Book Offer" &&
                      Input.model === "Multiple" && (
                        <>
                          <Table hoverable>
                            <Table.Head>
                              {selectedModels.map((model, index) => (
                                <Table.HeadCell key={index}>
                                  {model.model_group_name}
                                </Table.HeadCell>
                              ))}
                              <Table.HeadCell>Target Ach 100%</Table.HeadCell>
                              <Table.HeadCell>Delete</Table.HeadCell>
                            </Table.Head>
                            <Table.Body className="divide-y">
                              {cPBMrows.map((row, index) => (
                                <Table.Row
                                  key={index}
                                  className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                >
                                  {selectedModels.map((model, modelIndex) => (
                                    <Table.Cell key={modelIndex}>
                                      <TextInput
                                        name={model.model_group_name}
                                        type="number"
                                        min="1"
                                        autoComplete="off"
                                        required
                                        value={row[model.model_group_id] || ""}
                                        onChange={(e) =>
                                          handleInputPBMChange(
                                            index,
                                            model.model_group_id,
                                            e.target.value
                                          )
                                        }
                                      />
                                    </Table.Cell>
                                  ))}
                                  <Table.Cell>
                                    <TextInput
                                      name="target"
                                      type="number"
                                      min="1"
                                      autoComplete="off"
                                      required
                                      value={row.target}
                                      onChange={(e) =>
                                        handleInputPBMChange(
                                          index,
                                          "target",
                                          e.target.value
                                        )
                                      }
                                      onBlur={() =>
                                        handleInputPBMBlur(index, "target")
                                      }
                                    />
                                  </Table.Cell>
                                  <Table.Cell>
                                    <IoMdClose
                                      size={24}
                                      style={{
                                        color: "red",
                                        cursor: "pointer",
                                      }}
                                      onClick={() => handleDeletecPBMRow(index)}
                                    />
                                  </Table.Cell>
                                </Table.Row>
                              ))}
                            </Table.Body>
                          </Table>

                          <div className="flex justify-center gap-4 mt-4">
                            <Button
                              style={{
                                backgroundColor: "#FF8A27",
                                margin: "5px",
                              }}
                              type="button"
                              onClick={handlecPBMAddRow}
                            >
                              {"Add "}
                            </Button>
                          </div>
                        </>
                      )}
                  </div>
                </>
              ) : null}

              {Input.incentivetype === "Pre-Book Offer" &&
              Input.model == "Single" &&
              selectedCategory === "Slab & Target" ? (
                <>
                  <div className="overflow-x-auto">
                    {showsPBSmodelPayout &&
                      Input.incentivetype === "Pre-Book Offer" &&
                      Input.model === "Single" && (
                        <>
                          <Table hoverable>
                            <Table.Head>
                              <Table.HeadCell>Slab From</Table.HeadCell>
                              <Table.HeadCell>Slab To</Table.HeadCell>
                              {selectedModels.map((model, index) => (
                                <Table.HeadCell key={index}>
                                  {model.model_name}
                                </Table.HeadCell>
                              ))}
                              <Table.HeadCell>Target Ach 100%</Table.HeadCell>
                              <Table.HeadCell>Delete</Table.HeadCell>
                            </Table.Head>
                            <Table.Body className="divide-y">
                              {PBSrows.map((row, index) => (
                                <Table.Row
                                  key={index}
                                  className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                >
                                  <Table.Cell>
                                    <TextInput
                                      name="slabfrom"
                                      type="number"
                                      min="1"
                                      autoComplete="off"
                                      required
                                      value={row.slabfrom}
                                      onChange={(e) =>
                                        handleInputPBSChange(
                                          index,
                                          "slabfrom",
                                          e.target.value
                                        )
                                      }
                                      onBlur={() =>
                                        handleInputPBSBlur(index, "slabfrom")
                                      }
                                    />
                                  </Table.Cell>
                                  <Table.Cell>
                                    <TextInput
                                      name="slabto"
                                      type="number"
                                      min="1"
                                      autoComplete="off"
                                      required
                                      value={row.slabto}
                                      onChange={(e) =>
                                        handleInputPBSChange(
                                          index,
                                          "slabto",
                                          e.target.value
                                        )
                                      }
                                      onBlur={() =>
                                        handleInputPBSBlur(index, "slabto")
                                      }
                                    />
                                  </Table.Cell>
                                  {selectedModels.map((model, modelIndex) => (
                                    <Table.Cell key={modelIndex}>
                                      <TextInput
                                        name={model.model_name}
                                        type="number"
                                        min="1"
                                        autoComplete="off"
                                        required
                                        value={row[model.model_id] || ""}
                                        onChange={(e) =>
                                          handleInputPBSChange(
                                            index,
                                            model.model_id,
                                            e.target.value
                                          )
                                        }
                                      />
                                    </Table.Cell>
                                  ))}
                                  <Table.Cell>
                                    <TextInput
                                      name="target"
                                      type="number"
                                      min="1"
                                      autoComplete="off"
                                      required
                                      value={row.target}
                                      onChange={(e) =>
                                        handleInputPBSChange(
                                          index,
                                          "target",
                                          e.target.value
                                        )
                                      }
                                      onBlur={() =>
                                        handleInputPBSBlur(index, "target")
                                      }
                                    />
                                  </Table.Cell>
                                  <Table.Cell>
                                    <IoMdClose
                                      size={24}
                                      style={{
                                        color: "red",
                                        cursor: "pointer",
                                      }}
                                      onClick={() => handleDeletePBSRow(index)}
                                    />
                                  </Table.Cell>
                                </Table.Row>
                              ))}
                            </Table.Body>
                          </Table>

                          <div className="flex justify-center gap-4 mt-4">
                            <Button
                              style={{
                                backgroundColor: "#FF8A27",
                                margin: "5px",
                              }}
                              type="button"
                              onClick={handlePBSAddRow}
                            >
                              {"Add "}
                            </Button>
                            {selectedCategory === "Slab & Target" && (
                            <Button
                              style={{
                                backgroundColor: "#FF8A27",
                                margin: "5px",
                              }}
                              type="button"
                              onClick={setPBmaximumrangepayout }
                            >
                              {"Get Maximum Range Payout"}
                            </Button>
                          
                            )}
                            </div>
                        </>
                      )}
                  </div>
                </>
              ) : null}

              {Input.incentivetype === "Pre-Book Offer" &&
              Input.model == "Multiple" &&
              selectedCategory === "Slab & Target" ? (
                <>
                  <div className="overflow-x-auto">
                    {showsPBMmodelPayout &&
                      Input.incentivetype === "Pre-Book Offer" &&
                      Input.model === "Multiple" && (
                        <>
                          <Table hoverable>
                            <Table.Head>
                              <Table.HeadCell>Slab From</Table.HeadCell>
                              <Table.HeadCell>Slab To</Table.HeadCell>
                              {selectedModels.map((model, index) => (
                                <Table.HeadCell key={index}>
                                  {model.model_group_name}
                                </Table.HeadCell>
                              ))}
                              <Table.HeadCell>Target Ach 100%</Table.HeadCell>
                              <Table.HeadCell>Delete</Table.HeadCell>
                            </Table.Head>
                            <Table.Body className="divide-y">
                              {cPBMrows.map((row, index) => (
                                <Table.Row
                                  key={index}
                                  className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                >
                                  <Table.Cell>
                                    <TextInput
                                      name="slabfrom"
                                      type="number"
                                      min="1"
                                      autoComplete="off"
                                      required
                                      value={row.slabfrom}
                                      onChange={(e) =>
                                        handleInputPBMChange(
                                          index,
                                          "slabfrom",
                                          e.target.value
                                        )
                                      }
                                      onBlur={() =>
                                        handleInputPBMBlur(index, "slabfrom")
                                      }
                                    />
                                  </Table.Cell>
                                  <Table.Cell>
                                    <TextInput
                                      name="slabto"
                                      type="number"
                                      min="1"
                                      autoComplete="off"
                                      required
                                      value={row.slabto}
                                      onChange={(e) =>
                                        handleInputPBMChange(
                                          index,
                                          "slabto",
                                          e.target.value
                                        )
                                      }
                                      onBlur={() =>
                                        handleInputPBMBlur(index, "slabto")
                                      }
                                    />
                                  </Table.Cell>
                                  {selectedModels.map((model, modelIndex) => (
                                    <Table.Cell key={modelIndex}>
                                      <TextInput
                                        name={model.model_group_name}
                                        type="number"
                                        min="1"
                                        autoComplete="off"
                                        required
                                        value={row[model.model_group_id] || ""}
                                        onChange={(e) =>
                                          handleInputPBMChange(
                                            index,
                                            model.model_group_id,
                                            e.target.value
                                          )
                                        }
                                      />
                                    </Table.Cell>
                                  ))}
                                  <Table.Cell>
                                    <TextInput
                                      name="target"
                                      type="number"
                                      min="1"
                                      autoComplete="off"
                                      required
                                      value={row.target}
                                      onChange={(e) =>
                                        handleInputPBMChange(
                                          index,
                                          "target",
                                          e.target.value
                                        )
                                      }
                                      onBlur={() =>
                                        handleInputPBSBlur(index, "target")
                                      }
                                    />
                                  </Table.Cell>
                                  <Table.Cell>
                                    <IoMdClose
                                      size={24}
                                      style={{
                                        color: "red",
                                        cursor: "pointer",
                                      }}
                                      onClick={() => handleDeletecPBMRow(index)}
                                    />
                                  </Table.Cell>
                                </Table.Row>
                              ))}
                            </Table.Body>
                          </Table>

                          <div className="flex justify-center gap-4 mt-4">
                            <Button
                              style={{
                                backgroundColor: "#FF8A27",
                                margin: "5px",
                              }}
                              type="button"
                              onClick={handlecPBMAddRow}
                            >
                              {"Add "}
                            </Button>
                            {selectedCategory === "Slab & Target" && (
                              <Button
                                style={{
                                  backgroundColor: "#FF8A27",
                                  margin: "5px",
                                }}
                                type="button"
                                onClick={setPBmaximumrangepayout}
                              >
                                {"Get Maximum Range Payout"}
                              </Button>
                            )}
                          </div>
                        </>
                      )}
                  </div>
                </>
              ) : null}

              {Input.incentivetype === "Pre-Book Offer" &&
               ( Input.model == "Single" || Input.model == "Multiple" ) && showsPRMR &&
                selectedCategory === "Slab & Target" ? (
                <>
                <br/>
                  <div className="overflow-x-auto">          
                          <Table hoverable>
                            <Table.Head>
                              <Table.HeadCell>Maximum Range</Table.HeadCell>
                              {Input.model == "Single" && (selectedModels.map((model, index) => (
                                <Table.HeadCell key={index}>
                                  {model.model_name}
                                </Table.HeadCell>
                              ))) }
                                {Input.model == "Multiple" && (
                                 selectedModels.map((model, index) => (
                                  <Table.HeadCell key={index}>
                                    {model.model_group_name}
                                  </Table.HeadCell>
                                ))) }
                              <Table.HeadCell>Target Ach 100%</Table.HeadCell>
                            </Table.Head>
                            <Table.Body className="divide-y">
                              {MRrows.map((row, index) => (
                                <Table.Row
                                  key={index}
                                  className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                >                               
                                  <Table.Cell>
                                   {row.max} above                                     
                                  </Table.Cell>
                                  {Input.model == "Single" && 
                                  (selectedModels.map((model, modelIndex) => (
                                    <Table.Cell key={modelIndex}>
                                      <TextInput
                                        name={model.model_name}
                                        type="number"
                                        min="1"
                                        autoComplete="off"
                                        required
                                        value={row[model.model_id] || ""}
                                        onChange={(e) =>
                                          handleInputMRChange(
                                            index,
                                            model.model_id,
                                            e.target.value
                                          )
                                        }
                                      />
                                    </Table.Cell>
                                  )))}
                                  { Input.model == "Multiple" && ( 
                                    selectedModels.map((model, modelIndex) => (
                                      <Table.Cell key={modelIndex}>
                                        <TextInput
                                          name={model.model_group_name}
                                          type="number"
                                          min="1"
                                          autoComplete="off"
                                          required
                                          value={row[model.model_group_id] || ""}
                                          onChange={(e) =>
                                            handleInputMRChange(
                                              index,
                                              model.model_group_id,
                                              e.target.value
                                            )
                                          }
                                        />
                                      </Table.Cell>
                                    ))
                                  )
                                  }
                                  <Table.Cell>
                                    <TextInput
                                      name="target"
                                      type="number"
                                      min="1"
                                      autoComplete="off"
                                      required
                                      value={row.target}
                                      onChange={(e) =>
                                        handleInputMRChange(
                                          index,
                                          "target",
                                          e.target.value
                                        )
                                      }
                                    
                                    />
                                  </Table.Cell>
                                 
                                </Table.Row>
                              ))}
                            </Table.Body>
                          </Table>
                  </div>
                </>
              ) : null}


              {Input.incentivetype === "Focus Model Incentive" &&
              (Input.model == "Single" || Input.model == "Multiple") ? (
                <>
                  <div className="flex gap-4">
                    <div className="w-1/2">
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="T1 Target" />
                      </div>
                      <TextInput
                        name="targett1"
                        type="number"
                        required
                        autoComplete="off"
                        onChange={(e) =>
                          SetFocus({
                            ...Focus,
                            [e.target.name]: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="w-1/2">
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="T2 Target" />
                      </div>
                      <TextInput
                        name="targett2"
                        type="number"
                        required
                        autoComplete="off"
                        onChange={(e) =>
                          SetFocus({
                            ...Focus,
                            [e.target.name]: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>
                  <br />
                  <div className="flex gap-4">
                    <div className="w-1/2">
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="T1 Target Type" />
                      </div>
                      <Select
                          id="targett1_type"
                          name="targett1_type"
                          required
                          onChange={(e) =>
                            SetFocus({
                              ...Focus,
                              [e.target.name]: e.target.value,
                            })
                          }
                        >
                          <option value="">Select an option</option>
                          <option value="opc_parent_overall_volume">
                            OPC-Parent-Overall-Volume
                          </option>
                          <option value="all_child_focus_qty">
                            All-Child-Focus-Qty
                          </option>
                          <option value="all_child_focus_volume">
                            All-Child-Focus-Volume
                          </option>
                          <option value="opc_child_overall_qty">
                            OPC-Child-Overall-Qty
                          </option>
                          <option value="singleopc_parent_focus_qty">
                            SingleOPC-Parent-Focus-Qty
                          </option>
                        </Select>
                    </div>
                    <div className="w-1/2">
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="T2 Target Type" />
                      </div>
                        <Select
                          id="targett2_type"
                          name="targett2_type"
                          required
                          onChange={(e) =>
                            SetFocus({
                              ...Focus,
                              [e.target.name]: e.target.value,
                            })
                          }
                        >
                          <option value="">Select an option</option>
                          <option value="opc_parent_overall_volume">
                            OPC-Parent-Overall-Volume
                          </option>
                          <option value="all_child_focus_qty">
                            All-Child-Focus-Qty
                          </option>
                          <option value="all_child_focus_volume">
                            All-Child-Focus-Volume
                          </option>
                          <option value="opc_child_overall_qty">
                            OPC-Child-Overall-Qty
                          </option>
                          <option value="singleopc_parent_focus_qty">
                            SingleOPC-Parent-Focus-Qty
                          </option>
                        </Select>
                    </div>
                  </div>
                  <br />
                
                </>
              ) : null}
              {Input.incentivetype === "Focus Model Incentive" &&
              Input.model == "Single" ? (
                <>
                  <div className="overflow-x-auto">
                    <Table hoverable>
                      <Table.Head className="border border-gray-300">
                        <Table.HeadCell></Table.HeadCell>
                        <Table.HeadCell className="text-center" colSpan={2}>
                          With EMI
                        </Table.HeadCell>
                        <Table.HeadCell className="text-center" colSpan={2}>
                          Without EMI
                        </Table.HeadCell>
                        <Table.HeadCell></Table.HeadCell>
                      </Table.Head>
                      <Table.Head className="border border-gray-300">
                        <Table.HeadCell className="border border-gray-300">
                          Model
                        </Table.HeadCell>
                        <Table.HeadCell className="border border-gray-300">
                          T1
                        </Table.HeadCell>
                        <Table.HeadCell className="border border-gray-300">
                          T2
                        </Table.HeadCell>
                        <Table.HeadCell className="border border-gray-300">
                          T1
                        </Table.HeadCell>
                        <Table.HeadCell className="border border-gray-300">
                          T2
                        </Table.HeadCell>
                        <Table.HeadCell className="border border-gray-300">
                          Delete
                        </Table.HeadCell>
                      </Table.Head>
                      <Table.Body className="divide-y">
                        {FMISrows.map((row, index) => (
                          <Table.Row
                            key={index}
                            className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                          >
                            <Table.Cell>
                              <Select
                                id="model"
                                name="model"
                                required
                                value={row.model}
                                onChange={(e) =>
                                  handleFMISInputChange(
                                    index,
                                    "model",
                                    e.target.value
                                  )
                                }
                              >
                                <option>Select an option</option>
                                {Model &&
                                  Model.filter(
                                    (item) =>
                                      item.category_name ===
                                      Input.productcategory
                                  ).map((Model, index) => (
                                    <option
                                      key={Model.model_id}
                                      value={Model.model_id}
                                    >
                                      {Model.model_name}
                                    </option>
                                  ))}
                              </Select>
                            </Table.Cell>
                            <Table.Cell>
                              <TextInput
                                name="emit1"
                                type="number"
                                min="1"
                                autoComplete="off"
                                required
                                value={row.emit1}
                                onChange={(e) =>
                                  handleFMISInputChange(
                                    index,
                                    "emit1",
                                    e.target.value
                                  )
                                }
                              />
                            </Table.Cell>
                            <Table.Cell>
                              <TextInput
                                name="emit2"
                                type="number"
                                min="1"
                                autoComplete="off"
                                required
                                value={row.emit2}
                                onChange={(e) =>
                                  handleFMISInputChange(
                                    index,
                                    "emit2",
                                    e.target.value
                                  )
                                }
                              />
                            </Table.Cell>
                            <Table.Cell>
                              <TextInput
                                name="wemit1"
                                type="number"
                                min="1"
                                autoComplete="off"
                                required
                                value={row.wemit1}
                                onChange={(e) =>
                                  handleFMISInputChange(
                                    index,
                                    "wemit1",
                                    e.target.value
                                  )
                                }
                              />
                            </Table.Cell>
                            <Table.Cell>
                              <TextInput
                                name="wemit2"
                                type="number"
                                min="1"
                                autoComplete="off"
                                required
                                value={row.wemit2}
                                onChange={(e) =>
                                  handleFMISInputChange(
                                    index,
                                    "wemit2",
                                    e.target.value
                                  )
                                }
                              />
                            </Table.Cell>
                            <Table.Cell>
                              <IoMdClose
                                size={24}
                                style={{ color: "red", cursor: "pointer" }}
                                onClick={() => handleDeleteFMISRow(index)}
                              />
                            </Table.Cell>
                          </Table.Row>
                        ))}
                      </Table.Body>
                    </Table>
                    <br />
                  </div>

                  <br />
                  <div className="flex justify-center gap-4">
                    <Button
                      style={{ backgroundColor: "#FF8A27" }}
                      type="button"
                      onClick={handleAddFMISRow}
                    >
                      {"Add "}
                    </Button>
                  </div>
                  <br />
                </>
              ) : null}

              {Input.incentivetype === "Focus Model Incentive" &&
              Input.model == "Multiple" ? (
                <>
                  <div className="overflow-x-auto">
                    <Table hoverable>
                      <Table.Head className="border border-gray-300">
                        <Table.HeadCell></Table.HeadCell>
                        <Table.HeadCell className="text-center" colSpan={2}>
                          With EMI
                        </Table.HeadCell>
                        <Table.HeadCell className="text-center" colSpan={2}>
                          Without EMI
                        </Table.HeadCell>
                        <Table.HeadCell></Table.HeadCell>
                      </Table.Head>
                      <Table.Head className="border border-gray-300">
                        <Table.HeadCell className="border border-gray-300">
                          Model
                        </Table.HeadCell>
                        <Table.HeadCell className="border border-gray-300">
                          T1
                        </Table.HeadCell>
                        <Table.HeadCell className="border border-gray-300">
                          T2
                        </Table.HeadCell>
                        <Table.HeadCell className="border border-gray-300">
                          T1
                        </Table.HeadCell>
                        <Table.HeadCell className="border border-gray-300">
                          T2
                        </Table.HeadCell>
                        <Table.HeadCell className="border border-gray-300">
                          Delete
                        </Table.HeadCell>
                      </Table.Head>
                      <Table.Body className="divide-y">
                        {FMIMrows.map((row, index) => (
                          <Table.Row
                            key={index}
                            className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                          >
                            <Table.Cell>
                              <Select
                                id="model"
                                name="model"
                                required
                                value={row.model}
                                onChange={(e) =>
                                  handleFMIMInputChange(
                                    index,
                                    "model",
                                    e.target.value
                                  )
                                }
                              >
                                <option>Select an option</option>
                                {ModelGroup &&
                                  ModelGroup.filter(
                                    (item) =>
                                      item.category_name ===
                                      Input.productcategory
                                  ).map((Model, index) => (
                                    <option
                                      key={Model.model_group_id}
                                      value={Model.model_group_id}
                                    >
                                      {Model.model_group_name}
                                    </option>
                                  ))}
                              </Select>
                            </Table.Cell>
                            <Table.Cell>
                              <TextInput
                                name="emit1"
                                type="number"
                                min="1"
                                autoComplete="off"
                                required
                                value={row.emit1}
                                onChange={(e) =>
                                  handleFMIMInputChange(
                                    index,
                                    "emit1",
                                    e.target.value
                                  )
                                }
                              />
                            </Table.Cell>
                            <Table.Cell>
                              <TextInput
                                name="emit2"
                                type="number"
                                min="1"
                                autoComplete="off"
                                required
                                value={row.emit2}
                                onChange={(e) =>
                                  handleFMIMInputChange(
                                    index,
                                    "emit2",
                                    e.target.value
                                  )
                                }
                              />
                            </Table.Cell>
                            <Table.Cell>
                              <TextInput
                                name="wemit1"
                                type="number"
                                min="1"
                                autoComplete="off"
                                required
                                value={row.wemit1}
                                onChange={(e) =>
                                  handleFMIMInputChange(
                                    index,
                                    "wemit1",
                                    e.target.value
                                  )
                                }
                              />
                            </Table.Cell>
                            <Table.Cell>
                              <TextInput
                                name="wemit2"
                                type="number"
                                min="1"
                                autoComplete="off"
                                required
                                value={row.wemit2}
                                onChange={(e) =>
                                  handleFMIMInputChange(
                                    index,
                                    "wemit2",
                                    e.target.value
                                  )
                                }
                              />
                            </Table.Cell>
                            <Table.Cell>
                              <IoMdClose
                                size={24}
                                style={{ color: "red", cursor: "pointer" }}
                                onClick={() => handleDeleteFMIMRow(index)}
                              />
                            </Table.Cell>
                          </Table.Row>
                        ))}
                      </Table.Body>
                    </Table>
                    <br />
                  </div>

                  <br />
                  <div className="flex justify-center gap-4">
                    <Button
                      style={{ backgroundColor: "#FF8A27" }}
                      type="button"
                      onClick={handleAddFMIMRow}
                    >
                      {"Add "}
                    </Button>
                  </div>
                  <br />
                </>
              ) : null}

              {Input.incentivetype === "PLS Incentive Scheme" &&
              Input.model == "All" ? (
                <>
                  <div className="flex gap-4 items-center justify-center mb-4">
                    <div className="w-1/2">
                      <div className="mb-2 block">
                        <Label
                          htmlFor="checkboxGroup"
                          value="Sell-Out Unit / Slab"
                        />
                      </div>
                      <div className="flex flex-col gap-4">
                        {units.map((unit, index) => (
                          <div
                            key={unit.id}
                            className="flex items-center space-x-2 mb-2"
                          >
                            <TextInput
                              type="number"
                              value={unit.value}
                              onChange={(event) =>
                                handleInputChange(index, event)
                              }
                              placeholder={`Unit  ${index + 1}`}
                              required={true}
                              className="flex-1"
                              min="0"
                            />

                            <IoMdClose
                              size={24}
                              style={{ color: "red", cursor: "pointer" }}
                              onClick={() => removeInputField(index)}
                              disabled={units.length === 1}
                            />
                          </div>
                        ))}
                        <div className="flex justify-center gap-4 m-3">
                          <Button
                            style={{ backgroundColor: "#FF8A27" }}
                            onClick={addInputField}
                          >
                            Add Unit Input
                          </Button>
                          <Button
                            style={{ backgroundColor: "#FF8A27" }}
                            type="button"
                            onClick={() => setshowsPLSmodelPayout(true)}
                          >
                            Get Payout Input
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <br />
                </>
              ) : null}

              {Input.incentivetype === "PLS Incentive Scheme" &&
              Input.model == "All" &&
              showsPLSmodelPayout ? (
                <>
                  <div className="overflow-x-auto">
                    <Table hoverable>
                      <Table.Head className="border border-gray-300">
                        <Table.HeadCell></Table.HeadCell>
                        <Table.HeadCell
                          className="text-center"
                          colSpan={units.length}
                        >
                          Sell-Out Unit / Slab
                        </Table.HeadCell>
                        <Table.HeadCell></Table.HeadCell>
                      </Table.Head>
                      <Table.Head className="border border-gray-300">
                        <Table.HeadCell className="border border-gray-300">
                          Salary Band
                        </Table.HeadCell>
                        {units.map((u, index) => (
                          <Table.HeadCell
                            className="border border-gray-300"
                            key={index}
                          >
                            {u.value}
                          </Table.HeadCell>
                        ))}
                        <Table.HeadCell>Delete</Table.HeadCell>
                      </Table.Head>
                      <Table.Body className="divide-y">
                        {PLSrows.map((row, index) => (
                          <Table.Row
                            key={index}
                            className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                          >
                            <Table.Cell>
                              <Select
                                id="salaryband"
                                name="salaryband"
                                required
                                value={row.salaryband}
                                onChange={(e) =>
                                  handlePLSInputChange(
                                    index,
                                    "salaryband",
                                    e.target.value
                                  )
                                }
                              >
                                <option>Select an option</option>
                                {salaryband &&
                                  salaryband.map((SB, index) => (
                                    <option key={SB.id} value={SB.id}>
                                      {SB.salary_band_name} ({SB.salary_from}-
                                      {SB.salary_to})
                                    </option>
                                  ))}
                              </Select>
                            </Table.Cell>

                            {units.map((u, Index) => (
                              <Table.Cell key={Index}>
                                <TextInput
                                  name={u.value}
                                  type="number"
                                  min="1"
                                  autoComplete="off"
                                  required
                                  value={row[u.value] || ""}
                                  onChange={(e) =>
                                    handlePLSInputChange(
                                      index,
                                      u.value,
                                      e.target.value
                                    )
                                  }
                                />
                              </Table.Cell>
                            ))}
                            <Table.Cell>
                              <IoMdClose
                                size={24}
                                style={{ color: "red", cursor: "pointer" }}
                                onClick={() => handleDeletePLSRow(index)}
                              />
                            </Table.Cell>
                          </Table.Row>
                        ))}
                      </Table.Body>
                    </Table>
                    <br />
                  </div>
                  <br />
                  <div className="flex justify-center gap-4">
                    <Button
                      style={{ backgroundColor: "#FF8A27" }}
                      type="button"
                      onClick={handleAddPLSRow}
                    >
                      {"Add "}
                    </Button>
                  </div>
                  <br />
                </>
              ) : null}

              {Input.incentivetype === "Growth Over Base Incentive" &&
              (Input.model == "Single" || Input.model == "Multiple") ? (
                <>
                  <div className="flex gap-4 items-center justify-center mb-4">
                    <div className="w-1/2">
                      <div className="mb-2 block">
                        <Label
                          htmlFor="checkboxGroup"
                          value="Growth Over Base / Min Qty - Units"
                        />
                      </div>
                      <div className="flex flex-col gap-4">
                        {unitPercentage.map((unit, index) => (
                          <div
                            key={unit.id}
                            className="flex items-center space-x-2 mb-2"
                          >
                            <TextInput
                              type="number"
                              value={unit.unitValue}
                              onChange={(event) =>
                                handleUnitPercentageChange(
                                  index,
                                  event,
                                  "unitValue"
                                )
                              }
                              placeholder={`Unit ${index + 1}`}
                              required={true}
                              className="flex-1"
                              min="0"
                            />
                            <TextInput
                              type="number"
                              value={unit.percentageValue}
                              onChange={(event) =>
                                handleUnitPercentageChange(
                                  index,
                                  event,
                                  "percentageValue"
                                )
                              }
                              placeholder={`Percentage ${index + 1}`}
                              required={true}
                              className="flex-1"
                              min="0"
                            />
                            <IoMdClose
                              size={24}
                              style={{ color: "red", cursor: "pointer" }}
                              onClick={() => removeUnitPercentageField(index)}
                              disabled={unitPercentage.length === 1}
                            />
                          </div>
                        ))}

                        <div className="flex justify-center gap-4 mt-4">
                          <Button
                            style={{
                              backgroundColor: "#FF8A27",
                              margin: "5px",
                            }}
                            type="button"
                            onClick={addUnitPercentageField}
                          >
                            {"Add "}
                          </Button>
                          <Button
                            style={{
                              backgroundColor: "#FF8A27",
                              margin: "5px",
                            }}
                            type="button"
                            onClick={() => setshowsGOBmodelPayout(true)}
                          >
                            {"Get Payout Input"}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {Input.incentivetype === "Growth Over Base Incentive" &&
                  Input.model == "Single" &&
                  showsGOBmodelPayout ? (
                    <>
                      <div className="overflow-x-auto">
                        <Table hoverable>
                          <Table.Head className="border border-gray-300">
                            <Table.HeadCell></Table.HeadCell>

                            <Table.HeadCell
                              colSpan={unitPercentage.length}
                              className="border border-gray-300 text-center"
                            >
                              Growth Over Base
                            </Table.HeadCell>

                            <Table.HeadCell></Table.HeadCell>
                          </Table.Head>
                          <Table.Head className="border border-gray-300">
                            <Table.HeadCell className="border border-gray-300">
                              Model
                            </Table.HeadCell>

                            {unitPercentage.map((u, index) => (
                              <Table.HeadCell
                                className="border border-gray-300"
                                key={index}
                              >
                                {u.percentageValue} %
                              </Table.HeadCell>
                            ))}
                            <Table.HeadCell></Table.HeadCell>
                          </Table.Head>
                          <Table.Head className="border border-gray-300">
                            <Table.HeadCell className="border border-gray-300">
                              Min Qty - Units
                            </Table.HeadCell>
                            {unitPercentage.map((u, index) => (
                              <Table.HeadCell
                                className="border border-gray-300"
                                key={index}
                              >
                                {u.unitValue}
                              </Table.HeadCell>
                            ))}
                            <Table.HeadCell>Delete</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {GOBrows.map((row, index) => (
                              <Table.Row
                                key={index}
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                              >
                                <Table.Cell>
                                  <Select
                                    id="model"
                                    name="model"
                                    required
                                    value={row.model}
                                    onChange={(e) =>
                                      handleGOBInputChange(
                                        index,
                                        "model",
                                        e.target.value
                                      )
                                    }
                                  >
                                    <option>Select an option</option>
                                    {Model &&
                                      Model.filter(
                                        (item) =>
                                          item.category_name ===
                                          Input.productcategory
                                      ).map((Model, index) => (
                                        <option
                                          key={Model.model_id}
                                          value={Model.model_id}
                                        >
                                          {Model.model_name}
                                        </option>
                                      ))}
                                  </Select>
                                </Table.Cell>
                                {unitPercentage.map((u, Index) => (
                                  <Table.Cell key={Index}>
                                    <TextInput
                                      name={u.unitValue}
                                      type="number"
                                      min="1"
                                      autoComplete="off"
                                      required
                                      value={row[u.unitValue] || ""}
                                      onChange={(e) =>
                                        handleGOBInputChange(
                                          index,
                                          u.unitValue,
                                          e.target.value
                                        )
                                      }
                                    />
                                  </Table.Cell>
                                ))}
                                <Table.Cell>
                                  <IoMdClose
                                    size={24}
                                    style={{ color: "red", cursor: "pointer" }}
                                    onClick={() => handleDeleteGOBRow(index)}
                                  />
                                </Table.Cell>
                              </Table.Row>
                            ))}
                          </Table.Body>
                        </Table>
                      </div>
                      <br />
                      <div className="flex justify-center gap-4">
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={handleAddGOBRow}
                        >
                          {"Add "}
                        </Button>
                      </div>
                      <br />
                    </>
                  ) : null}

                  {Input.incentivetype === "Growth Over Base Incentive" &&
                  Input.model == "Multiple" &&
                  showsGOBmodelPayout ? (
                    <>
                      <div className="overflow-x-auto">
                        <Table hoverable>
                          <Table.Head className="border border-gray-300">
                            <Table.HeadCell className="border border-gray-300">
                              Model Group
                            </Table.HeadCell>
                            {unitPercentage.map((u, index) => (
                              <Table.HeadCell
                                className="border border-gray-300"
                                key={index}
                              >
                                {u.percentageValue} %
                              </Table.HeadCell>
                            ))}
                            <Table.HeadCell></Table.HeadCell>
                          </Table.Head>
                          <Table.Head className="border border-gray-300">
                            <Table.HeadCell className="border border-gray-300">
                              Min Qty - Units
                            </Table.HeadCell>
                            {unitPercentage.map((u, index) => (
                              <Table.HeadCell
                                className="border border-gray-300"
                                key={index}
                              >
                                {u.unitValue}
                              </Table.HeadCell>
                            ))}
                            <Table.HeadCell>Delete</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {GOBrows.map((row, index) => (
                              <Table.Row
                                key={index}
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                              >
                                <Table.Cell>
                                  <Select
                                    id="model"
                                    name="model"
                                    required
                                    value={row.model}
                                    onChange={(e) =>
                                      handleGOBInputChange(
                                        index,
                                        "model",
                                        e.target.value
                                      )
                                    }
                                  >
                                    <option>Select an option</option>
                                    {ModelGroup &&
                                      ModelGroup.filter(
                                        (item) =>
                                          item.category_name ===
                                          Input.productcategory
                                      ).map((Model, index) => (
                                        <option
                                          key={Model.model_group_id}
                                          value={Model.model_group_id}
                                        >
                                          {Model.model_group_name}
                                        </option>
                                      ))}
                                  </Select>
                                </Table.Cell>
                                {unitPercentage.map((u, Index) => (
                                  <Table.Cell key={Index}>
                                    <TextInput
                                      name={u.unitValue}
                                      type="number"
                                      min="1"
                                      autoComplete="off"
                                      required
                                      value={row[u.unitValue] || ""}
                                      onChange={(e) =>
                                        handleGOBInputChange(
                                          index,
                                          u.unitValue,
                                          e.target.value
                                        )
                                      }
                                    />
                                  </Table.Cell>
                                ))}
                                <Table.Cell>
                                  <IoMdClose
                                    size={24}
                                    style={{ color: "red", cursor: "pointer" }}
                                    onClick={() => handleDeleteGOBRow(index)}
                                  />
                                </Table.Cell>
                              </Table.Row>
                            ))}
                          </Table.Body>
                        </Table>
                      </div>
                      <br />
                      <div className="flex justify-center gap-4">
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={handleAddGOBRow}
                        >
                          {"Add "}
                        </Button>
                      </div>
                      <br />
                    </>
                  ) : null}
                </>
              ) : null}

              <div className="flex justify-center gap-4">
                <Button
                  style={{ backgroundColor: "#FF8A27" }}
                  type="button"
                  onClick={addincentive}
                >
                  {"Submit"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Incentivecreation;
