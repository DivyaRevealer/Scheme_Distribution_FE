import React, { useState, useEffect } from "react";
import {
  Checkbox,
  Label,
  TextInput,
  Select,
  Radio,
  Button,
  Table,
} from "flowbite-react";
import "flowbite/dist/flowbite.css";
import axios from "axios";
import { IoMdClose } from "react-icons/io";
import Multiselect from "multiselect-react-dropdown";

import Swal from "sweetalert2";
import { useNavigate, useSearchParams } from "react-router-dom";
import { SiD } from "react-icons/si";

export const Incentivetermsconditon = () => {
    const [selectedOptions, setSelectedOptions] = useState([]);
  const [category, setcategory] = useState("");
  const [modelcategory, setModelcategory] =useState("");
  const [Model, setModel] = useState({});
  const [ModelGroup, setModelGroup] = useState({});
  const [model, setmodel] = useState("");
  const [noneSelected, setNoneSelected] = useState(false);
  const [selectedcheckcount, setSelectedCheckcount] = useState("");
  const [decodedConditions, setDecodedConditions] = useState([]);

  const [exclusive_modal_id, setExclusive_modal_id] = useState("");
  const [finalcondition, setfinalcondition] = useState("");
  const [Targetprev , setTargetprev] = useState(false);
  const [targetdataget, setTargetdata] = useState({});
  
  
  
  
  const [Input, setInput] = useState({
    sellin_sellout: "",
    //imei: "",
    exclusiveflag: "",
    exclusive_modal_id: "",
    model: "",
    final_condition: "",
    growth_rate: "",
    p1from: "",
    p1to: "",
    p2from: "",
    p2to: "",
    condition: "",
    multivalidate : "no",
    /*oecoutlet:"",
    /cutoffdate: "",
    osmtype:"",
    maxamount:"",
    oecp1from: "",
    oecp1to: "",
    oecp2from: "",
    oecp2to: "",
    oeccondition: "",*/   
    growthrateon :"employee",
    categorymodelid: "",
  });

  
  const [Selectedimei, setSelectedimei] = useState("applicable");
  const [Selectedosmtype ,setSelectedosmtype] = useState("");
  const [Selectedoecoutlet, setSelectedoecoutlet] = useState("");
  const [term, setTerm] = useState({});
  const [searchParams] = useSearchParams();
  const incentivemasterid = searchParams.get("id");
  console.log(incentivemasterid);
  const schemePeriodId = searchParams.get("schemePeriodId");
  console.log(schemePeriodId);

  const [targets, setTargets] = useState([]);
  const [targetachs, setTargetachs] = useState([]);
  const navigate = useNavigate();
  const [Prenoneflag, setPrenoneflag] = useState();
  const [Finalload, setFinalload] = useState(true);
  const [showgrouping, setshowgrouping] = useState(false);
  const [TargetData, setTargetData] = useState([]);
  const options = [
    { name: "Sell-In Vs Sell-Out", id: "sellInVsSellOut" },
    { name: "Growth Rate", id: "growthRate" },
    { name: "Target", id: "target" },
   // { name: "IMEI Active Verification", id: "imeiActiveVerification" },
    { name: "Exclusive of Model / Series", id: "exclusiveOfModelSeries" },
    //{ name: "OEC Count", id: "oecCount" },
    { name: "Maximum Reward Amount", id: "maximamRewardamount" },
   // { name: "OSM Type", id: "osmType" },
    { name: "Single / Multiple OEC Outlet", id: "oecOutlet" },
    { name: "OEC Joining date cut-off", id: "oecJoininddate" },
    { name: "Salary MBC", id: "Salary MBC" },

  ];

  const filteredOptions = options
  .filter((option) => 
    selectedOptions.includes(option.name) && option.name !== "Exclusive of Model / Series"
  )
  .map((option) => ({ name: option.name, id: option.id }));
  
  

  const generateId = () => Math.random().toString(36).substr(2, 9);

  const [rows, setRows] = useState([{ id: generateId(), selected: [] }]);

  // Handle change in multi-select
  const handleSelectChange = (selectedList, selectedItem, index) => {
    const updatedRows = [...rows];
    updatedRows[index].selected = selectedList;
    setRows(updatedRows);
    console.log(rows);
  };

  
  const removeRow = (index) => {
    setRows(rows.filter((_, i) => i !== index));
  };

 
  const addRow = () => {
    setRows([...rows, { id: generateId(), selected: [] }]);
  };
  const formatForMultiselect = (conditions) => {
    return conditions.map((group) =>
      group.map((condition) => ({ name: condition }))
    );
  };
  const generateResult = () => {
    const formattedString = rows
      .map(
        (row) => `(  ${row.selected.map((item) => item.name).join(" and ")}  ) `
      )
      .join(" or ");

    // setfinalcondition(formattedString);
    return formattedString;
  };

  useEffect(() => {
    fetchTerms();
    fetchmodel();
    fetchmodelGroup();
    fetchtarget();
    setTimeout(() => setFinalload(false), 3000);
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
  const decodeFinalCondition = (finalCondition) => {
    console.log("decodefinal");

    let decodedConditions;

    if (finalCondition.includes("or")) {
    
      const orSplit = finalCondition.split(/or/).map((item) => item.trim());

      decodedConditions = orSplit.map((condition) =>
        condition
          .split(/and/)
          .map((item) => item.replace(/[()]/g, "").trim())
          .filter((item) => item.length > 0)
      );
    } else {
     
      decodedConditions = [
        finalCondition
          .split(/and/)
          .map((item) => item.replace(/[()]/g, "").trim())
          .filter((item) => item.length > 0),
      ];
    }

    console.log(decodedConditions);
    setDecodedConditions(decodedConditions);
    return decodedConditions;
  };
  const fetchtarget = async () => {
    try {
      
      const response = await axios.get("/employeetarget/");
      //const targetData = response.data;
      console.log("response------------"+JSON.stringify(response.data))
      response.data.forEach(target => {
        console.log("target.scheme_period:", target.scheme_period);
      });
      console.log("schemePeriodId----------- "+schemePeriodId)
      const targetData = response.data.filter(target => target.scheme_period === schemePeriodId);
      console.log("targetData---------"+JSON.stringify(targetData))      
      setTargetdata(targetData);
      console.log(targetdataget);
    } catch (error) {
      console.error("Error fetching Target data:", error);
    }
  };
  const fetchTerms = async () => {
    try {
      const response = await axios.get(
        `/incentive_terms_and_conditions?incentivemasterid=${incentivemasterid}`
      );
      const finTerm = response.data;
      console.log(finTerm.message);
      if (finTerm.message !== "No such record") {
      console.log(typeof finTerm.exclusive_flag);
      if (finTerm.checked === "none") {
        setNoneSelected(true);
        setPrenoneflag(true);        
      }
      setSelectedOptions(finTerm.checked);
      console.log(selectedOptions);
      setcategory(finTerm.exclusive_flag);
      setModelcategory(finTerm.gr_model_type);
      
      
      const sellInPcsData = finTerm.target_type
        ? finTerm.target_type.map((model, index) => ({
            targetach: finTerm.target_ach[index]?.toString() || "0",
            target: finTerm.target_type[index]?.toString() || "0",
          }))
        : [];
      
      setTrows(sellInPcsData);
      sellInPcsData ? setTargetprev(true) : setTargetprev(false) ;
      const updatedTargets = sellInPcsData.map((row) => row.target);
      const updatedTargetachs = sellInPcsData.map((row) => row.targetach);
  
      setTargets(updatedTargets);
      setTargetachs(updatedTargetachs);
    // setTargets(targetget);
    // setTargetachs(targetachget);
     setSelectedosmtype(finTerm.osm_type);
     setSelectedoecoutlet(finTerm.single_multiple_oecoutlet);
     console.log(finTerm);
     if ( finTerm.growth_rate !== null){
      setInput({
        sellin_sellout: finTerm.sellin_sellout,
        model: finTerm.exclude_model_id,
        final_condition: finTerm.final_condition,
        multivalidate: finTerm.validate_multiple_flag,
        growthrateon: finTerm.growth_rate_on,
        growth_rate: finTerm.growth_rate,
        p1from: finTerm.growth_rate.p1from,
        p1to: finTerm.growth_rate.p1to,
        p2from: finTerm.growth_rate.p2from,
        p2to: finTerm.growth_rate.p2to,
        condition: finTerm.growth_rate.condition,   
        categorymodelid: finTerm.gr_model_id,        
      });
      console.log(Input.multivalidate);
    }
    else{
      setInput({
        sellin_sellout: finTerm.sellin_sellout,
        model: finTerm.exclude_model_id,
        final_condition: finTerm.final_condition,       
      });
    }
      console.log(Input);
      console.log(finTerm.final_condition);
      if (finTerm.checked === "none") {       
        setshowgrouping(false);
      }
      else{
        setshowgrouping(true);
      }   
      
      const decodedConditions = decodeFinalCondition(finTerm.final_condition);
      const formattedConditions = formatForMultiselect(decodedConditions);
      const initialRows = formattedConditions.map((conditionGroup) => ({
        selected: conditionGroup,
      }));
      setRows(initialRows);

      
      console.log(Trows);
    }
    } catch (error) {
      console.error("Error fetching terms data:", error);
    }
  };
  const fetchmodelGroup = async () => {
    try {
      const response = await axios.get("/modelgroup/");
      const ModelGroupData = response.data;
      setModelGroup(ModelGroupData);
      console.log(ModelGroupData);
    } catch (error) {
      console.error("Error fetching Model data:", error);
    }
  };

  
  
  //const [isexclusiveenable, setIseclusiveenable] = useState(true);
  const handleCheckboxChange = (e) => {
    const { id, checked } = e.target;
    const optionText = e.target.nextSibling.textContent;  
    console.log(optionText);
    
        if (id === "none") {
          if(checked){
            setNoneSelected(true);
            setSelectedOptions(["none"]);
          } else {
            setNoneSelected(false);            
            console.log(Prenoneflag);
            if (!Prenoneflag){
            console.log(Prenoneflag);
            window.location.reload();
            }
            setSelectedOptions([]);        
          }
        } 
        else {                 
          if (noneSelected && !checked) {          
            return;
          }    
        /*  const isExclusiveEnabled = selectedOptions.some(option => 
            ["Sell-In Vs Sell-Out", "Growth Rate", "Target"].includes(option)
          );
          if (isExclusiveEnabled) {
            setIseclusiveenable(false); 
          } else {
            setIseclusiveenable(true);   
          }*/
          setSelectedOptions((prevSelectedOptions) =>
            checked
              ? [...prevSelectedOptions, optionText]
              : prevSelectedOptions.filter((option) => option !== optionText)          
          );
        
          console.log(selectedcheckcount);     
    }

    console.log(selectedOptions);
  };

  const [Trows, setTrows] = useState([{ target: "", targetach: "" }]); // for target model

  const handleTInputChange = (index, field, value) => {
    // Update the Trows state
    const newRows = Trows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setTrows(newRows);

    // Update targets and targetachs arrays
    const updatedTargets = newRows.map((row) => row.target);
    const updatedTargetachs = newRows.map((row) => row.targetach);

    setTargets(updatedTargets);
    setTargetachs(updatedTargetachs);
    console.log(targets);
  };

  const handleDeleteTRow = (index) => {

    if (Trows.length === 1) {
      Swal.fire({
        icon: "error",
        title: "Cannot delete the last row...",
        text: "Cannot delete the last row.",
        type: "error",
        timer: 3000,
        showConfirmButton: true,
      });
      return;
    }
  
    const newRows = Trows.filter((row, i) => i !== index);
    setTrows(newRows);
   
    const updatedTargets = newRows.map((row) => row.target);
    const updatedTargetachs = newRows.map((row) => row.targetach);
  
    setTargets(updatedTargets);
    setTargetachs(updatedTargetachs);
  
  };
  const handleAddTRow = () => {
    setTrows([...Trows, { target: "", targetach: "" }]);
  };
  const ontChangeValue = (e) => {
    setInput({ ...Input, [e.target.name]: e.target.value });
    console.log(Input);
  };

 /* const addtermscondition = async () => {
    let hasErrors = false;
    let errorMessages = [];


    for (let i = 0; i < selectedOptions.length; i++) {
      const selectedOption = selectedOptions[i];
    // const fields = checkboxToFieldMap[selectedOption];
      console.log(selectedOption);
      console.log("Targets:", targets);
      console.log("Target Achievements:", targetachs);
      if ( selectedOption == 'Sell-In Vs Sell-Out'){
        if (Input.sellin_sellout === "") {
          hasErrors = true;
          errorMessages.push("Sell-In Vs Sell-Out value empty select any option.");
        }
        } 
        else if(selectedOption == 'Growth Rate' )
        {
          if (Input.p1from === 0 || Input.p1to === 0 || Input.p2from === 0 || Input.p2to === 0 || Input.condition === "Select an option" || Input.condition === "" 
            || Input.p1from === "" || Input.p1to === "" || Input.p2from === "" || Input.p2to === "") {
            hasErrors = true;
            errorMessages.push("Growth Rate fields cannot be zero or empty.");
          }
        }
        else if(selectedOption == 'Target' ){
          targets.map((target, index) => {
            if (!target || target.trim() === '') {
              hasErrors = true;
              errorMessages.push(`Target row ${index + 1} cannot have empty fields.`);
            }
          });
        
          // Validate the targetachs array
          targetachs.map((targetach, index) => {
            if (!targetach || targetach.trim() === '') {
              hasErrors = true;
              errorMessages.push(`Target Achievement row ${index + 1} cannot have empty fields.`);
            }
          
          });
          
    
          if (targets.length === 0 ) {

            hasErrors = true;
            errorMessages.push("Target Type cannot be empty.");
          }
          if (targetachs.length === 0 ) {
            hasErrors = true;
            errorMessages.push("Target Achievements cannot be empty.");
          }
        }
      /* else if(selectedOption == 'IMEI Active Verification'){
          if (Selectedimei === "") {
            hasErrors = true;
            errorMessages.push("IMEI Active Verification value cannot be empty.");
          }
        }*/
         /* else if(selectedOption == 'OEC Count' )
            {
              if (Input.oecp1from === 0 || Input.oecp1to === 0 || Input.oecp2from === 0 || Input.oecp2to === 0 || Input.oeccondition === "Select an option" || Input.oeccondition === ""
                 || Input.oecp1from === "" || Input.oecp1to === "" || Input.oecp2from === "" || Input.oecp2to === "") {
                hasErrors = true;
                errorMessages.push("OEC Count fields cannot be zero or empty.");
              }
            }
        else if(selectedOption == 'Exclusive of Model / Series'){
          if (Input.model === "" || category === "") {
            hasErrors = true;
            errorMessages.push("Exclusive of Model / Series fields cannot be empty.");
          }
        }
        /*else if(selectedOption == 'Maximum Reward Amount'){
          if (Input.maxamount === 0 || Input.maxamount === "") {
            hasErrors = true;
            errorMessages.push("Maximum Reward Amount fields cannot be empty.");
          }
        }
        else if(selectedOption == 'OSM Type'){   
          console.log(Selectedosmtype)   ;
          if ( Selectedosmtype === "" ) {
            hasErrors = true;
            errorMessages.push("OSM Type fields cannot be empty.");
          }
        }
        else if(selectedOption == 'OEC Joining date cut-off'){   
          console.log(Selectedosmtype)   ;
          if ( Input.cutoffdate === "" ) {
            hasErrors = true;
            errorMessages.push("OEC Joining date cut-off fields cannot be empty.");
          }
        }
        else if(selectedOption == 'Single / Multiple OEC Outlet'){   
          console.log(Selectedosmtype)   ;
          if ( Selectedoecoutlet === "" ) {
            hasErrors = true;
            errorMessages.push("Single / Multiple OEC Outlet fields cannot be empty.");
          }
        } */
    //  };
  
  /*  if (hasErrors) {
      Swal.fire({
        icon: "error",
        title: "Validation Error",
        text: errorMessages.join(" "),
        type: "error",
        timer: 3000,
        showConfirmButton: true,
      });
      return;
    }
    else{
      let checked_array = [];
      checked_array = selectedOptions;
      let exclusiveflag = category;
      let growth_rate_array = {
        p1from: Input.p1from,
        p1to: Input.p1to,
        p2from: Input.p2from,
        p2to: Input.p2to,
        condition: Input.condition,
      };
      let oec_array = {
        oecp1from: Input.oecp1from,
        oecp1to: Input.oecp1to,
        oecp2from: Input.oecp2from,
        oecp2to: Input.oecp2to,
        oeccondition: Input.oeccondition,
      }       
      if (noneSelected == false) {
        checked_array = selectedOptions;
        let final_condition;
        if (selectedOptions.length === 1) {
            final_condition = selectedOptions[0]; 
        } else {
            final_condition = generateResult();  
            
            const emptyBracesPattern = /\(\s*\)/g;  

            if (emptyBracesPattern.test(final_condition)) {
                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: "Final condition cannot br empty",
                    type: "error",
                    timer: 3000,
                    showConfirmButton: true,
                });
                return;
            }
        }
          try {
            const res = await axios.post(`/incentive_terms_and_conditions/`, {
              incentivemasterid: incentivemasterid,
              checked: checked_array,
              growth_rate: growth_rate_array,
              oec_count: oec_array,
              //max_reward_amt: Input.maxamount,
              //osm_type: Selectedosmtype,
              //oec_joining_cutoff: Input.cutoffdate,
              //single_multiple_oecoutlet: Selectedoecoutlet,              
              target_type: targets,
              target_ach: targetachs,
              sellin_sellout: Input.sellin_sellout,
              exclusiveflag,
              exclusive_model_id: Input.model,
              none_flag: "false",
              final_condition: generateResult(),  
            });
          
            if (res.data.success === 1) {  
              Swal.fire({
                icon: "success",
                text: res.data.message,
                type: "success",
                timer: 2000,
                showConfirmButton: false,
              });
          
              setTimeout(() => {
                navigate(`/incentive`);
              }, 2000);
            } else if (res.data.success === 2) {  
              Swal.fire({
                icon: "error",
                text: "SchemeName already exists...",
                type: "error",
                timer: 2000,
                showConfirmButton: false,
              });
            } else {
              Swal.fire({
                icon: "info",
                text: res.data.message,
                type: "info",
                timer: 2000,
                showConfirmButton: false,
              });
          
              setTimeout(() => {
                navigate(`/incentive`);
              }, 2000);
            }
          } catch (error) {
            console.error(error); // Log the error to help with debugging
          }
          
      } else {
        try {
          const res = await axios 
            .post(`/incentive_terms_and_conditions/`, {
              incentivemasterid: incentivemasterid,
              checked: "none",
              growthrate: growth_rate_array,
              targettype: targets,
              targetach: targetachs,
              sellinsellout: Input.sellin_sellout,
              // imei: Selectedimei,
              exclusiveflag,
              exclusive_model_id: Input.model,
              none_flag: "true",
              final_condition: finalcondition,
              
            })
            if (res.data.success === 1) {  
              Swal.fire({
                icon: "success",
                text: res.data.message,
                type: "success",
                timer: 2000,
                showConfirmButton: false,
              });
          
              setTimeout(() => {
                navigate(`/incentive`);
              }, 2000);
            } else if (res.data.success === 2) {  
              Swal.fire({
                icon: "error",
                text: "SchemeName already exists...",
                type: "error",
                timer: 2000,
                showConfirmButton: false,
              });
            } else {
              Swal.fire({
                icon: "info",
                text: res.data.message,
                type: "info",
                timer: 2000,
                showConfirmButton: false,
              });
          
              setTimeout(() => {
                navigate(`/incentive`);
              }, 2000);
            }
             
        } catch (error) {
          throw error;
        }
      }
    }
    /* else
        {
            Swal.fire({
                icon: "error",
                text: "Please fill the all fields...",
                type: "error",
                timer: 2000,
                showConfirmButton: false,
            });
        }*/
  
  //}; */
  const addtermscondition = () => {
    let hasErrors = false;
    let errorMessages = [];

    console.log(selectedOptions);
    let targettypesend = [];
    let targetachsend = [];
    let growtharraysend = {};
    let oecarraysend = {};
    if (selectedOptions.length == 0 ){
      hasErrors = true;
      errorMessages.push("Check box cannot be Empty");
    }
    if (selectedOptions.length == 1 && selectedOptions[0] == 'Exclusive of Model / Series'){
      hasErrors = true;
      errorMessages.push("Exclusive of Model / Series alone cannot be checked");
    }
    else{
    // Validate that all selected checkboxes have corresponding input fields filled
      for (let i = 0; i < selectedOptions.length; i++) {
          const selectedOption = selectedOptions[i];
          // const fields = checkboxToFieldMap[selectedOption];
          // console.log(selectedOption);
          // console.log("Targets:", targets);
          // console.log("Target Achievements:", targetachs);
          if (selectedOption == 'Sell-In Vs Sell-Out') {
            if (Input.sellin_sellout === "") {
              hasErrors = true;
              errorMessages.push("Sell-In Vs Sell-Out value empty select any option.");
            }
          }     
        else if (selectedOption == 'Growth Rate') {
            
            if (Input.p1from === 0 || Input.p1to === 0 || Input.p2from === 0 || Input.p2to === 0 || Input.condition === "Select an option" ||
              Input.condition === "" || Input.p1from === "" || Input.p1to === "" || Input.p2from === "" || Input.p2to === ""  ) {
              hasErrors = true;
              errorMessages.push("Growth Rate fields cannot be zero or empty.");
            }
            if (!Input.p1from || !Input.p1to  || !Input.p2from === 0 || !Input.p2to  || !Input.condition ) {
          //  else if (Input.p1from <= Input.p1to ){
              hasErrors = true;
              errorMessages.push("Growth Rate fields cannot be zero or empty 2.");
            }
            if ( Input.p2from >= Input.p2to || Input.p1from >= Input.p1to){
              hasErrors = true;
              errorMessages.push("From Dates should be earlier than to Dates");
            }
            if ( Input.multivalidate == 0 || !Input.multivalidate)
            {
              hasErrors = true;
              errorMessages.push("Must check Validate Multiple Input");
            }

            if (!Input.growthrateon || Input.growthrateon =="" || Input.growthrateon == undefined)
              {
                hasErrors = true;
                errorMessages.push("Must growth rate on Input");
              }
            if (!modelcategory) 
              {
                hasErrors = true;
                errorMessages.push("Must select model type");
              }
            if (modelcategory != "All"){
              if (!Input.categorymodelid)
                {
                hasErrors = true;
                errorMessages.push("Must select any model/model group");
              }
            }
            let growth_rate_array = {
              p1from: Input.p1from,
              p1to: Input.p1to,
              p2from: Input.p2from,
              p2to: Input.p2to,
              condition: Input.condition,
            };
            growtharraysend = growth_rate_array;
        // }
          }
        
          else if (selectedOption == 'Target') {
            targets.map((target, index) => {
              if (!target || target.trim() === '') {
                hasErrors = true;
                errorMessages.push(`Target row ${index + 1} cannot have empty fields.`);
              }
            });
          

            // Validate the targetachs array
            targetachs.map((targetach, index) => {
              if (!targetach || targetach.trim() === '') {
                hasErrors = true;
                errorMessages.push(`Target Achievement row ${index + 1} cannot have empty fields.`);
              }

            });
            


            if (targets.length === 0) {

              hasErrors = true;
              errorMessages.push("Target Type cannot be empty.");
            }
            if (targetachs.length === 0) {
              hasErrors = true;
              errorMessages.push("Target Achievements cannot be empty.");
            }
            targettypesend = targets;
            targetachsend = targetachs;
          }
          /* else if(selectedOption == 'IMEI Active Verification'){
            if (Selectedimei === "") {
              hasErrors = true;
              errorMessages.push("IMEI Active Verification value cannot be empty.");
            }
          }
            else if(selectedOption == 'OEC Count' )
                {
                  if (!Input.oecp1from && Input.oecp1from !== 0 || !Input.oecp1to && Input.oecp1to !== 0 || 
                    !Input.oecp2from && Input.oecp2from !== 0 || !Input.oecp2to && Input.oecp2to !== 0 || 
                    !Input.oeccondition || Input.oeccondition === "Select an option") {
                  hasErrors = true;
                  errorMessages.push("OEC fields cannot be zero or empty.");
                }
                    if ( Input.oecp2from >= Input.oecp2to || Input.oecp1from >= Input.oecp1to){
                      hasErrors = true;
                      errorMessages.push("OEC fields cannot be zero or empty.");
                    }
                    
                    let oec_array = {
                      oecp1from: Input.oecp1from,
                      oecp1to: Input.oecp1to,
                      oecp2from: Input.oecp2from,
                      oecp2to: Input.oecp2to,
                      oeccondition: Input.oeccondition,
                    };
                      oecarraysend = oec_array;
                }*/
          else if (selectedOption == 'Exclusive of Model / Series') {
            if (!Input.model || Input.model === 0 || category === "") {
              hasErrors = true;
              errorMessages.push("Exclusive of Model / Series fields cannot be empty.");
            }
          }
        
        };
      }
    // If there are errors, show alert and return
    if (hasErrors) {
      Swal.fire({
        icon: "error",
        title: "Validation Error",
        text: errorMessages.join(" "),
        type: "error",
        timer: 3000,
        showConfirmButton: true,
      });
      return;
    }
    else {

      let checked_array = [];
      checked_array = selectedOptions;
      console.log(checked_array);
      let exclusiveflag = category;     
      const allOptions = [
        "Sell-In Vs Sell-Out",
        "Growth Rate",
        "Target",
        "Exclusive of Model / Series",
       // "OEC Count"
      ];
      
      const uncheckedOptions = allOptions.filter(option => !selectedOptions.includes(option));
      
      uncheckedOptions.forEach(option => {
        switch (option) {
          case "Sell-In Vs Sell-Out":
            Input.sellin_sellout = "";
            break;
  
          case "Growth Rate":
            let growth_rate_array = null;
             growtharraysend = growth_rate_array;
           
            break;
  
          case "Target":

          targettypesend = [];
          targetachsend = [];
            break;
  
          case "Exclusive of Model / Series":
            exclusiveflag = "";
            Input.model = "";
            break;
  
          default:
            break;
        }
      });
  

      if (noneSelected == false) {
       
        checked_array = selectedOptions;
        let final_condition;
        if (selectedOptions.length === 1) {
            final_condition = selectedOptions[0]; 
        }
        else if(selectedOptions.length == 2 && selectedOptions.includes("Exclusive of Model / Series"))
        {
          final_condition = selectedOptions.filter(option => option !== "Exclusive of Model / Series")[0] ;
        }
        else {
            final_condition = generateResult();  
            
            const emptyBracesPattern = /\(\s*\)/g;  

            if (emptyBracesPattern.test(final_condition)) {
                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: "Final condition cannot br empty",
                    type: "error",
                    timer: 3000,
                    showConfirmButton: true,
                });
                return;
            }
        }
        try {
          axios
            .post(`/incentive_terms_and_conditions/`, {
              incentivemasterid: incentivemasterid,
              checked: checked_array,
              //growth_rate: growth_rate_array,
              //target_type: targets,
              //target_ach: targetachs,
              
              growth_rate: growtharraysend,
              validatemultipleflag : Input.multivalidate,
              growthrateon :Input.growthrateon, 
              gr_model_id : Input.categorymodelid,
              gr_model_type: modelcategory,
              target_type: targettypesend,
              target_ach: targetachsend,
              sellin_sellout: Input.sellin_sellout,
              //imei: Selectedimei,
              exclusiveflag,
              exclusive_model_id: Input.model,
              none_flag: "false",
              final_condition: final_condition,
            })
            .then((res) => {                      
               if (res.data.success === 1) {  
              Swal.fire({
                icon: "success",
                text: res.data.message,
                type: "success",
                timer: 2000,
                showConfirmButton: false,
              });
          
              setTimeout(() => {
                navigate(`/incentive`);
              }, 2000);
            }else if (res.data.success === 2) {
                Swal.fire({
                  icon: "error",
                  text: "SchemeName already exists...",
                  type: "error",
                  timer: 2000,
                  showConfirmButton: false,
                });
              } else {
                Swal.fire({
                  icon: "info",
                  text: res.data.message,
                  type: "message",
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
        try {
          axios
            .post(`/incentive_terms_and_conditions/`, {
              incentivemasterid: incentivemasterid,
              checked: "none",
              //oec_count: oecarraysend,
              growth_rate: growtharraysend,
              validatemultipleflag : Input.multivalidate,
              growthrateon :Input.growthrateon ,
              target_type: targettypesend,
              target_ach: targetachsend,
              sellinsellout: Input.sellin_sellout,           
              exclusiveflag,
              exclusive_model_id: Input.model,
              none_flag: "true",
              final_condition: finalcondition,
            })
            .then((res) => {
              console.log(res);    
              if (res.data.success === 1) {
                Swal.fire({
                  icon: "success",
                  text: res.data.message,
                  type: "success",
                  timer: 2000,
                  showConfirmButton: false,
                });

                setTimeout(() => {
                  navigate(`/incentive`);
                }, 2000);
              } else if (res.data.success === 2) {
                Swal.fire({
                  icon: "error",
                  text: "SchemeName already exists...",
                  type: "error",
                  timer: 2000,
                  showConfirmButton: false,
                });
              } else {
                Swal.fire({
                  icon: "error",
                  text: res.data.message,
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
  };
  const handleimeiRadioChange = (event) => {
    setSelectedimei(event.target.value);
    console.log(Selectedimei);
  };
  const handleosmtypechange = (event) => {
    setSelectedosmtype(event.target.value);
    console.log(Selectedosmtype);
    }
  const handleoecoutletRadioChange = (event) => {
      setSelectedoecoutlet(event.target.value);
      console.log(Selectedosmtype);
      }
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
    <div className="p-4">
      <div className="p-4 rounded-lg dark:border-gray-700 overflow-x-auto mt-14">
        <div className="p-4 rounded-lg shadow bg-white">
          <div className="space-y-6">
            <h3 className="text-xl font-medium text-gray-900 dark:text-white">
              Incentive - Terms and Conditions 
            </h3>
        
            <div className="flex gap-4 items-center justify-center mb-4">
              <div className="w-1/2">
                <div className="mb-2 block">
                  <Label
                    htmlFor="checkboxGroup"
                    value="Choose Terms and Conditions"
                  />
                </div>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="sellInVsSellOut"
                      onChange={handleCheckboxChange}
                      checked={selectedOptions.includes("Sell-In Vs Sell-Out")}
                      disabled={noneSelected} // Disable if "None" is selected
                    />
                    <Label htmlFor="sellInVsSellOut">Sell-In Vs Sell-Out</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="growthRate"
                      checked={selectedOptions.includes("Growth Rate")}
                      onChange={handleCheckboxChange}
                      disabled={noneSelected}
                    />
                    <Label htmlFor="growthRate">Growth Rate</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="target"
                      checked={selectedOptions.includes("Target")}
                      onChange={handleCheckboxChange}
                      disabled={noneSelected}
                    />
                    <Label htmlFor="target">Target</Label>
                  </div>
                {/*  <div className="flex items-center gap-2">
                    <Checkbox
                      id="imeiActiveVerification"
                      checked={selectedOptions.includes(
                        "IMEI Active Verification"
                      )}
                      onChange={handleCheckboxChange}
                      disabled={noneSelected}
                    />
                    <Label htmlFor="imeiActiveVerification">
                      IMEI Active Verification
                    </Label>
                  </div> 
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="oecCount"
                      onChange={handleCheckboxChange}
                      checked={selectedOptions.includes(
                        "OEC Count"
                      )}
                      disabled={noneSelected}
                    />
                    <Label htmlFor="exclusiveOfModel">
                     OEC Count
                    </Label>
                  </div>*/}
                  {/*<div className="flex items-center gap-2">
                    <Checkbox
                      id="maximamRewardamount"
                      onChange={handleCheckboxChange}
                      checked={selectedOptions.includes(
                        "Maximum Reward Amount"
                      )}
                      disabled={noneSelected}
                    />
                    <Label htmlFor="exclusiveOfModel">
                    Maximum Reward Amount
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="osmType"
                      onChange={handleCheckboxChange}
                      checked={selectedOptions.includes(
                        "OSM Type"
                      )}
                      disabled={noneSelected}
                    />
                    <Label htmlFor="exclusiveOfModel">
                    OSM Type
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="oecJoininddate"
                      onChange={handleCheckboxChange}
                      checked={selectedOptions.includes(
                        "OEC Joining date cut-off"
                      )}
                      disabled={noneSelected}
                    />
                    <Label htmlFor="exclusiveOfModel">
                    OEC Joining date cut-off
                    </Label>
                  </div>
                 
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="oecOutlet"
                      onChange={handleCheckboxChange}
                      checked={selectedOptions.includes(
                        "Single / Multiple OEC Outlet"
                      )}
                      disabled={noneSelected}
                    />
                    <Label htmlFor="exclusiveOfModel">
                    Single / Multiple OEC Outlet
                    </Label>
                  </div>*/}
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="exclusiveOfModel"
                      onChange={handleCheckboxChange}
                      checked={selectedOptions.includes(
                        "Exclusive of Model / Series"
                      )}
                      disabled={noneSelected}
                     // disabled={!isexclusiveenable}                      
                    /> 
                    <Label htmlFor="exclusiveOfModel">
                      Exclusive of Model / Series
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="salarymbc"
                      onChange={handleCheckboxChange}
                      checked={selectedOptions.includes(
                        "Salary MBC"
                      )}
                      disabled={noneSelected}
                     // disabled={!isexclusiveenable}                      
                    /> 
                    <Label htmlFor="salarymbc">
                    Salary MBC
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="none"
                      checked={selectedOptions.includes("none")}
                      // checked={noneSelected}
                      onChange={handleCheckboxChange}
                     
                    />
                    <Label htmlFor="none">None</Label>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4">
              {selectedOptions.includes("Sell-In Vs Sell-Out") && (
                <div className="overflow-x-auto mt-4">
                  <h5 className="text-l font-bold text-gray-900 dark:text-white">
                    Sell-In Vs Sell-Out
                  </h5>
                  <br />
                  <div className="flex gap-4 mt-2 ms-9">
                    <div className="w-1/2">
                      <Select
                        id="type"
                        name="sellin_sellout"
                        value={Input.sellin_sellout}
                        onChange={(e) => ontChangeValue(e)}
                        required
                      >
                        <option value="" >Select an option</option>
                        <option>{"Sell-In Less Than or Equal to Sell-Out (<=) "}</option>
                        <option>{"Sell-In Greater Than or Equal to Sell-Out (>=) "}</option>
                        <option>{"Sell-In Less Than Sell-Out (<) "}</option>
                        <option>{"Sell-In Greater Than Sell-Out (>) "}</option>
                        <option>{"Sell-Out Less Than or Equal to Sell-In (<=) "}</option>
                        <option>{"Sell-Out Greater Than or Equal to Sell-In (>=) "}</option>
                        <option>{"Sell-Out Less Than Sell-In (<) "}</option>
                        <option>{"Sell-Out Greater Than Sell-In (>) "}</option>
                      </Select>
                    </div>
                  </div>
                </div>
              )}
              {selectedOptions.includes("Growth Rate") && (
                <div className="overflow-x-auto mt-4">
                  <br />
                  <hr className="border-green-500" />
                  <br />
                  <h4 className="text-l font-bold text-gray-900 dark:text-white">
                    Growth Rate
                  </h4>
                  <div className="flex gap-4 mt-2 ms-9">
  {/* Period Label */}
  <div className="w-1/5">
    <br />
    <div className="mb-2 block">
     
    </div>
  </div>

  {/* Multiple OEC Only Radio Inputs */}
  <div className="w-1/2">
    <div className="mb-2 block">
    <Label htmlFor="password" value="Multiple OEC Only" />
    </div>
    <div className="flex items-center gap-4 rounded-lg border border-gray-300 p-4 bg-gray-50 shadow-sm">
      <div className="flex items-center">
        <input
          type="radio"
          name="multivalidate"
          value="yes"
          defaultChecked={Input.multivalidate === "yes"}
          onChange={(e) => ontChangeValue(e)}
          className="mr-2"
        />
        <label className="text-sm">Yes</label>
      </div>
      <div className="flex items-center">
        <input
          type="radio"
          name="multivalidate"
          value="no"
          defaultChecked={Input.multivalidate === "no"}
          onChange={(e) => ontChangeValue(e)}
          className="mr-2"
        />
        <label className="text-sm">No</label>
      </div>
    </div>
  </div>

  {/* Growth Rate On Radio Inputs */}
  <div className="w-1/2">
    <div className="mb-2 block">
      <Label htmlFor="password" value="Growth Rate On" />
    </div>
    <div className="flex items-center gap-4 rounded-lg border border-gray-300 p-4 bg-gray-50 shadow-sm">
      <div className="flex items-center">
        <input
          type="radio"
          name="growthrateon"
          value="store"
          defaultChecked={Input.growthrateon === "store"}
          onChange={(e) => ontChangeValue(e)}
          className="mr-2"
        />
        <label className="text-sm">Store</label>
      </div>
      <div className="flex items-center">
        <input
          type="radio"
          name="growthrateon"
          value="employee"
          defaultChecked={Input.growthrateon === "employee"}
          onChange={(e) => ontChangeValue(e)}
          className="mr-2"
        />
        <label className="text-sm">Employee</label>
      </div>
    </div>
  </div>
</div>


                 <br/>
                 <div className="flex gap-4 mt-2 ms-9">
                    <div className="w-1/5">
                      <br />
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="Model Type" />
                      </div>
                    </div>
                    <div className="w-1/2 ">
                      <div className="mb-2"></div>
                      <Select
                        id="type"
                        name="modelcategory"
                        value={modelcategory || "All"}
                        onChange={(e) => {
                          const selectedCategory = e.target.value;
                          setModelcategory(selectedCategory);  
                          setInput((prevState) => ({
                            ...prevState,
                            categorymodelid: "",
                          }));
                        }}
                        required
                      >
                        <option value="">Select an option</option>
                        <option>All</option>
                        <option>Single</option>
                        <option>Multiple</option>
                      </Select>
                    </div>
                    <div className="w-1/2">
                    {modelcategory == "Single" ? (
                    <>
                        <div className="mb-2"></div>
                        <Select
                          id="model"
                          name="categorymodelid"
                          required
                          value={Input.categorymodelid}
                          onChange={(e) => ontChangeValue(e)}
                        >
                          <option value="">Select a Model</option>
                          {Model &&
                            Model.map((Model, index) => (
                              <option
                                key={Model.model_id}
                                value={Model.model_id}
                              >
                                {Model.model_name}
                              </option>
                            ))}
                        </Select>
                    
                      </> 
                    
                  ) : null}
                  {modelcategory == "Multiple" ? (
                   <>                  
                     
                        <div className="mb-2"></div>
                        <Select
                          id="model"
                          name="categorymodelid"
                          required
                          value={Input.categorymodelid}
                          onChange={(e) => ontChangeValue(e)}
                        >
                          <option value= "">Select a Model Group</option>
                          {ModelGroup &&
                            ModelGroup.map((Model, index) => (
                              <option
                                key={Model.model_group_id}
                                value={Model.model_group_id}
                              >
                                {Model.model_group_name}
                              </option>
                            ))}
                        </Select>
                     
                      </>
                  ) : null}
                    </div>
                  </div>

                 
                  <div className="flex gap-4 mt-2 ms-9">
                    <div className="w-1/5">
                      <br />
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="Period 1" />
                      </div>
                    </div>
                    <div className="w-1/2">
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="From Date" />
                      </div>
                      <TextInput
                        name="p1from"
                        type="date"
                        defaultValue={Input.p1from}
                        onChange={(e) => ontChangeValue(e)}
                        required
                      />
                    </div>
                    <div className="w-1/2">
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="To Date" />
                      </div>
                      <TextInput
                        name="p1to"
                        defaultValue={Input.p1to}
                        type="date"
                        onChange={(e) => ontChangeValue(e)}
                        required
                      />
                    </div>
                  </div>
                  <br />
                  <div className="flex gap-4 mt-2 ms-9">
                    <div className="w-1/5">
                      <br />
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="Period 2" />
                      </div>
                    </div>
                    <div className="w-1/2">
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="From Date" />
                      </div>
                      <TextInput
                        name="p2from"
                        defaultValue={Input.p2from}
                        type="date"
                        onChange={(e) => ontChangeValue(e)}
                        required
                      />
                    </div>
                    <div className="w-1/2">
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="To Date" />
                      </div>
                      <TextInput
                        name="p2to"
                        defaultValue={Input.p2to}
                        type="date"
                        onChange={(e) => ontChangeValue(e)}
                        required
                      />
                    </div>
                  </div>
                  <br />
                  <div className="flex gap-4 mt-2 ms-9">
                    <div className="w-1/5">
                      <br />
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="Condition" />
                      </div>
                    </div>
                    <div className="w-1/2 ">
                      <div className="mb-2"></div>
                      <Select
                        id="type"
                        name="condition"
                        defaultValue={Input.condition}
                        onChange={(e) => ontChangeValue(e)}
                        required
                      >
                        <option value="" >Select an option</option>
                        <option>{"Less Than or Equal to  (<=) "}</option>
                        <option>{"Greater Than or Equal to  (>=) "}</option>
                        <option>{"Less Than  (<) "}</option>
                        <option>{"Greater Than  (>) "}</option>
                      </Select>
                    </div>
                    <div className="w-1/2"></div>
                  </div>
                </div>
              )}
              {selectedOptions.includes("Target") && (
                <div className="overflow-x-auto mt-4">
                  <hr className="border-green-500" />
                  <br />
                  <h4 className="text-l font-bold text-gray-900 dark:text-white mb-4">
                    Target
                  </h4>
                  <Table hoverable>
                    <Table.Head>
                      <Table.HeadCell>Target Type</Table.HeadCell>
                      <Table.HeadCell>Min Target Ach %</Table.HeadCell>
                      <Table.HeadCell>Delete</Table.HeadCell>
                    </Table.Head>
                    <Table.Body className="divide-y">
                      {Trows.map((row, index) => (
                        <Table.Row
                          key={index}
                          className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                        >
                          <Table.Cell>
                            <Select
                              id="targettype"
                              name="targettype"
                              required
                              value={row.target}
                              onChange={(e) =>
                                handleTInputChange(
                                  index,
                                  "target",
                                  e.target.value
                                )
                              }
                            >
                              <option value="">Select an option</option>
                              {targetdataget.map((item, index) => (
                                <option key={index} value={item.target_list}>
                                  {item.target_list}
                                </option>
                              ))}
                            </Select>
                          </Table.Cell>

                          <Table.Cell>
                            <TextInput
                              name="mintargetach"
                              type="number"
                              min="1"
                              required
                              value={row.targetach}
                              onChange={(e) =>
                                handleTInputChange(
                                  index,
                                  "targetach",
                                  e.target.value
                                )
                              }
                            />
                          </Table.Cell>
                          <Table.Cell>
                            <IoMdClose
                              size={24}
                              style={{
                                color:
                                Trows.length === 1 ? "grey" : "red",
                                cursor:
                                Trows.length === 1
                                    ? "not-allowed"
                                    : "pointer",
                              }}
                              onClick={
                                Trows.length === 1
                                  ? null
                                  : () =>handleDeleteTRow(index)
                              }
                            
                            />
                          </Table.Cell>
                        </Table.Row>
                      ))}
                    </Table.Body>
                  </Table>
                  <br />
                  <div className="flex justify-center gap-4">
                    <Button
                      style={{ backgroundColor: "#FF8A27" }}
                      type="button"
                      onClick={handleAddTRow}
                    >
                      {"Add "}
                    </Button>
                  </div>
                </div>
              )}
              {/*selectedOptions.includes("IMEI Active Verification") && (
                <div className="overflow-x-auto mt-4">
                  <br />
                  <hr className="border-green-500" />
                  <br />
                  <h4 className="text-l font-bold text-gray-900 dark:text-white">
                    IMEI Active Verification
                  </h4>

                  <div className="flex gap-4 mt-2 ms-9">
                    <div className="w-1/2">
                      <div className="flex items-center gap-2">
                        <Radio
                          id="united-state"
                          name="countries"
                          value="applicable"
                          onChange={(e) => handleimeiRadioChange(e)}
                          defaultChecked={
                            Input.imei === "applicable" ? true : false
                          }
                        />
                        <Label htmlFor="united-state">Applicable</Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <Radio
                          id="germany"
                          name="countries"
                          onChange={(e) => handleimeiRadioChange(e)}
                          value="notapplicable"
                          defaultChecked={
                            Input.imei === "notapplicable" ? true : false
                          }
                        />
                        <Label htmlFor="germany">Not Applicable</Label>
                      </div>
                    </div>
                  </div>
                </div>
              )
               {selectedOptions.includes("OEC Count") && (
                <div className="overflow-x-auto mt-4">
                  <br />
                  <hr className="border-green-500" />
                  <br />
                  <h4 className="text-l font-bold text-gray-900 dark:text-white">
                    OEC Count
                  </h4>
                  <div className="flex gap-4 mt-2 ms-9">
                    <div className="w-1/5">
                      <br />
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="Period 1" />
                      </div>
                    </div>
                    <div className="w-1/2">
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="From Date" />
                      </div>
                      <TextInput
                        name="oecp1from"
                        type="date"
                        defaultValue={Input.oecp1from}
                        onChange={(e) => ontChangeValue(e)}
                        required
                      />
                    </div>
                    <div className="w-1/2">
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="To Date" />
                      </div>
                      <TextInput
                        name="oecp1to"
                        defaultValue={Input.oecp1to}
                        type="date"
                        onChange={(e) => ontChangeValue(e)}
                        required
                      />
                    </div>
                      
                    </div>
                    <br />
                    <div className="flex gap-4 mt-2 ms-9">
                    <div className="w-1/5">
                      <br />
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="Period 2" />
                      </div>
                    </div>
                    <div className="w-1/2">
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="From Date" />
                      </div>
                      <TextInput
                        name="oecp2from"
                        type="date"
                        defaultValue={Input.oecp2from}
                        onChange={(e) => ontChangeValue(e)}
                        required
                      />
                    </div>
                    <div className="w-1/2">
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="To Date" />
                      </div>
                      <TextInput
                        name="oecp2to"
                        defaultValue={Input.oecp2to}
                        type="date"
                        onChange={(e) => ontChangeValue(e)}
                        required
                      />
                    </div>
                      
                    </div>
                    <br />
                  <div className="flex gap-4 mt-2 ms-9">
                    <div className="w-1/5">
                      <br />
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="Condition" />
                      </div>
                    </div>
                    <div className="w-1/2 ">
                      <div className="mb-2"></div>
                      <Select
                        id="type"
                        name="oeccondition"
                        defaultValue={Input.oeccondition}
                        onChange={(e) => ontChangeValue(e)}
                        required
                      >
                        <option value="" >Select an option</option>
                        <option>{"Less Than or Equal to  (<=) "}</option>
                        <option>{"Greater Than or Equal to  (>=) "}</option>
                        <option>{"Less Than  (<) "}</option>
                        <option>{"Greater Than  (>) "}</option>
                      </Select>
                    </div>
                    <div className="w-1/2"></div>
                  </div>
                    <div className="w-1/2"></div>
                  </div>
               
              )}*/}
               {selectedOptions.includes("Maximum Reward Amount") && (
                <div className="overflow-x-auto mt-4">
                  <br />
                  <hr className="border-green-500" />
                  <br />
                  <h4 className="text-l font-bold text-gray-900 dark:text-white">
                  Maximum Reward Amount
                  </h4>
                  <div className="flex gap-4 mt-2 ms-9">
                    <div className="w-1/5">
                      <br />
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="Maximam Amount" />
                      </div>
                    </div>
                    <div className="w-1/2 ">
                      <div className="mb-2"></div>
                      <TextInput
                        name="maxamount"
                        type="number"
                        defaultValue={Input.maxamount}
                        onChange={(e) => ontChangeValue(e)}
                        required
                      />
                    </div>
                    <div className="w-1/2"></div>
                  </div>
                    <div className="w-1/2"></div>
                  </div>
               
              )}
               {selectedOptions.includes("OSM Type") && (
                <div className="overflow-x-auto mt-4">
                  <br />
                  <hr className="border-green-500" />
                  <br />
                  <h4 className="text-l font-bold text-gray-900 dark:text-white">
                    OSM Type
                  </h4>

                  <div className="flex gap-4 mt-2 ms-9">
                    <div className="w-1/2">
                      <div className="flex items-center gap-2">
                        <Radio
                          id="united-state"
                          name="countries"
                          value="PO"
                          onChange={(e) => handleosmtypechange(e)}
                          defaultChecked={
                            Input.osmtype === "PO" ? true : false
                          }
                        />
                        <Label htmlFor="united-state">PO</Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <Radio
                          id="germany"
                          name="countries"
                          onChange={(e) => handleosmtypechange(e)}
                          value="NPO"
                          defaultChecked={
                            Input.osmtype === "NPO" ? true : false
                          }
                        />
                        <Label htmlFor="germany">NPO</Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <Radio
                          id="united-state"
                          name="countries"
                          value="Hybrid"
                          onChange={(e) => handleosmtypechange(e)}
                          defaultChecked={
                            Input.osmtype === "Hybrid" ? true : false
                          }
                        />
                        <Label htmlFor="united-state">Hybrid</Label>
                      </div>
                    </div>
                  </div>
                </div>
              )}
                {selectedOptions.includes("OEC Joining date cut-off") && (
                <div className="overflow-x-auto mt-4">
                  <br />
                  <hr className="border-green-500" />
                  <br />
                  <h4 className="text-l font-bold text-gray-900 dark:text-white">
                    OEC Joining Date cut-off
                  </h4>
                  <div className="flex gap-4 mt-2 ms-9">
                    <div className="w-1/5">
                      <br />
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="CutOff Date" />
                      </div>
                    </div>
                    <div className="w-1/2 ">
                      <div className="mb-2"></div>
                      <TextInput
                        name="cutoffdate"
                        type="date"
                        defaultValue={Input.cutoffdate}
                        onChange={(e) => ontChangeValue(e)}
                        required
                      />
                    </div>
                    <div className="w-1/2"></div>
                  </div>
                    <div className="w-1/2"></div>
                  </div>
               
              )}
                {selectedOptions.includes("Single / Multiple OEC Outlet") && (
                <div className="overflow-x-auto mt-4">
                  <br />
                  <hr className="border-green-500" />
                  <br />
                  <h4 className="text-l font-bold text-gray-900 dark:text-white">
                  Single / Multiple OEC Outlet
                  </h4>

                  <div className="flex gap-4 mt-2 ms-9">
                    <div className="w-1/2">
                      <div className="flex items-center gap-2">
                        <Radio
                          id="single"
                          name="oecoutlet"
                          value="Single"
                          onChange={(e) => handleoecoutletRadioChange(e)}
                          defaultChecked={
                            Input.oecoutlet === "Single" ? true : false
                          }
                        />
                        <Label htmlFor="united-state">Single</Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <Radio
                          id="multiple"
                          name="oecoutlet"
                          onChange={(e) => handleoecoutletRadioChange(e)}
                          value="Multiple"
                          defaultChecked={
                            Input.oecoutlet === "Multiple" ? true : false
                          }
                        />
                        <Label htmlFor="germany">Multiple</Label>
                      </div>
                     
                    </div>
                  </div>
                </div>
              )} 
              {selectedOptions.includes("Exclusive of Model / Series") && (
                <div className="overflow-x-auto mt-4">
                  <br />
                  <hr className="border-green-500" />
                  <br />
                  <h4 className="text-l font-bold text-gray-900 dark:text-white">
                    Exclusive of Model / Series
                  </h4>

                  <div className="flex gap-4 mt-2 ms-9">
                    <div className="w-1/5">
                      <br />
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="Choose Category" />
                      </div>
                    </div>
                    <div className="w-1/2 ">
                      <div className="mb-2"></div>
                      <Select
                        id="type"
                        name="exclusiveflag"
                        value={category}
                        onChange={(e) => setcategory(e.target.value)}
                        required
                      >
                        <option value="">Select an option</option>
                        <option>Single</option>
                        <option>Multiple</option>
                      </Select>
                    </div>
                    <div className="w-1/2"></div>
                  </div>

                  {category == "Single" ? (
                    <div className="flex gap-4 mt-2 ms-9">
                      <div className="w-1/5">
                        <br />
                        <div className="mb-2 block  ">
                          <Label htmlFor="password" value="Model" />
                        </div>
                      </div>
                      <div className="w-1/2 ">
                        <div className="mb-2"></div>
                        <Select
                          id="model"
                          name="model"
                          required
                          value={Input.model}
                          onChange={(e) => ontChangeValue(e)}
                        >
                          <option value="">Select an option</option>
                          {Model &&
                            Model.map((Model, index) => (
                              <option
                                key={Model.model_id}
                                value={Model.model_id}
                              >
                                {Model.model_name}
                              </option>
                            ))}
                        </Select>
                      </div>
                      <div className="w-1/2"></div>
                    </div>
                  ) : null}
                  {category == "Multiple" ? (
                    <div className="flex gap-4 mt-2 ms-9">
                      <div className="w-1/5">
                        <br />
                        <div className="mb-2 block  ">
                          <Label htmlFor="password" value="Model Group" />
                        </div>
                      </div>
                      <div className="w-1/2 ">
                        <div className="mb-2"></div>
                        <Select
                          id="model"
                          name="model"
                          required
                          value={Input.model}
                          onChange={(e) => ontChangeValue(e)}
                        >
                          <option value= "">Select an option</option>
                          {ModelGroup &&
                            ModelGroup.map((Model, index) => (
                              <option
                                key={Model.model_group_id}
                                value={Model.model_group_id}
                              >
                                {Model.model_group_name}
                              </option>
                            ))}
                        </Select>
                      </div>
                      <div className="w-1/2"></div>
                    </div>
                  ) : null}
                </div>
              )}
              <br />
              {
             !noneSelected &&
             selectedOptions.length > 1 &&
             !(selectedOptions.length === 2 && selectedOptions.includes("Exclusive of Model / Series"))  && (
              <>
              <div className="flex justify-center gap-4">
                <Button
                  style={{ backgroundColor: "#FF8A27" }}
                  type="button"
                  onClick={() => setshowgrouping(true)}
                >
                  {"Get Condition Input"}
                </Button>
              </div>
              <br></br>
              { showgrouping && (
                <>
                  <Table hoverable>
                    <Table.Head>
                      <Table.HeadCell>Options</Table.HeadCell>
                      <Table.HeadCell>Delete</Table.HeadCell>
                    </Table.Head>
                    <Table.Body className="divide-y">
                      {rows.map((row, index) => (
                        <Table.Row
                          key={index}
                          className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                        >
                          <Table.Cell>
                            <Multiselect
                              options={filteredOptions}
                              displayValue="name"
                              onSelect={(selectedList, selectedItem) =>
                                handleSelectChange(
                                  selectedList,
                                  selectedItem,
                                  index
                                )
                              }
                              onRemove={(selectedList, removedItem) =>
                                handleSelectChange(
                                  selectedList,
                                  removedItem,
                                  index
                                )
                              }
                              selectedValues={row.selected}
                            />
                          </Table.Cell>
                          <Table.Cell>
                            <IoMdClose
                              size={24}
                              style={{ color: "red", cursor: "pointer" }}
                              onClick={() => removeRow(index)}
                            />
                          </Table.Cell>
                        </Table.Row>
                      ))}
                    </Table.Body>
                  </Table>
                  <br />
                  <div className="flex justify-center gap-4">
                    <Button
                      style={{ backgroundColor: "#FF8A27" }}
                      type="button"
                      onClick={addRow}
                    >
                      {"Add "}
                    </Button>
                  </div>

                  <br />
                 
                  <div className="result">
                    <p dangerouslySetInnerHTML={{ __html: generateResult() }} />
                  </div>
                </>
              )}
              </>
          ) }
            
          
            
          
               <div className="flex justify-center gap-4">
                    <Button
                      style={{ backgroundColor: "#FF8A27" }}
                      type="button"
                      onClick={addtermscondition}
                    >
                      {"Submit"}
                    </Button>
                  </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    )}
  </>
);
}
export default Incentivetermsconditon;
