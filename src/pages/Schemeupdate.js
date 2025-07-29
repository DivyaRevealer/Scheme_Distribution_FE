import { Button, Label, TextInput, FileInput, Select, Table, Radio } from "flowbite-react";
import React, { useState, useEffect } from "react";
import "../style/schemecreation.css";
import Multiselect from "multiselect-react-dropdown";
import axios from "axios";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.css";
import { IoMdClose } from "react-icons/io";
import { useNavigate, useSearchParams } from "react-router-dom";
import CustomSelect from '../components/CustomSelect'; 

function Schemeupdate() {
  const [Input, setInput] = useState({});
  const [Model, setModel] = useState({});
  const [applicableto, setapplicableto] = useState({});
  const [productcategory, setproductcategory] = useState({});
  const [schemetype, setschemetype] = useState({});
  const [ModelGroup, setModelGroup] = useState({});
  const [Priceband, setPriceband] = useState({});
  const [showdealerupload, setshowdealerUpload] = useState(false);
  const [showspecificdealerupload, setshowspecificdealerUpload] = useState(false);
  const [ModelLoad, setModelLoad] = useState(true);
  const [Finalload, setFinalload] = useState(true);

  const [isDuplicate, setIsDuplicate] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSellinCCategory, setSelectedSellinCCategory] = useState("No");
  const [selectedSelloutBonanza, setSelectedSelloutBonanza] = useState("");
  const [cutoff, setcutoff] = useState("");
  const [SchemePeriod, setSchemePeriod] = useState({});
  const [selectedPayoutType, setSelectedPayoutType] = useState("");

  const [selectedValue, setSelectedValue] = useState([]);
  const [Selectmodelexclude, setSelectmodelexclude] = useState("");
  const [selectedModels, setSelectedModels] = useState([]);
  const [target, setTarget] = useState({});
  const [searchParams] = useSearchParams();
  const Sid = searchParams.get("id");
  const Stype = searchParams.get("type");
  const [mModelLoad, setmModelLoad] = useState(true);
  const [ModelGroupLoad, setModelGroupLoad] = useState(true);
  const [PricebandLoad, setPricebandLoad] = useState(true);
  const [applicabletoLoad, setapplicabletoLoad] = useState(true);
  const [productcategoryLoad, setproductcategoryLoad] = useState(true);
  const [schemetypeLoad, setschemetypeLoad] = useState(true);
  const [schemeLoad, setSchemeLoad] = useState(true);
  const [schemeperiodLoad, setschemeperiodLoad] = useState(true);
  const [targetload, settargetLoad] = useState(true);

  const [iotFiltermodel, setIOTFiltermodel] = useState([]);
  const [Productmodel, setProductmodel] = useState([]);
  const [selectProductmodel, setSelectProductmodel] = useState([]);
  const [showmodeltype, setshowmodeltype] = useState(false);
  const [modelOptions, setModelOptions] = useState([]);

  // Handle change event
  const handleRadioChange = (event) => {
    setSelectedCategory(event.target.value);
  };

  const handleSelinRadioChange = (event) => {
    setSelectedSellinCCategory(event.target.value);
    setSelectedSelloutBonanza(event.target.value);
  };

  const navigate = useNavigate();

  // --- NEW: Dedicated handler for Flat Dealer ---
  const handleFlatDealerChange = (event) => {
    //alert(event.target.value)
    setInput((prevInput) => ({
      ...prevInput,
      flatdealer: event.target.value,
    }));
  };
   
  // NEW: Flat Dealer state field added to hold "yes" or "no"
  // Default value may be set as needed.
  // For instance, you can default to "no" if you wish.
  useEffect(() => {
    // Ensure flatdealer is defined in state if not already
    if (!Input.flatdealer) {
      setInput((prev) => ({ ...prev, flatdealer: "no" }));
    }
  }, [Input]);


  const onChangeValue = (e) => {
    setInput({ ...Input, [e.target.name]: e.target.value });
    console.log(Input);
    if (e.target.name === "ModelGroupName") {
      const filteredTypes = ModelGroup.filter(
        (item) =>
          item.ModelGroupName.toLowerCase() === e.target.value.toLowerCase()
      );
      setIsDuplicate(filteredTypes.length > 0);
    }
  };

  useEffect(() => {
    console.log(Object.values(Model).length);
    if (Object.values(Model).length === 0 && mModelLoad) {
      fetchmodel();
    }
    if (Object.values(ModelGroup).length === 0 && ModelGroupLoad) {
      fetchmodelGroup();
    }
    if (Object.values(Priceband).length === 0 && PricebandLoad) {
      fetchPriceband();
    }
    if (Object.values(applicableto).length === 0 && applicabletoLoad) {
      fetchapplicableto();
    }
    if (Object.values(productcategory).length === 0 && productcategory) {
      fetchproductcategory();
    }
    if (Object.values(schemetype).length === 0 && schemetypeLoad) {
      fetchschemetype();
    }
    if (
      schemeLoad &&
      Object.values(Model).length > 0 &&
      !mModelLoad &&
      !ModelGroupLoad
    )
      fetchScheme();
    if (Object.values(SchemePeriod).length === 0 && schemeperiodLoad) {
      fetchSchemePeriod();
    }
    if (targetload) fetchTargets();
    setTimeout(() => setFinalload(false), 4000);
  }, [Model, ModelGroup, ModelLoad]);

  const handleSelectChange = (selectedOption) => {
    console.log("Selected Option:", selectedOption); 
    onChangeValue({
        target: {
            name: 'excludemodelid',
            value: selectedOption ? selectedOption.value : '',
        },
    });
  };
  
  
  useEffect(() => {  
   // handleModelSelection();
   
  }, [Input.excludemodeltype, Input.productcategory, Model, ModelGroup, Input.excludemodelid]);

  useEffect(() => {
    console.log(Input);
  }, [Input]);
  
  const fetchScheme = async () => {
    try {
      if (Stype === "Sell-In on Invoice") {
        const response = await axios.get(`/sellinoninvoice/${Sid}`);
        const SchemeData = response.data;
        const scheme = SchemeData.scheme_master;
        setInput({
          schemename: scheme.scheme_name,
          mainschemename: scheme.main_scheme_name,
          schemeperoid: scheme.period_id,
          schemetype: scheme.scheme_type_id,
          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payoutsettlement: scheme.payout_settlement,
          paymentcalculation: scheme.payout_calculation,
          payouttype: scheme.payout_type,
          imei: scheme.imei_flag,
          opc: scheme.opc_category,
          excludedealerflag: scheme.exclude_dealer_flag,
          specificdealerflag: scheme.specific_dealer_flag,
          excludemodeltype: scheme.exclude_modal_type,
          excludemodelflag: scheme.exclude_modal_flag,
          excludemodelid: scheme.exclude_modal_id,
          emieligibleflag: scheme.emi_eligible_flag,
           // NEW: flatdealer field coming from scheme data (if it exists)
          flatdealer: scheme.flatdealer,

        });
        const sellinoninvoice = SchemeData.sell_in_on_invoice;
        console.log(Input);

        setSelectedSellinCCategory(sellinoninvoice.eligibilty_flag);

        if (scheme.model_type === "Single") {
          const sellInPcsData = sellinoninvoice.model.map((model, index) => ({
            model: model.toString(),
            payout: sellinoninvoice.payout_slab[index]?.toString() || "0",
          }));
          setSSRows(sellInPcsData);
        } else if (scheme.model_type === "Multiple") {
          const sellInPcsData = sellinoninvoice.model.map((model, index) => ({
            model: model.toString(),
            payout: sellinoninvoice.payout_slab[index]?.toString() || "0",
          }));
          setSMRows(sellInPcsData);
        }
        if (scheme.exclude_modal_flag == "yes"){
          const modelOptions = scheme.exclude_modal_type === "Single"
          ?Array.isArray(Model)&& Model.length > 0 ?  Model?.map(item => ({ value: item.model_id, label: item.model_name })): [] 
          :  scheme.exclude_modal_type === "Multiple" && Array.isArray(ModelGroup) && ModelGroup.length > 0
            ?  Array.isArray(ModelGroup) && ModelGroup.length > 0 ? ModelGroup.map(item => ({ value: item.model_group_id, label: item.model_group_name })): [] 
            : [];
          console.log(modelOptions);
          setModelOptions(modelOptions);
          const tempexclude = scheme.exclude_modal_id;
        setshowmodeltype(true); 
      
        }

        if (sellinoninvoice.eligibilty_flag === "Yes") {
          setshowsSIYesMR(true);
          setSIYes(sellinoninvoice.payout_details.rangevalues);
          setSIYesMR(sellinoninvoice.payout_details.maximumvalues);
        }
      } else if (Stype === "Sell-out Bonanza") {
        const response = await axios.get(`/sell_out_bonanza/${Sid}`);
        const SchemeData = response.data;
        const scheme = SchemeData.scheme_master;
        setInput({
          schemename: scheme.scheme_name,
          mainschemename: scheme.main_scheme_name,
          schemeperoid: scheme.period_id,
          schemetype: scheme.scheme_type_id,
          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payoutsettlement: scheme.payout_settlement,
          paymentcalculation: scheme.payout_calculation,
          payouttype: scheme.payout_type,
          imei: scheme.imei_flag,
          opc: scheme.opc_category,
          excludedealerflag: scheme.exclude_dealer_flag,
          specificdealerflag: scheme.specific_dealer_flag,
          excludemodeltype: scheme.exclude_modal_type,
          excludemodelflag: scheme.exclude_modal_flag,
          excludemodelid: scheme.exclude_modal_id,
          emieligibleflag: scheme.emi_eligible_flag,
          flatdealer: scheme.flatdealer,
        });

        if (scheme.exclude_modal_flag == "yes"){
          const modelOptions = scheme.exclude_modal_type === "Single"
          ?Array.isArray(Model)&& Model.length > 0 ?  Model?.map(item => ({ value: item.model_id, label: item.model_name })): [] 
          :  scheme.exclude_modal_type === "Multiple" && Array.isArray(ModelGroup) && ModelGroup.length > 0
            ?  Array.isArray(ModelGroup) && ModelGroup.length > 0 ? ModelGroup.map(item => ({ value: item.model_group_id, label: item.model_group_name })): [] 
            : [];
          console.log(modelOptions);
          setModelOptions(modelOptions);
          const tempexclude = scheme.exclude_modal_id;
        setshowmodeltype(true); 
      
        }
        const selloutbonanza = SchemeData.sell_out_bonanza;

        if (scheme.model_type === "Single") {
          setSOBSrows(selloutbonanza.payout_details.rangevalues);
        } else if (scheme.model_type === "Multiple") {
          setSOBMrows(selloutbonanza.payout_details.rangevalues);
        }

        setshowsSOB(true);
        setSOBMRProws(selloutbonanza.payout_details.maximumvalues);
      } else if (Stype === "Sell-in Bonanza") {
        const response = await axios.get(`/sell_in_bonanza/${Sid}`);
        const SchemeData = response.data;
        const scheme = SchemeData.scheme_master;
        setInput({
          schemename: scheme.scheme_name,
          mainschemename: scheme.main_scheme_name,
          schemeperoid: scheme.period_id,
          schemetype: scheme.scheme_type_id,
          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payoutsettlement: scheme.payout_settlement,
          paymentcalculation: scheme.payout_calculation,
          payouttype: scheme.payout_type,
          imei: scheme.imei_flag,
          opc: scheme.opc_category,
          excludedealerflag: scheme.exclude_dealer_flag,
          specificdealerflag: scheme.specific_dealer_flag,
          excludemodeltype: scheme.exclude_modal_type,
          excludemodelflag: scheme.exclude_modal_flag,
          excludemodelid: scheme.exclude_modal_id,
          emieligibleflag: scheme.emi_eligible_flag,
        });

        const sellinbonanza = SchemeData.sell_in_bonanza;
        if (scheme.model_type === "Single") {
          const sellInPcsData = sellinbonanza.model.map((model, index) => ({
            model: model.toString(),
            points: sellinbonanza.model_point[index]?.toString() || "0",
          }));
          setSBSRows(sellInPcsData);
          const sellInPcscData = sellinbonanza.points.map((model, index) => ({
            cpoints: sellinbonanza.points[index]?.toString() || "0",
            payout: sellinbonanza.payout[index]?.toString() || "0",
          }));
          setcsbsrows(sellInPcscData);
        }
        if (scheme.model_type === "Multiple") {
          const sellInPcmData = sellinbonanza.model.map((model, index) => ({
            model: model.toString(),
            points: sellinbonanza.model_point[index]?.toString() || "0",
          }));
          setSBMrows(sellInPcmData);
          const sellInPcmcData = sellinbonanza.points.map((model, index) => ({
            cpoints: sellinbonanza.points[index]?.toString() || "0",
            payout: sellinbonanza.payout[index]?.toString() || "0",
          }));
          setcSBMrows(sellInPcmcData);
        }
        if (scheme.exclude_modal_flag == "yes"){
          const modelOptions = scheme.exclude_modal_type === "Single"
          ?Array.isArray(Model)&& Model.length > 0 ?  Model?.map(item => ({ value: item.model_id, label: item.model_name })): [] 
          :  scheme.exclude_modal_type === "Multiple" && Array.isArray(ModelGroup) && ModelGroup.length > 0
            ?  Array.isArray(ModelGroup) && ModelGroup.length > 0 ? ModelGroup.map(item => ({ value: item.model_group_id, label: item.model_group_name })): [] 
            : [];
          console.log(modelOptions);
          setModelOptions(modelOptions);
          const tempexclude = scheme.exclude_modal_id;
        setshowmodeltype(true); 
      
        }
      } else if (Stype === "NPO Addl Sell-Out") {
        const response = await axios.get(`/npoadditionalsellout/${Sid}`);
        const SchemeData = response.data;
        const scheme = SchemeData.scheme_master;
        setInput({
          schemename: scheme.scheme_name,
          mainschemename: scheme.main_scheme_name,
          schemeperoid: scheme.period_id,
          schemetype: scheme.scheme_type_id,
          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payoutsettlement: scheme.payout_settlement,
          paymentcalculation: scheme.payout_calculation,
          payouttype: scheme.payout_type,
          imei: scheme.imei_flag,
          opc: scheme.opc_category,
          excludedealerflag: scheme.exclude_dealer_flag,
          specificdealerflag: scheme.specific_dealer_flag,
          excludemodeltype: scheme.exclude_modal_type,
          excludemodelflag: scheme.exclude_modal_flag,
          excludemodelid: scheme.exclude_modal_id,
          emieligibleflag: scheme.emi_eligible_flag,
          flatdealer: SchemeData.sell_out_bonanza.flatdealer,
        });
        if (scheme.exclude_modal_flag == "yes"){
          const modelOptions = scheme.exclude_modal_type === "Single"
          ?Array.isArray(Model)&& Model.length > 0 ?  Model?.map(item => ({ value: item.model_id, label: item.model_name })): [] 
          :  scheme.exclude_modal_type === "Multiple" && Array.isArray(ModelGroup) && ModelGroup.length > 0
            ?  Array.isArray(ModelGroup) && ModelGroup.length > 0 ? ModelGroup.map(item => ({ value: item.model_group_id, label: item.model_group_name })): [] 
            : [];
          console.log(modelOptions);
          setModelOptions(modelOptions);
          const tempexclude = scheme.exclude_modal_id;
        setshowmodeltype(true); 
      
        }
        if(SchemeData.sell_out_bonanza.flatdealer ==='no'){
          const fetchUnits = SchemeData.sell_out_bonanza.cutoff_slab.map(
            (value, index) => ({
              id: index + 1,
              value: value.toString(),
              
            })
          
        );
        setUnits(fetchUnits);
        setshowsNPOmodelPayout(true);

        setNPOrows(SchemeData.sell_out_bonanza.payout_details.rangevalues);
        setshowsNPOMR(true);
        setNPOMRrows(SchemeData.sell_out_bonanza.payout_details.maximumvalues);
      }
      else{

      }

        
      } else if (Stype === "Retailer Booster") {
        const response = await axios.get(`/retailer_booster/${Sid}`);
        const SchemeData = response.data;
        const scheme = SchemeData.scheme_master;
        setInput({
          schemename: scheme.scheme_name,
          mainschemename: scheme.main_scheme_name,
          schemeperoid: scheme.period_id,
          schemetype: scheme.scheme_type_id,
          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payoutsettlement: scheme.payout_settlement,
          paymentcalculation: scheme.payout_calculation,
          payouttype: scheme.payout_type,
          imei: scheme.imei_flag,
          opc: scheme.opc_category,
          excludedealerflag: scheme.exclude_dealer_flag,
          specificdealerflag: scheme.specific_dealer_flag,
          excludemodeltype: scheme.exclude_modal_type,
          excludemodelflag: scheme.exclude_modal_flag,
          excludemodelid: scheme.exclude_modal_id,
          emieligibleflag: scheme.emi_eligible_flag,
        });
        if (scheme.exclude_modal_flag == "yes"){
          const modelOptions = scheme.exclude_modal_type === "Single"
          ?Array.isArray(Model)&& Model.length > 0 ?  Model?.map(item => ({ value: item.model_id, label: item.model_name })): [] 
          :  scheme.exclude_modal_type === "Multiple" && Array.isArray(ModelGroup) && ModelGroup.length > 0
            ?  Array.isArray(ModelGroup) && ModelGroup.length > 0 ? ModelGroup.map(item => ({ value: item.model_group_id, label: item.model_group_name })): [] 
            : [];
          console.log(modelOptions);
          setModelOptions(modelOptions);
          const tempexclude = scheme.exclude_modal_id;
        setshowmodeltype(true); 
      
        }
        const retailerbooster = SchemeData.retailer_booster;

        if (scheme.model_type === "All") {
          const retailerboosterPcsData = retailerbooster.slab.map(
            (RB, index) => ({
              slab: RB.toString(),
              payout: retailerbooster.payout[index]?.toString() || "0",
            })
          );

          setRBrows(retailerboosterPcsData);
        }
      } else if (Stype === "IOT Sell-In Slab Scheme") {
        const response = await axios.get(`/iot_sell_in_slab_scheme/${Sid}`);
        const SchemeData = response.data;
        const scheme = SchemeData.scheme_master;
        setInput({
          schemename: scheme.scheme_name,
          mainschemename: scheme.main_scheme_name,
          schemeperoid: scheme.period_id,
          schemetype: scheme.scheme_type_id,
          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payoutsettlement: scheme.payout_settlement,
          payouttype: scheme.payout_type,
          paymentcalculation: scheme.payout_calculation,
          payouttype: scheme.payout_type,
          imei: scheme.imei_flag,
          opc: scheme.opc_category,
          excludedealerflag: scheme.exclude_dealer_flag,
          specificdealerflag: scheme.specific_dealer_flag,
          excludemodeltype: scheme.exclude_modal_type,
          excludemodelflag: scheme.exclude_modal_flag,
          excludemodelid: scheme.exclude_modal_id,
          emieligibleflag: scheme.emi_eligible_flag,
        });
        if (scheme.exclude_modal_flag == "yes"){
          const modelOptions = scheme.exclude_modal_type === "Single"
          ?Array.isArray(Model)&& Model.length > 0 ?  Model?.map(item => ({ value: item.model_id, label: item.model_name })): [] 
          :  scheme.exclude_modal_type === "Multiple" && Array.isArray(ModelGroup) && ModelGroup.length > 0
            ?  Array.isArray(ModelGroup) && ModelGroup.length > 0 ? ModelGroup.map(item => ({ value: item.model_group_id, label: item.model_group_name })): [] 
            : [];
          console.log(modelOptions);
          setModelOptions(modelOptions);
          const tempexclude = scheme.exclude_modal_id;
        setshowmodeltype(true); 
      
        }
        const iot_sell_in_slab = SchemeData.iot_sell_in_slab_scheme;
        setISImodel({
          model: SchemeData.iot_sell_in_slab_scheme.model,
        });

        const iot_sell_in_slabPcsData = iot_sell_in_slab.slab.map(
          (model, index) => ({
            slab: iot_sell_in_slab.slab[index]?.toString() || "0",
            payout: iot_sell_in_slab.payout[index]?.toString() || "0",
          })
        );

        setISIRow(iot_sell_in_slabPcsData);
      } else if (Stype === "Addl Payout for OEC Outlets") {
        const response = await axios.get(`/addlpayoutforoecoutlets/${Sid}`);
        const SchemeData = response.data;
        const scheme = SchemeData.scheme_master;
        setInput({
          schemename: scheme.scheme_name,
          mainschemename: scheme.main_scheme_name,
          schemeperoid: scheme.period_id,
          schemetype: scheme.scheme_type_id,
          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payoutsettlement: scheme.payout_settlement,
          payout_type: scheme.payout_type,
          paymentcalculation: scheme.payout_calculation,
          payouttype: scheme.payout_type,
          imei: scheme.imei_flag,
          opc: scheme.opc_category,
          excludedealerflag: scheme.exclude_dealer_flag,
          specificdealerflag: scheme.specific_dealer_flag,
          excludemodeltype: scheme.exclude_modal_type,
          excludemodelflag: scheme.exclude_modal_flag,
          excludemodelid: scheme.exclude_modal_id,
          emieligibleflag: scheme.emi_eligible_flag,
        });
        if (scheme.exclude_modal_flag == "yes"){
          const modelOptions = scheme.exclude_modal_type === "Single"
          ?Array.isArray(Model)&& Model.length > 0 ?  Model?.map(item => ({ value: item.model_id, label: item.model_name })): [] 
          :  scheme.exclude_modal_type === "Multiple" && Array.isArray(ModelGroup) && ModelGroup.length > 0
            ?  Array.isArray(ModelGroup) && ModelGroup.length > 0 ? ModelGroup.map(item => ({ value: item.model_group_id, label: item.model_group_name })): [] 
            : [];
          console.log(modelOptions);
          setModelOptions(modelOptions);
          const tempexclude = scheme.exclude_modal_id;
        setshowmodeltype(true); 
      
        }
        const addlpayout = SchemeData.addl_payout_for_oec_outlets;
        setADPmodel(SchemeData.addl_payout_for_oec_outlets.model);
        const addlpayoutPcsData = addlpayout.value.map((model, index) => ({
          value: addlpayout.value[index]?.toString() || "0",
          payout: addlpayout.payout[index]?.toString() || "0",
        }));

        setADPRow(addlpayoutPcsData);
      } else if (Stype === "Special Sell-Out") {
        const response = await axios.get(`/specialsellout/${Sid}`);
        const SchemeData = response.data;
        const scheme = SchemeData.scheme_master;
        setInput({
          schemename: scheme.scheme_name,
          mainschemename: scheme.main_scheme_name,
          schemeperoid: scheme.period_id,
          schemetype: scheme.scheme_type_id,
          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payoutsettlement: scheme.payout_settlement,
          paymentcalculation: scheme.payout_calculation,
          payouttype: scheme.payout_type,
          imei: scheme.imei_flag,
          opc: scheme.opc_category,
          excludedealerflag: scheme.exclude_dealer_flag,
          specificdealerflag: scheme.specific_dealer_flag,
          excludemodeltype: scheme.exclude_modal_type,
          excludemodelflag: scheme.exclude_modal_flag,
          excludemodelid: scheme.exclude_modal_id,
          emieligibleflag: scheme.emi_eligible_flag,
        });
        if (scheme.exclude_modal_flag == "yes"){
          const modelOptions = scheme.exclude_modal_type === "Single"
          ?Array.isArray(Model)&& Model.length > 0 ?  Model?.map(item => ({ value: item.model_id, label: item.model_name })): [] 
          :  scheme.exclude_modal_type === "Multiple" && Array.isArray(ModelGroup) && ModelGroup.length > 0
            ?  Array.isArray(ModelGroup) && ModelGroup.length > 0 ? ModelGroup.map(item => ({ value: item.model_group_id, label: item.model_group_name })): [] 
            : [];
          console.log(modelOptions);
          setModelOptions(modelOptions);
          const tempexclude = scheme.exclude_modal_id;
        setshowmodeltype(true); 
      
        }
        const specialsellout = SchemeData.special_sell_out;
        setSSOmodel(SchemeData.special_sell_out.payout_type);
        // setSelectedspecialsellout(specialsellout.eligibilty_flag);
        // console.log(Input.modelcategory);
        if (scheme.model_type === "Single") {
          const specialselloutPcsData = specialsellout.model.map(
            (model, index) => ({
              model: specialsellout.model[index]?.toString() || "0",
              // value: specialsellout.value[index]?.toString() || "0",
              payout: specialsellout.payout[index]?.toString() || "0",
            })
          );

          setSSOSRow(specialselloutPcsData);
        }
        if (scheme.model_type === "Multiple") {
          const specialselloutPcsData = specialsellout.model.map(
            (model, index) => ({
              model: specialsellout.model[index]?.toString() || "0",
              // value: specialsellout.value[index]?.toString() || "0",
              payout: specialsellout.payout[index]?.toString() || "0",
            })
          );

          setSSOMrows(specialselloutPcsData);
        }
      } else if (Stype === "Oppo Premier Club") {
        const response = await axios.get(`/oppopremierclub/${Sid}`);
        const SchemeData = response.data;
        const scheme = SchemeData.scheme_master;
        setInput({
          schemename: scheme.scheme_name,
          mainschemename: scheme.main_scheme_name,
          schemeperoid: scheme.period_id,
          schemetype: scheme.scheme_type_id,

          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payoutsettlement: scheme.payout_settlement,
          paymentcalculation: scheme.payout_calculation,
          payouttype: scheme.payout_type,
          imei: scheme.imei_flag,
          opc: scheme.opc_category,
          excludedealerflag: scheme.exclude_dealer_flag,
          specificdealerflag: scheme.specific_dealer_flag,
          excludemodeltype: scheme.exclude_modal_type,
          excludemodelflag: scheme.exclude_modal_flag,
          excludemodelid: scheme.exclude_modal_id,
          emieligibleflag: scheme.emi_eligible_flag,
        });
        if (scheme.exclude_modal_flag == "yes"){
          const modelOptions = scheme.exclude_modal_type === "Single"
          ?Array.isArray(Model)&& Model.length > 0 ?  Model?.map(item => ({ value: item.model_id, label: item.model_name })): [] 
          :  scheme.exclude_modal_type === "Multiple" && Array.isArray(ModelGroup) && ModelGroup.length > 0
            ?  Array.isArray(ModelGroup) && ModelGroup.length > 0 ? ModelGroup.map(item => ({ value: item.model_group_id, label: item.model_group_name })): [] 
            : [];
          console.log(modelOptions);
          setModelOptions(modelOptions);
          const tempexclude = scheme.exclude_modal_id;
        setshowmodeltype(true); 
      
        }
        const oppo_premier_club = SchemeData.oppo_premier_club;
        setOPCmodel(oppo_premier_club.model);
        console.log(OPCmodel);
        setSelectedCategory(SchemeData.oppo_premier_club.type);
        // setSelectedspecialsellout(specialsellout.eligibilty_flag);
        console.log(SchemeData.oppo_premier_club.model);
        if (scheme.model_type === "Single") {
          if (oppo_premier_club.type === "overall") {
            const oppo_premier_clubData = oppo_premier_club.overall_slab.map(
              (model, index) => ({
                slab: oppo_premier_club.overall_slab[index]?.toString() || "0",
                // value: specialsellout.value[index]?.toString() || "0",
                payout: oppo_premier_club.payout[index]?.toString() || "0",
              })
            );
            console.log(oppo_premier_clubData.model);
            setOPCrows(oppo_premier_clubData);
          }
          if (oppo_premier_club.type === "price breakup") {
            setcutoff(oppo_premier_club.cutoff_value);
            const oppo_premier_clubData = oppo_premier_club.pricebp_slab.map(
              (model, index) => ({
                slab: oppo_premier_club.pricebp_slab[index]?.toString() || "0",
                // value: specialsellout.value[index]?.toString() || "0",
                ltcf:
                  oppo_premier_club.less_than_cutoff[index]?.toString() || "0",
                gtcf:
                  oppo_premier_club.greater_than_cutoff[index]?.toString() ||
                  "0",
              })
            );
            console.log(oppo_premier_clubData.model);
            setOPCPBrows(oppo_premier_clubData);
          }
        }
        if (scheme.model_type === "Multiple") {
          if (oppo_premier_club.type === "overall") {
            const oppo_premier_clubData = oppo_premier_club.overall_slab.map(
              (model, index) => ({
                slab: oppo_premier_club.overall_slab[index]?.toString() || "0",
                // value: specialsellout.value[index]?.toString() || "0",
                payout: oppo_premier_club.payout[index]?.toString() || "0",
              })
            );
            console.log(oppo_premier_clubData.model);
            setOPCrows(oppo_premier_clubData);
          }
          if (oppo_premier_club.type === "price breakup") {
            setcutoff(oppo_premier_club.cutoff_value);
            const oppo_premier_clubData = oppo_premier_club.pricebp_slab.map(
              (model, index) => ({
                slab: oppo_premier_club.pricebp_slab[index]?.toString() || "0",
                // value: specialsellout.value[index]?.toString() || "0",
                ltcf:
                  oppo_premier_club.less_than_cutoff[index]?.toString() || "0",
                gtcf:
                  oppo_premier_club.greater_than_cutoff[index]?.toString() ||
                  "0",
              })
            );
            console.log(oppo_premier_clubData.model);
            setOPCPBrows(oppo_premier_clubData);
          }
        }
      } else if (Stype === "Prebook Offer") {
        const response = await axios.get(`/prebookoffer/${Sid}`);
        const SchemeData = response.data;
        const scheme = SchemeData.scheme_master;
        setInput({
          schemename: scheme.scheme_name,
          mainschemename: scheme.main_scheme_name,
          schemeperoid: scheme.period_id,
          schemetype: scheme.scheme_type_id,
          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payoutsettlement: scheme.payout_settlement,
          paymentcalculation: scheme.payout_calculation,
          payouttype: scheme.payout_type,
          imei: scheme.imei_flag,
          opc: scheme.opc_category,
          excludedealerflag: scheme.exclude_dealer_flag,
          specificdealerflag: scheme.specific_dealer_flag,
          excludemodeltype: scheme.exclude_modal_type,
          excludemodelflag: scheme.exclude_modal_flag,
          excludemodelid: scheme.exclude_modal_id,
          emieligibleflag: scheme.emi_eligible_flag,
        });
        if (scheme.exclude_modal_flag == "yes"){
          const modelOptions = scheme.exclude_modal_type === "Single"
          ?Array.isArray(Model)&& Model.length > 0 ?  Model?.map(item => ({ value: item.model_id, label: item.model_name })): [] 
          :  scheme.exclude_modal_type === "Multiple" && Array.isArray(ModelGroup) && ModelGroup.length > 0
            ?  Array.isArray(ModelGroup) && ModelGroup.length > 0 ? ModelGroup.map(item => ({ value: item.model_group_id, label: item.model_group_name })): [] 
            : [];
          console.log(modelOptions);
          setModelOptions(modelOptions);
          const tempexclude = scheme.exclude_modal_id;
        setshowmodeltype(true); 
      
        }
        const prebook_offer = SchemeData.prebook_offer;
        // alert(scheme.model_type)
        if (scheme.model_type === "Single") {
          setSelectedModels(
            Model &&
              Model.filter((model) =>
                prebook_offer.model_group_id.includes(model.model_id)
              )
          );

          setSelectedValue(
            Model &&
              Model.filter((model) =>
                prebook_offer.model_group_id.includes(model.model_id)
              )
          );
          // console.log(SchemeData.prebook_offer.model_group_id)
          setShowsPBSmodelPayout(true);

          setPBSrows(prebook_offer.payout_details.rangevalues);
        }
        if (scheme.model_type === "Multiple") {
          setSelectedModels(
            ModelGroup &&
              ModelGroup.filter((model) =>
                prebook_offer.model_group_id.includes(model.model_group_id)
              )
          );
          setSelectedValue(
            ModelGroup &&
              ModelGroup.filter((model) =>
                prebook_offer.model_group_id.includes(model.model_group_id)
              )
          );
          setshowsPBMmodelPayout(true);
          setcPBMrows(prebook_offer.payout_details.rangevalues);
        }

        setshowsPRMR(true);
        setMRrows(prebook_offer.payout_details.maximumvalues);
      } else if (Stype === "Target Based") {
        const response = await axios.get(`/target_based/${Sid}`);
        const SchemeData = response.data;
        const scheme = SchemeData.scheme_master;

        setInput({
          schemename: scheme.scheme_name,
          mainschemename: scheme.main_scheme_name,
          schemeperoid: scheme.period_id,
          schemetype: scheme.scheme_type_id,
          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payoutsettlement: scheme.payout_settlement,
          paymentcalculation: scheme.payout_calculation,
          payouttype: scheme.payout_type,
          imei: scheme.imei_flag,
          opc: scheme.opc_category,
          excludedealerflag: scheme.exclude_dealer_flag,
          specificdealerflag: scheme.specific_dealer_flag,
          excludemodeltype: scheme.exclude_modal_type,
          excludemodelflag: scheme.exclude_modal_flag,
          excludemodelid: scheme.exclude_modal_id,
          emieligibleflag: scheme.emi_eligible_flag,
        });
        if (scheme.exclude_modal_flag == "yes"){
          const modelOptions = scheme.exclude_modal_type === "Single"
          ?Array.isArray(Model)&& Model.length > 0 ?  Model?.map(item => ({ value: item.model_id, label: item.model_name })): [] 
          :  scheme.exclude_modal_type === "Multiple" && Array.isArray(ModelGroup) && ModelGroup.length > 0
            ?  Array.isArray(ModelGroup) && ModelGroup.length > 0 ? ModelGroup.map(item => ({ value: item.model_group_id, label: item.model_group_name })): [] 
            : [];
          console.log(modelOptions);
          setModelOptions(modelOptions);
          const tempexclude = scheme.exclude_modal_id;
        setshowmodeltype(true); 
      
        }
        const TargetData = SchemeData.target_based.target_type.map(
          (TB, index) => ({
            TB: TB.toString(),
            payout: SchemeData.target_based.payout[index]?.toString() || "0",
          })
        );
        setTBRows(TargetData);
      }
    } catch (error) {
      console.error("Error fetching Model data:", error);
    } finally {
      setSchemeLoad(false);
    }
  };
 
  
  

  
  
  

  const fetchmodel = async () => {
    try {
      const response = await axios.get("/model/");
      const ModelData = response.data;
      setModel(ModelData);
      setmModelLoad(false);
      console.log(Model);

      // setModelLoad(false);
    } catch (error) {
      console.error("Error fetching Model data:", error);
    }
  };

  const fetchSchemePeriod = async () => {
    try {
      const response = await axios.get("/scheme_period/");
      setSchemePeriod(response.data);
      setschemeperiodLoad(false);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const fetchTargets = async () => {
    try {
      const response = await axios.get("/target/");
      setTarget(response.data);
      settargetLoad(false);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const fetchapplicableto = async () => {
    try {
      const response = await axios.get("/applicable_to/");
      const applicabletoData = response.data;
      setapplicableto(applicabletoData);
      setapplicabletoLoad(false);
    } catch (error) {
      console.error("Error fetching applicableto data:", error);
    }
  };

  const fetchschemetype = async () => {
    try {
      const response = await axios.get("/scheme_type/");
      const schemetypeData = response.data;
      setschemetype(schemetypeData);
      setschemetypeLoad(false);
    } catch (error) {
      console.error("Error fetching applicableto data:", error);
    }
  };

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

  const fetchmodelGroup = async () => {
    try {
      const response = await axios.get("/modelgroup/");
      const ModelGroupData = response.data;
      setModelGroup(ModelGroupData);
      setModelGroupLoad(false);
      // console.log(ModelGroupData)
    } catch (error) {
      console.error("Error fetching Model data:", error);
    }
  };

  const fetchPriceband = async () => {
    try {
      const response = await axios.get("/priceband/");
      const PricebandData = response.data;
      setPriceband(PricebandData);
      setPricebandLoad(false);
      // console.log(PricebandData);
    } catch (error) {
      console.error("Error fetching Model data:", error);
    }
  };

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
    "Target Based": "Target Based",
  };

  // for Sell-In on Invoice  single model

  const [SSrows, setSSRows] = useState([{ model: "", payout: "" }]); // for Sell-In on Invoice  single model

  const handleSSInputChange = (index, field, value) => {
    if (field === "model") {
      if (SSrows.some((row, i) => i !== index && row.model === value)) {
        Swal.fire({
          icon: "error",
          text: "Model must be unique...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    } else if (field === "payout") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    if (field === "payout" && Input.payouttype === "Percentage") {
      if (value > 100) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be greater than 100...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = SSrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setSSRows(newRows);
  };

  const handleDeleteSSRow = (index) => {
    const newRows = SSrows.filter((row, i) => i !== index);
    setSSRows(newRows);
  };
  const handleAddSSRow = () => {
    setSSRows([...SSrows, { model: "", payout: "" }]);
  };

  // for Sell-In on Invoice  multiple

  const [SMrows, setSMRows] = useState([{ model: "", payout: "" }]);

  const handleSMInputChange = (index, field, value) => {
    if (field === "model") {
      if (SMrows.some((row, i) => i !== index && row.model === value)) {
        Swal.fire({
          icon: "error",
          text: "Model Group must be unique...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    } else if (field === "payout") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    if (field === "payout" && Input.payouttype === "Percentage") {
      if (value > 100) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be greater than 100...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }
    const newRows = SMrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setSMRows(newRows);
  };
  const handleDeleteSMRow = (index) => {
    const newRows = SMrows.filter((row, i) => i !== index);
    setSMRows(newRows);
  };
  const handleAddSMRow = () => {
    setSMRows([...SMrows, { model: "", payout: "" }]);
  };

  const [SIYes, setSIYes] = useState([{ from: "", to: "", payout: "" }]);

  const handleSIYesInputChange = (index, field, value) => {
    if (field === "payout") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "payout cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      } else if (value > 100) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be greater than 100.",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = SIYes.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setSIYes(newRows);
  };

  const handleSIYesInputBlur = (index, field) => {
    const newRows = [...SIYes];
    const currentRow = newRows[index];

    if (field === "from" || field === "to") {
      const fromValue = parseFloat(currentRow.from);
      const toValue = parseFloat(currentRow.to);

      if (fromValue >= toValue) {
        Swal.fire({
          icon: "error",
          text: "From must be less than Range To...",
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

    setSIYes(newRows);
  };
  const handleDeleteSIYesRow = (index) => {
    const newRows = SIYes.filter((row, i) => i !== index);
    setSIYes(newRows);
  };
  const handleAddSIYesRow = () => {
    setSIYes([...SIYes, { from: "", to: "", payout: "" }]);
  };

  //maximum payout details

  const [showsSIYesMR, setshowsSIYesMR] = useState(false);

  // maximum range payout sell out payout
  const setSIYesmaximumrangepayout = () => {
    const toValues = SIYes.map((row) => parseFloat(row.to));
    const maxto = Math.max(...toValues);

    if (maxto !== 0) {
      setSIYesMR([{ from: maxto + 1, to: 100000, payout: "", max: maxto }]);
      setshowsSIYesMR(true);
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

  const [SIYesMR, setSIYesMR] = useState([
    { from: "", to: "", payout: "", max: "" },
  ]);

  const handleSIYesMRInputChange = (index, field, value) => {
    if (field === "payout") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "payout cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      } else if (value > 100) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be greater than 100.",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = SIYesMR.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setSIYesMR(newRows);
  };

  //Sell-in Bonanza single
  const [SBSrows, setSBSRows] = useState([{ model: "", points: "" }]);
  const handleInputSBSChange = (index, field, value) => {
    if (field === "model") {
      if (SBSrows.some((row, i) => i !== index && row.model === value)) {
        Swal.fire({
          icon: "error",
          text: "Model must be unique...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    } else if (field === "points") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "points cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = SBSrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setSBSRows(newRows);
  };
  const handleDeleteSBSRow = (index) => {
    const newRows = SBSrows.filter((row, i) => i !== index);
    setSBSRows(newRows);
  };
  const handleSBSAddRow = () => {
    setSBSRows([...SBSrows, { points: "", model: "" }]);
  };
  const [showsSBSpayout, setshowsSBSpayout] = useState(false); // for cumalitive enable

  //Sell-in Bonanza cumalitive single
  const [csbsrows, setcsbsrows] = useState([{ cpoints: "", payout: "" }]);
  const handleCPSInputChange = (index, field, value) => {
    // Update state without validation
    const newRows = csbsrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setcsbsrows(newRows);
  };

  const handleCPSInputBlur = (index, field) => {
    const value = csbsrows[index][field];

    if (field === "cpoints") {
      // Check for uniqueness on blur
      if (csbsrows.some((row, i) => i !== index && row.cpoints === value)) {
        Swal.fire({
          icon: "error",
          text: "Points must be unique...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    if (field === "payout") {
      // Validate payout on blur
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }

      if (Input.payouttype === "Percentage" && value > 100) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be greater than 100...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }
  };

  const handleDeleteCPSRow = (index) => {
    const newRows = csbsrows.filter((row, i) => i !== index);
    setcsbsrows(newRows);
  };
  const handleCPSAddRow = () => {
    setcsbsrows([...csbsrows, { cpoints: "", payout: "" }]);
  };

  //Sell-in Bonanza multiple
  const [SBMrows, setSBMrows] = useState([{ model: "", points: "" }]);
  const handleSBMInputChange = (index, field, value) => {
    if (field === "model") {
      if (SBMrows.some((row, i) => i !== index && row.model === value)) {
        Swal.fire({
          icon: "error",
          text: "Model Group must be unique...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    } else if (field === "points") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "points cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = SBMrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setSBMrows(newRows);
  };
  const handleDeleteSBMRow = (index) => {
    const newRows = SBMrows.filter((row, i) => i !== index);
    setSBMrows(newRows);
  };
  const [showsSBMpayout, setshowsSBMpayout] = useState(false); //enable
  const handleSBMAddRow = () => {
    setSBMrows([...SBMrows, { model: "", points: "" }]);
  };

  //Sell-in Bonanza multiple cumalitvie
  const [cSBMrows, setcSBMrows] = useState([{ cpoints: "", payout: "" }]);
  const handleCPMInputChange = (index, field, value) => {
    const newRows = cSBMrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setcSBMrows(newRows);
  };
  const handleCPMInputBlur = (index, field) => {
    const value = cSBMrows[index][field];

    if (field === "cpoints") {
      // Validate uniqueness of points on blur
      if (cSBMrows.some((row, i) => i !== index && row.cpoints === value)) {
        Swal.fire({
          icon: "error",
          text: "Points must be unique...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    if (field === "payout") {
      // Validate payout on blur
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }

      if (Input.payouttype === "Percentage" && value > 100) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be greater than 100...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }
  };

  const handleDeleteCPMRow = (index) => {
    const newRows = cSBMrows.filter((row, i) => i !== index);
    setcSBMrows(newRows);
  };
  const handleCPMAddRow = () => {
    setcSBMrows([...cSBMrows, { cpoints: "", payout: "" }]);
  };

  // for Sell-out Bonanza single
  const [SOBSrows, setSOBSrows] = useState([
    { model: "", rfrom: "", rto: "", payout: "" },
  ]);

  const handleSOBSInputChange = (index, field, value) => {
    if (field === "payout") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    if (field === "payout" && Input.payouttype === "Percentage") {
      if (value > 100) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be greater than 100...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    let newRows = [...SOBSrows];

    if (field === "model") {
      let lastMatchingModelRow = null;
      for (let i = 0; i < index; i++) {
        if (newRows[i].model === value) {
          lastMatchingModelRow = newRows[i];
        }
      }

      if (lastMatchingModelRow) {
        const newRfrom = parseFloat(lastMatchingModelRow.rto) + 1;
        newRows[index] = { ...newRows[index], model: value, rfrom: newRfrom };
      } else {
        newRows[index] = { ...newRows[index], model: value };
      }
    } else {
      newRows[index] = { ...newRows[index], [field]: value };
    }

    setSOBSrows(newRows);
  };

  const handleSOBSInputBlur = (index, field) => {
    const newRows = [...SOBSrows];
    const currentRow = newRows[index];

    if (field === "rfrom" || field === "rto") {
      const rfromValue = parseFloat(currentRow.rfrom);
      const rtoValue = parseFloat(currentRow.rto);

      if (rfromValue >= rtoValue) {
        Swal.fire({
          icon: "error",
          text: "Range From must be less than Range To...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }

      if (index > 0) {
        const prevRow = newRows[index - 1];
        if (parseFloat(prevRow.rto) >= rfromValue) {
          Swal.fire({
            icon: "error",
            text: "Range To in the previous row must be less than Range From in the current row...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }

      if (index < newRows.length - 1) {
        const nextRow = newRows[index + 1];
        if (rtoValue >= parseFloat(nextRow.rfrom)) {
          Swal.fire({
            icon: "error",
            text: "Range To in the current row must be less than Range From in the next row...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }
    }

    setSOBSrows(newRows);
  };

  const handleDeleteSOBSRow = (index) => {
    const newRows = SOBSrows.filter((row, i) => i !== index);
    setSOBSrows(newRows);
  };
  const handleAddSOBSRow = () => {
    setSOBSrows([...SOBSrows, { model: "", rfrom: "", rto: "", payout: "" }]);
  };

  const [SOBMrows, setSOBMrows] = useState([
    { model: "", rfrom: "", rto: "", payout: "" },
  ]); // for range  multiple model
  const handleSOBMInputChange = (index, field, value) => {
    if (field === "payout") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "payout cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    if (field === "payout" && Input.payouttype === "Percentage") {
      if (value > 100) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be greater than 100...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    // const newRows = SOBMrows.map((row, i) =>
    //     i === index ? { ...row, [field]: value } : row
    // );

    let newRows = [...SOBMrows];

    if (field === "model") {
      let lastMatchingModelRow = null;
      for (let i = 0; i < index; i++) {
        if (newRows[i].model === value) {
          lastMatchingModelRow = newRows[i];
        }
      }

      if (lastMatchingModelRow) {
        const newRfrom = parseFloat(lastMatchingModelRow.rto) + 1;
        newRows[index] = { ...newRows[index], model: value, rfrom: newRfrom };
      } else {
        newRows[index] = { ...newRows[index], model: value };
      }
    } else {
      newRows[index] = { ...newRows[index], [field]: value };
    }
    setSOBMrows(newRows);
  };
  const handleSOBMInputBlur = (index, field) => {
    const newRows = [...SOBMrows];
    const currentRow = newRows[index];

    if (field === "rfrom" || field === "rto") {
      const rfromValue = parseFloat(currentRow.rfrom);
      const rtoValue = parseFloat(currentRow.rto);

      if (rfromValue >= rtoValue) {
        Swal.fire({
          icon: "error",
          text: "Range From must be less than Range To...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }

      if (index > 0) {
        const prevRow = newRows[index - 1];
        if (parseFloat(prevRow.rto) >= rfromValue) {
          Swal.fire({
            icon: "error",
            text: "Range To in the previous row must be less than Range From in the current row...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }

      if (index < newRows.length - 1) {
        const nextRow = newRows[index + 1];
        if (rtoValue >= parseFloat(nextRow.rfrom)) {
          Swal.fire({
            icon: "error",
            text: "Range To in the current row must be less than Range From in the next row...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }
    }

    setSOBMrows(newRows);
  };
  const handleDeleteSOBMRow = (index) => {
    const newRows = SOBMrows.filter((row, i) => i !== index);
    setSOBMrows(newRows);
  };
  const handleAddSOBMRow = () => {
    setSOBMrows([...SOBMrows, { model: "", rfrom: "", rto: "", payout: "" }]);
  };

  const [showsSOB, setshowsSOB] = useState(false);
  // maximum range payout sell out payout
  const setmaximumrangepayout = () => {
    let uniqueModels = {};
    let flag = 0;

    if (Input.model == "Single") {
      SOBSrows.forEach((row) => {
        if (row.model) {
          const rtoValue = row.rto ? parseFloat(row.rto) : (flag = 1 || 0);
          if (!uniqueModels[row.model] || uniqueModels[row.model] < rtoValue) {
            uniqueModels[row.model] = rtoValue;
          }
        }
      });
    } else if (Input.model == "Multiple") {
      SOBMrows.forEach((row) => {
        if (row.model) {
          const rtoValue = row.rto ? parseFloat(row.rto) : (flag = 1 || 0);
          if (!uniqueModels[row.model] || uniqueModels[row.model] < rtoValue) {
            uniqueModels[row.model] = rtoValue;
          }
        }
      });
    }

    const newSOBMRProws = Object.keys(uniqueModels).map((model) => ({
      model: model,
      max: uniqueModels[model],
      rfrom: uniqueModels[model] + 1,
      rto: "100000",
      payout: "",
    }));

    if (flag == 0) {
      setSOBMRProws(newSOBMRProws.reverse());
      setshowsSOB(true);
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

  const [SOBMRProws, setSOBMRProws] = useState([
    { model: "", max: "", rfrom: "", rto: 100000, payout: "" },
  ]);

  const handleSOBMRPInputChange = (index, field, value) => {
    if (field === "payout") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    if (field === "payout" && Input.payouttype === "Percentage") {
      if (value > 100) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be greater than 100...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = SOBMRProws.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );

    setSOBMRProws(newRows);
  };
  //Oppo Premier club
  const [OPCmodel, setOPCmodel] = useState("");
  const [OPCrows, setOPCrows] = useState([{ slab: "", payout: "" }]);
  const handleOPCInputChange = (index, field, value) => {
    const newRows = OPCrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setOPCrows(newRows);
  };

  // Validate on blur
  const handleOPCInputBlur = (index, field) => {
    const value = OPCrows[index][field];

    if (field === "slab") {
      // Check if slab is unique
      if (OPCrows.some((row, i) => i !== index && row.slab === value)) {
        Swal.fire({
          icon: "error",
          text: "Slab must be unique...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    if (field === "payout") {
      // Validate payout
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }

      if (Input.payouttype === "Percentage" && value > 100) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be greater than 100...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }
  };
  const handleDeleteOPCRow = (index) => {
    const newRows = OPCrows.filter((row, i) => i !== index);
    setOPCrows(newRows);
  };
  const handleAddOPCRow = () => {
    setOPCrows([...OPCrows, { slab: "", payout: "" }]);
  };

  const [OPCPBrows, setOPCPBrows] = useState([
    { slab: "", ltcf: "", gtcf: "" },
  ]);
  const handleOPCPBInputChange = (index, field, value) => {
    const newRows = OPCPBrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setOPCPBrows(newRows);
  };

  // Validate on blur
  const handleOPCPBInputBlur = (index, field) => {
    const value = OPCPBrows[index][field];

    if (field === "slab") {
      // Check if slab is unique
      if (OPCPBrows.some((row, i) => i !== index && row.slab === value)) {
        Swal.fire({
          icon: "error",
          text: "Slab must be unique...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    if (field === "ltcf" || field === "gtcf") {
      // Validate ltcf and gtcf values
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: `${
            field === "ltcf" ? "Less than" : "Greater than"
          } cutoff value cannot be negative...`,
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }
  };

  const handleDeleteOPCPBRow = (index) => {
    const newRows = OPCPBrows.filter((row, i) => i !== index);
    setOPCPBrows(newRows);
  };
  const handleAddOPCPBRow = () => {
    setOPCPBrows([...OPCPBrows, { slab: "", ltcf: "", gtcf: "" }]);
  };

  // NPO Addl Sell-Out cutoff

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
      console.log(updatedUnits);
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

  const [showsNPOmodelPayout, setshowsNPOmodelPayout] = useState(false);

  // NPO Addl Sell-Out cutoff

  const [NPOrows, setNPOrows] = useState([
    { rfrom: "", rto: "", Apayout: "", Maxcutoff: "" },
  ]);
  const handleNPOInputChange = (index, field, value) => {
    if (field === "Apayout" || field === "Maxcutoff") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "payout cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    if (field === "Apayout" && Input.payouttype === "Percentage") {
      if (value > 100) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be greater than 100...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = NPOrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setNPOrows(newRows);
    console.log(NPOrows);
  };

  const handleNPOInputBlur = (index, field) => {
    const newRows = [...NPOrows];
    const currentRow = newRows[index];

    if (field === "rfrom" || field === "rto") {
      const rfromValue = parseFloat(currentRow.rfrom);
      const rtoValue = parseFloat(currentRow.rto);

      if (rfromValue >= rtoValue) {
        Swal.fire({
          icon: "error",
          text: "Range From must be less than Range To...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }

      if (index > 0) {
        const prevRow = newRows[index - 1];
        if (parseFloat(prevRow.rto) >= rfromValue) {
          Swal.fire({
            icon: "error",
            text: "Range To in the previous row must be less than Range From in the current row...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }

      if (index < newRows.length - 1) {
        const nextRow = newRows[index + 1];
        if (rtoValue >= parseFloat(nextRow.rfrom)) {
          Swal.fire({
            icon: "error",
            text: "Range To in the current row must be less than Range From in the next row...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }
    }

    setNPOrows(newRows);
  };

  const handleDeleteNPORow = (index) => {
    const newRows = NPOrows.filter((row, i) => i !== index);
    setNPOrows(newRows);
  };
  const handleAddNPORow = () => {
    const lastRow = NPOrows[NPOrows.length - 1];
    const newRfrom = lastRow.rto ? parseFloat(lastRow.rto) + 1 : "";
    const newRow = { rfrom: newRfrom, rto: "", Apayout: "", Maxcutoff: "" };

    setNPOrows([...NPOrows, newRow]);
  };

  const [showsNPOMR, setshowsNPOMR] = useState(false);

  // maximum range payout sell out payout
  const setNPOmaximumrangepayout = () => {
    const rtoValues = NPOrows.map((row) => parseFloat(row.rto));
    const maxrto = Math.max(...rtoValues);

    if (maxrto !== 0) {
      setNPOMRrows([
        {
          rfrom: maxrto + 1,
          rto: 100000,
          Apayout: "",
          Maxcutoff: "",
          max: maxrto,
        },
      ]);
      setshowsNPOMR(true);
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

  const [NPOMRrows, setNPOMRrows] = useState([
    { rfrom: "", rto: 100000, Apayout: "", Maxcutoff: "", max: "" },
  ]);

  const handleNPOMRInputChange = (index, field, value) => {
    if (field === "Apayout" || field === "Maxcutoff") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "payout cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    if (field === "Apayout" && Input.payouttype === "Percentage") {
      if (value > 100) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be greater than 100...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = NPOMRrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setNPOMRrows(newRows);
  };
  // Retailer Booster

  const [RBrows, setRBrows] = useState([{ slab: "", payout: "" }]);
  const handleRBInputChange = (index, field, value) => {
    if (field === "slab" || field === "payout") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    if (field === "payout" && Input.payouttype === "Percentage") {
      if (value > 100) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be greater than 100...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = RBrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setRBrows(newRows);
  };
  const handleRBInputBlur = (index, field) => {
    if (field === "slab") {
      const value = RBrows[index].slab;
      if (RBrows.some((row, i) => i !== index && row.slab === value)) {
        Swal.fire({
          icon: "error",
          text: "Slab must be unique...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
      }
    }
  };
  const handleDeleteRBRow = (index) => {
    const newRows = RBrows.filter((row, i) => i !== index);
    setRBrows(newRows);
  };
  const handleAddRBRow = () => {
    setRBrows([...RBrows, { slab: "", payout: "" }]);
  };

  //IOT Sell-In Slab Scheme
  const [ISImodel, setISImodel] = useState({ modeltype: "", model: "" });
  const [ISIRow, setISIRow] = useState([{ slab: "", payout: "" }]);

  const handleISIInputChange = (index, field, value) => {
    if (field === "slab" || field === "payout") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    if (field === "payout" && Input.payouttype === "Percentage") {
      if (value > 100) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be greater than 100...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = ISIRow.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setISIRow(newRows);
  };

  const handleSlabBlur = (index) => {
    const currentSlab = ISIRow[index].slab;

    // Check if the slab value exists in any other row
    const isDuplicate = ISIRow.some(
      (row, i) => i !== index && row.slab === currentSlab
    );

    if (isDuplicate) {
      Swal.fire({
        icon: "error",
        text: "Slab value must be unique...",
        type: "error",
        timer: 2000,
        showConfirmButton: false,
      });

      // Reset the slab value if it's a duplicate
      const newRows = ISIRow.map((row, i) =>
        i === index ? { ...row, slab: "" } : row
      );
      setISIRow(newRows);
    }
  };

  const handleDeleteISIRow = (index) => {
    const newRows = ISIRow.filter((row, i) => i !== index);
    setISIRow(newRows);
  };
  const handleAddISIRow = () => {
    setISIRow([...ISIRow, { slab: "", payout: "" }]);
  };

  // for Special Sell-Out  single model
  const [flatmargin, setFlatmargin] = useState("Flat Margin");
  // const [fixedamount, setFixedAmount] = useState("Fixed Amount");
  const [SSOmodel, setSSOmodel] = useState("");
  const [SSOSRow, setSSOSRow] = useState([{ model: "", payout: "" }]); // for Special Sell-Out  single model
  const handleSSOSInputChange = (index, field, value) => {
    if (field === "model") {
      if (SSOSRow.some((row, i) => i !== index && row.model === value)) {
        Swal.fire({
          icon: "error",
          text: "Model  must be unique...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    } else if (field === "payout") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "payout cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    if (field === "payout" && Input.payouttype === "Percentage") {
      if (value > 100) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be greater than 100...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = SSOSRow.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setSSOSRow(newRows);
  };
  const handleDeleteSSOSRow = (index) => {
    const newRows = SSOSRow.filter((row, i) => i !== index);
    setSSOSRow(newRows);
  };
  const handleAddSSOSRow = () => {
    // console.log("addclicked");
    setSSOSRow([...SSOSRow, { model: "", payout: "" }]);
  };

  // for Special Sell-Out  multiple

  const [SSOMrows, setSSOMrows] = useState([{ model: "", payout: "" }]);
  const handleSSOMInputChange = (index, field, value) => {
    if (field === "model") {
      if (SSOMrows.some((row, i) => i !== index && row.model === value)) {
        Swal.fire({
          icon: "error",
          text: "Model  must be unique...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    } else if (field === "payout") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "payout cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    } else if (field === "payout" && Input.payouttype === "Percentage") {
      if (value > 100) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be greater than 100...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }
    const newRows = SSOMrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setSSOMrows(newRows);
  };
  const handleDeleteSSOMRow = (index) => {
    const newRows = SSOMrows.filter((row, i) => i !== index);
    setSSOMrows(newRows);
  };
  const handleAddSSOMRow = () => {
    setSSOMrows([...SSOMrows, { model: "", payout: "" }]);
  };

  // for Addtional Payout for OEC Outlets

  const [ADPmodel, setADPmodel] = useState();
  const [ADPRow, setADPRow] = useState([{ value: "", payout: "" }]);
  const handlADPInputChange = (index, field, value) => {
    if (field === "payout" || field === "value") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "values cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    if (field === "payout" && Input.payouttype === "percentage") {
      if (value > 100) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be greater than 100...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    const newRows = ADPRow.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setADPRow(newRows);
  };
  const handleValueBlur = (index) => {
    const currentValue = ADPRow[index].value;

    // Check if the value exists in any other row
    const isDuplicate = ADPRow.some(
      (row, i) => i !== index && row.value === currentValue
    );

    if (isDuplicate) {
      Swal.fire({
        icon: "error",
        text: "Value must be unique...",
        type: "error",
        timer: 2000,
        showConfirmButton: false,
      });

      // Reset the value if it's a duplicate
      const newRows = ADPRow.map((row, i) =>
        i === index ? { ...row, value: "" } : row
      );
      setADPRow(newRows);
    }
  };
  const handleDeleteADPRow = (index) => {
    const newRows = ADPRow.filter((row, i) => i !== index);
    setADPRow(newRows);
  };
  const handleAddADPRow = () => {
    setADPRow([...ADPRow, { value: "", payout: "" }]);
  };

  //Prebook Offer single
  const [PBSrows, setPBSrows] = useState([
    {
      slabfrom: "",
      slabto: "",
    },
  ]);
  const handleInputPBSChange = (index, field, value) => {
    setPBSrows((prevRows) => {
      const newRows = prevRows.map((row, i) =>
        i === index ? { ...row, [field]: value } : row
      );
      return newRows;
    });
    console.log(PBSrows);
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
    const lastRow = PBSrows[PBSrows.length - 1];
    const newRfrom = lastRow.slabto ? parseFloat(lastRow.slabto) + 1 : "";
    const newRow = { slabfrom: newRfrom, slabto: "" };

    setPBSrows([...PBSrows, newRow]);
  };
  const [showsPBSpayout, setshowsPREModel] = useState(true); // for cumalitive enable
  const [showsPBSmodelPayout, setShowsPBSmodelPayout] = useState(false); //for cumalative payout model enable
  // const [selectedValue, setSelectedValue] = useState([]);
  const onSelect = (selectedList, selectedItem) => {
    setSelectedValue(selectedList);
    setSelectedModels(selectedList);
    console.log(selectedValue);
  };

  const onRemove = (selectedList, removedItem) => {
    setSelectedValue(selectedList);
    setSelectedModels(selectedList);
  };

  // const [selectedModels, setSelectedModels] = useState([]);

  //Prebook Offer Multiple
  const [cPBMrows, setcPBMrows] = useState([
    {
      slabfrom: "",
      slabto: "",
    },
  ]);
  const handleInputPBMChange = (index, field, value) => {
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
    const lastRow = cPBMrows[cPBMrows.length - 1];
    const newRfrom = lastRow.slabto ? parseFloat(lastRow.slabto) + 1 : "";
    const newRow = { slabfrom: newRfrom, slabto: "" };

    setcPBMrows([...cPBMrows, newRow]);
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

  //Target Base
  const [TBrows, setTBRows] = useState([{ TB: "", payout: "" }]);

  const handleTBInputChange = (index, field, value) => {
    if (field === "TB") {
      if (TBrows.some((row, i) => i !== index && row.TB === value)) {
        Swal.fire({
          icon: "error",
          text: "Target Type must be unique...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    } else if (field === "payout") {
      if (value < 0) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be negative...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }

    if (field === "payout" && Input.payouttype === "Percentage") {
      if (value > 100) {
        Swal.fire({
          icon: "error",
          text: "Payout cannot be greater than 100...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }
    const newRows = TBrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setTBRows(newRows);
  };
  const handleDeleteTBRow = (index) => {
    const newRows = TBrows.filter((row, i) => i !== index);
    setTBRows(newRows);
  };
  const handleAddTBRow = () => {
    setTBRows([...TBrows, { TB: "", payout: "" }]);
  };
  const updatescheme = () => {
    console.log("flat dealer-------- "+Input.flatdealer)
    console.log("scheme type"+Input.schemetype)
    if (
      Input.schemename != "" &&
      Input.mainschemename != "" &&
      Input.schemeperoid != "" &&
      Input.schemetype != "" &&
      Input.basedon != "" &&
      Input.model != "" &&
      Input.productcategory != "" &&
      Input.applicableto != "" &&
      Input.payoutsettlement != "" &&
      Input.paymentcalculation != "" &&
      Input.payouttype != "" &&
      Input.imei != "" &&
      Input.excludedealerflag &&
      Input.specificdealerflag &&
      Input.flatdealer
    ) {
      if (Input.schemetype === "Sell-In on Invoice") {
        let modelArray = [];
        let payoutArray = [];
        let fromArray = [];
        let toArray = [];
        let mpayoutArray = [];
        let payoutdetails = {};
        let flag = 0;
        if (Input.model === "Single") {
          SSrows.forEach((item) => {
            if (item.model != "" && item.payout != "") {
              modelArray.push(parseFloat(item.model));
              payoutArray.push(parseFloat(item.payout));
            }
          });
        } else if (Input.model === "Multiple") {
          SMrows.forEach((item) => {
            if (item.model != "" && item.payout != "") {
              modelArray.push(parseFloat(item.model));
              payoutArray.push(parseFloat(item.payout));
            }
          });
        }

        if (selectedSellinCCategory === "Yes") {
          SIYes.forEach((item) => {
            if (item.from != "" && item.to != "" && item.payout != "") {
              fromArray.push(parseFloat(item.from));
              toArray.push(parseFloat(item.to));
              mpayoutArray.push(parseFloat(item.payout));
            }
          });

          SIYesMR.forEach((item) => {
            if (item.from != "" && item.to != "" && item.payout != "") {
              fromArray.push(parseFloat(item.from));
              toArray.push(parseFloat(item.to));
              mpayoutArray.push(parseFloat(item.payout));
            } else {
              flag = 1;
            }
          });

          payoutdetails = {
            rangevalues: SIYes,
            maximumvalues: SIYesMR,
          };
        }

        if (
          (selectedSellinCCategory === "No" &&
            (modelArray.length === 0 || payoutArray.length === 0)) ||
          (selectedSellinCCategory === "Yes" &&
            (fromArray.length === 0 ||
              toArray.length === 0 ||
              mpayoutArray.length === 0 ||
              flag == 1))
        ) {
          Swal.fire({
            icon: "error",
            text: "Please Give payout values  ...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
        } else {
          try {
            axios
              .put(`/sellinoninvoice/${Sid}`, {
                schemename: Input.schemename,
                main_scheme_name: Input.mainschemename,
                schemeperiod: Input.schemeperoid,
                schemetype: Input.schemetype,
                BasedOn: Input.basedon,
                modelcategory: Input.model,
                productcategory: Input.productcategory,
                applicableto: Input.applicableto,
                opc: Input.opc,
                payoutsettlement: Input.payoutsettlement,
                payoutcalculation: Input.paymentcalculation,
                payouttype: Input.payouttype,
                imeiflag: Input.imei,
                sellincategory: selectedSellinCCategory,
                model: modelArray,
                payout: payoutArray,
                from: fromArray,
                to: toArray,
                payoutpercentage: mpayoutArray,
                payoutdetails: payoutdetails,
                exclude_dealer_flag: Input.excludedealerflag,
                specific_dealer_flag: Input.specificdealerflag,
                exclude_modal_flag: Input.excludemodelflag,
                exclude_modal_id: Input.excludemodelid, 
                exclude_modal_type: Input.excludemodeltype,  
                emi_eligible_flag: Input.emieligibleflag, 
              })
              .then((res) => {
                if (res.data.success === 1) {
                  Swal.fire({
                    icon: "success",
                    text: "Scheme Updated",
                    type: "success",
                    timer: 2000,
                    showConfirmButton: false,
                  });
                  setTimeout(() => {
                    // navigate("/scheme");
                    navigate(`/termsandconditions/?id=${Sid}&speriod=${Input.schemeperoid}`);
                  }, 2000);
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
      } else if (Input.schemetype === "Sell-out Bonanza") {
        let modelArray = [];
        let rfromArray = [];
        let rtoArray = [];
        let payoutArray = [];
        let Payoutdetails = {};
        let flag = 0;
        if (Input.model === "Single") {
          SOBSrows.forEach((item) => {
            if (
              item.model != "" &&
              item.rfrom != "" &&
              item.rto != "" &&
              item.payout != ""
            ) {
              modelArray.push(parseFloat(item.model));
              rfromArray.push(parseFloat(item.rfrom));
              rtoArray.push(parseFloat(item.rto));
              payoutArray.push(parseFloat(item.payout));
            } else {
              Swal.fire({
                icon: "error",
                text: "Please fill payout details..",
                type: "error",
                timer: 2000,
                showConfirmButton: false,
              });
              flag = 1;
            }
          });
          Payoutdetails = {
            rangevalues: SOBSrows,
            maximumvalues: SOBMRProws,
          };
        } else if (Input.model === "Multiple") {
          SOBMrows.forEach((item) => {
            if (
              item.model != "" &&
              item.rfrom != "" &&
              item.rto != "" &&
              item.payout != ""
            ) {
              modelArray.push(parseFloat(item.model));
              rfromArray.push(parseFloat(item.rfrom));
              rtoArray.push(parseFloat(item.rto));
              payoutArray.push(parseFloat(item.payout));
            } else {
              Swal.fire({
                icon: "error",
                text: "Please fill payout details..",
                type: "error",
                timer: 2000,
                showConfirmButton: false,
              });
              flag = 1;
            }
          });

          Payoutdetails = {
            rangevalues: SOBMrows,
            maximumvalues: SOBMRProws,
          };
        }

        SOBMRProws.forEach((item) => {
          if (
            item.model != "" &&
            item.rfrom != "" &&
            item.rto != "" &&
            item.payout != ""
          ) {
            modelArray.push(parseFloat(item.model));
            rfromArray.push(parseFloat(item.rfrom));
            rtoArray.push(parseFloat(item.rto));
            payoutArray.push(parseFloat(item.payout));
          } else {
            Swal.fire({
              icon: "error",
              text: "Please fill maximum range payout details..",
              type: "error",
              timer: 2000,
              showConfirmButton: false,
            });
            flag = 1;
          }
        });

        if (flag == 0) {
          try {
            axios
              .put(`/sell_out_bonanza/${Sid}`, {
                schemename: Input.schemename,
                main_scheme_name: Input.mainschemename,
                schemeperiod: Input.schemeperoid,
                schemetype: Input.schemetype,
                BasedOn: Input.basedon,
                modelcategory: Input.model,
                productcategory: Input.productcategory,
                applicableto: Input.applicableto,
                opc: Input.opc,
                payoutsettlement: Input.payoutsettlement,
                payoutcalculation: Input.paymentcalculation,
                exclude_dealer_flag: Input.excludedealerflag,
                specific_dealer_flag: Input.specificdealerflag,
                exclude_modal_flag: Input.excludemodelflag,
                exclude_modal_id: Input.excludemodelid, 
                exclude_modal_type: Input.excludemodeltype,   
                emi_eligible_flag: Input.emieligibleflag, 
                payouttype: Input.payouttype,
                imeiflag: Input.imei,
                model: modelArray,
                rangefrom: rfromArray,
                rangeto: rtoArray,
                payout: payoutArray,
                payoutdetails: Payoutdetails,
              })
              .then((res) => {
                if (res.data.success === 1) {
                  Swal.fire({
                    icon: "success",
                    text: "Scheme Updated",
                    type: "success",
                    timer: 2000,
                    showConfirmButton: false,
                  });
                  setTimeout(() => {
                    navigate(`/termsandconditions/?id=${Sid}&speriod=${Input.schemeperoid}`);
                  }, 2000);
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
      } else if (Input.schemetype === "Sell-in Bonanza") {
        let modelArray = [];
        let pointArray = [];
        let cumpointArray = [];
        let payoutArray = [];

        if (Input.model === "Single") {
          SBSrows.forEach((item) => {
            if (item.model != "" && item.points != "") {
              modelArray.push(parseFloat(item.model));
              pointArray.push(parseFloat(item.points));
            }
          });

          csbsrows.forEach((item) => {
            if (item.cpoints != "" && item.payout != "") {
              cumpointArray.push(parseFloat(item.cpoints));
              payoutArray.push(parseFloat(item.payout));
            }
          });
        } else if (Input.model === "Multiple") {
          SBMrows.forEach((item) => {
            if (item.model != "" && item.points != "") {
              modelArray.push(parseFloat(item.model));
              pointArray.push(parseFloat(item.points));
            }
          });

          cSBMrows.forEach((item) => {
            if (item.cpoints != "" && item.payout != "") {
              cumpointArray.push(parseFloat(item.cpoints));
              payoutArray.push(parseFloat(item.payout));
            }
          });
        }

        if (
          modelArray.length === 0 ||
          pointArray.length === 0 ||
          cumpointArray.length === 0 ||
          payoutArray.length === 0
        ) {
          Swal.fire({
            icon: "error",
            text: "Please Give CumulativePoints  ...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
        } else {
          try {
            axios
              .put(`/sell_in_bonanza/${Sid}`, {
                schemename: Input.schemename,
                main_scheme_name: Input.mainschemename,
                schemeperiod: Input.schemeperoid,
                schemetype: Input.schemetype,
                BasedOn: Input.basedon,
                modelcategory: Input.model,
                productcategory: Input.productcategory,
                applicableto: Input.applicableto,
                exclude_dealer_flag: Input.excludedealerflag,
                specific_dealer_flag: Input.specificdealerflag,
                exclude_modal_flag: Input.excludemodelflag,
                exclude_modal_id: Input.excludemodelid, 
                exclude_modal_type: Input.excludemodeltype,   
                emi_eligible_flag: Input.emieligibleflag, 
                opc: Input.opc,
                payoutsettlement: Input.payoutsettlement,
                payoutcalculation: Input.paymentcalculation,
                payouttype: Input.payouttype,
                imeiflag: Input.imei,
                model: modelArray,
                modelpoint: pointArray,
                points: cumpointArray,
                payout: payoutArray,
              })
              .then((res) => {
                if (res.data.success === 1) {
                  Swal.fire({
                    icon: "success",
                    text: "Scheme Updated",
                    type: "success",
                    timer: 2000,
                    showConfirmButton: false,
                  });
                  setTimeout(() => {
                    navigate(`/termsandconditions/?id=${Sid}&speriod=${Input.schemeperoid}`);
                  }, 2000);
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
      } else if (Input.schemetype === "NPO Addl Sell-Out") {
        let cutoffArray = [];
        let flatdealer=[];
        let RangefromArray = [];
        let RangetoArray = [];
        let payoutArray = [];
        let MaxcutoffArray = [];
        let result = {};
        let Payoutdetails = {};
        let flag = 0;

        if (Input.model === "All") {
          if(Input.flatdealer === "no"){
            units.forEach((item) => {
              if (item.value != "") {
                cutoffArray.push(parseFloat(item.value));
              }
            });
            NPOrows.forEach((item) => {
              if (
                item.rfrom != "" &&
                item.rto != "" &&
                item.Apayout != "" &&
                item.Maxcutoff != ""
              ) {
                RangefromArray.push(parseFloat(item.rfrom));
                RangetoArray.push(parseFloat(item.rto));
                payoutArray.push(parseFloat(item.Apayout));
                MaxcutoffArray.push(parseFloat(item.Maxcutoff));
                for (let key in item) {
                  if (item.hasOwnProperty(key)) {
                    if (
                      key === "rfrom" ||
                      key === "rto" ||
                      key === "Apayout" ||
                      key === "Maxcutoff"
                    ) {
                      continue;
                    }

                    if (!result[key]) {
                      result[key] = [];
                    }

                    result[key].push(parseFloat(item[key]));
                  }
                }
              }
            });

            NPOMRrows.forEach((item) => {
              if (
                item.rfrom != "" &&
                item.rto != "" &&
                item.Apayout != "" &&
                item.Maxcutoff != "" &&
                item.max != ""
              ) {
                RangefromArray.push(parseFloat(item.rfrom));
                RangetoArray.push(parseFloat(item.rto));
                payoutArray.push(parseFloat(item.Apayout));
                MaxcutoffArray.push(parseFloat(item.Maxcutoff));
                for (let key in item) {
                  if (item.hasOwnProperty(key)) {
                    if (
                      key === "rfrom" ||
                      key === "rto" ||
                      key === "Apayout" ||
                      key === "Maxcutoff" ||
                      key === "max"
                    ) {
                      continue;
                    }

                    if (!result[key]) {
                      result[key] = [];
                    }

                    result[key].push(parseFloat(item[key]));
                  }
                }
              } else {
                Swal.fire({
                  icon: "error",
                  text: "Please fill maximum range payout details..",
                  type: "error",
                  timer: 2000,
                  showConfirmButton: false,
                });
                flag = 1;
              }
            });

            Payoutdetails = {
              rangevalues: NPOrows,
              maximumvalues: NPOMRrows,
            };
          }
        

          if (flag == 0) {
            try {
              axios
                .put(`/npoadditionalsellout/${Sid}`, {
                  schemename: Input.schemename,
                  main_scheme_name: Input.mainschemename,
                  schemeperiod: Input.schemeperoid,
                  schemetype: Input.schemetype,
                  basedon: Input.basedon,
                  modelcategory: Input.model,
                  productcategory: Input.productcategory,
                  applicableto: Input.applicableto,
                  opc: Input.opc,
                  exclude_dealer_flag: Input.excludedealerflag,
                  specific_dealer_flag: Input.specificdealerflag,
                  exclude_modal_flag: Input.excludemodelflag,
                  exclude_modal_id: Input.excludemodelid, 
                  exclude_modal_type: Input.excludemodeltype, 
                  emi_eligible_flag: Input.emieligibleflag,   
                  payoutsettlement: Input.payoutsettlement,
                  payoutcalculation: Input.paymentcalculation,
                  payouttype: Input.payouttype,
                  imeiflag: Input.imei,
                  cutoffslab: cutoffArray,
                  rangefrom: RangefromArray,
                  rangeto: RangetoArray,
                  payout: result,
                  maximumcutoff: MaxcutoffArray,
                  addlpayout: payoutArray,
                  payoutdetails: Payoutdetails,
                  flatdealer: Input.flatdealer,
                })
                .then((res) => {
                  if (res.data.success === 1) {
                    Swal.fire({
                      icon: "success",
                      text: "Scheme Updated",
                      type: "success",
                      timer: 2000,
                      showConfirmButton: false,
                    });
                    setTimeout(() => {
                      navigate(`/termsandconditions/?id=${Sid}&speriod=${Input.schemeperoid}`);
                    }, 2000);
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
      } else if (Input.schemetype === "Retailer Booster") {
        let slabArray = [];
        let payoutArray = [];

        if (Input.model === "All") {
          RBrows.forEach((item) => {
            if (item.slab != "" && item.payout != "") {
              slabArray.push(parseFloat(item.slab));

              payoutArray.push(parseFloat(item.payout));
            }
          });
          try {
            axios
              .put(`/retailer_booster/${Sid}`, {
                schemename: Input.schemename,
                main_scheme_name: Input.mainschemename,
                schemeperiod: Input.schemeperoid,
                schemetype: Input.schemetype,
                BasedOn: Input.basedon,
                modelcategory: Input.model,
                productcategory: Input.productcategory,
                applicableto: Input.applicableto,
                opc: Input.opc,
                exclude_dealer_flag: Input.excludedealerflag,
                specific_dealer_flag: Input.specificdealerflag,
                exclude_modal_flag: Input.excludemodelflag,
                exclude_modal_id: Input.excludemodelid, 
                exclude_modal_type: Input.excludemodeltype,
                emi_eligible_flag: Input.emieligibleflag,    
                payoutsettlement: Input.payoutsettlement,
                payoutcalculation: Input.paymentcalculation,
                payouttype: Input.payouttype,
                imeiflag: Input.imei,
                slab: slabArray,
                payout: payoutArray,
              })
              .then((res) => {
                if (res.data.success === 1) {
                  Swal.fire({
                    icon: "success",
                    text: "Scheme Updated",
                    type: "success",
                    timer: 2000,
                    showConfirmButton: false,
                  });
                  setTimeout(() => {
                    navigate(`/termsandconditions/?id=${Sid}&speriod=${Input.schemeperoid}`);
                  }, 2000);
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
      } else if (Input.schemetype === "Addl Payout for OEC Outlets") {
        let valueArray = [];
        let payoutArray = [];

        ADPRow.forEach((item) => {
          if (item.value !== "" && item.payout !== "") {
            valueArray.push(parseFloat(item.value));
            payoutArray.push(parseFloat(item.payout));
          }
        });

        if (Input.model === "All") {
          setADPmodel("");
        } else if (Input.model === "Single" || Input.model === "Multiple") {
          if (ADPmodel === "") {
            Swal.fire({
              icon: "error",
              text: "Please provide the model values.",
              type: "error",
              timer: 2000,
              showConfirmButton: false,
            });
            return;
          }

          if (valueArray.length === 0 || payoutArray.length === 0) {
            Swal.fire({
              icon: "error",
              text: "Please ensure both value and payout fields are filled.",
              type: "error",
              timer: 2000,
              showConfirmButton: false,
            });
            return;
          }
        }

        try {
          axios
            .put(`/addlpayoutforoecoutlets/${Sid}`, {
              schemename: Input.schemename,
              main_scheme_name: Input.mainschemename,
              schemeperiod: Input.schemeperoid,
              schemetype: Input.schemetype,
              basedon: Input.basedon,
              modelcategory: Input.model,
              productcategory: Input.productcategory,
              applicableto: Input.applicableto,
              opc: Input.opc,
              exclude_dealer_flag: Input.excludedealerflag,
              specific_dealer_flag: Input.specificdealerflag,
              exclude_modal_flag: Input.excludemodelflag,
              exclude_modal_id: Input.excludemodelid, 
              exclude_modal_type: Input.excludemodeltype,   
              payoutsettlement: Input.payoutsettlement,
              payoutcalculation: Input.paymentcalculation,
              emi_eligible_flag: Input.emieligibleflag, 
              payouttype: Input.payouttype,
              imeiflag: Input.imei,
              model: ADPmodel,
              value: valueArray,
              payout: payoutArray,
            })
            .then((res) => {
              if (res.data.success === 1) {
                Swal.fire({
                  icon: "success",
                  text: "Scheme Updated",
                  type: "success",
                  timer: 2000,
                  showConfirmButton: false,
                });
                setTimeout(() => {
                  navigate(`/termsandconditions/?id=${Sid}&speriod=${Input.schemeperoid}`);
                }, 2000);
              } else if (res.data.success === 2) {
                Swal.fire({
                  icon: "error",
                  text: "Scheme Name already exists...",
                  type: "error",
                  timer: 2000,
                  showConfirmButton: false,
                });
              } else if (res.data.success === 10) {
                Swal.fire({
                  icon: "error",
                  text: "Please fill payout values...",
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
      } else if (Input.schemetype === "IOT Sell-In Slab Scheme") {
        let slabArray = [];
        let payoutArray = [];

        ISIRow.forEach((item) => {
          if (item.slab != "" && item.payout != "") {
            slabArray.push(parseFloat(item.slab));
            payoutArray.push(parseFloat(item.payout));
          }
        });

        if (
          ISImodel.model != "" &&
          slabArray.length > 0 &&
          payoutArray.length > 0 &&
          slabArray.length == payoutArray.length
        ) {
          try {
            axios
              .put(`/iot_sell_in_slab_scheme/${Sid}`, {
                schemename: Input.schemename,
                main_scheme_name: Input.mainschemename,
                schemeperiod: Input.schemeperoid,
                schemetype: Input.schemetype,
                BasedOn: Input.basedon,
                model: Productmodel,
                modelcategory: Input.model,
                productcategory: Input.productcategory,
                applicableto: Input.applicableto,
                opc: Input.opc,
                exclude_dealer_flag: Input.excludedealerflag,
                specific_dealer_flag: Input.specificdealerflag,
                exclude_modal_flag: Input.excludemodelflag,
                exclude_modal_id: Input.excludemodelid, 
                exclude_modal_type: Input.excludemodeltype, 
                emi_eligible_flag: Input.emieligibleflag,   
                payoutsettlement: Input.payoutsettlement,
                payoutcalculation: Input.paymentcalculation,
                payouttype: Input.payouttype,
                imeiflag: Input.imei,
                slab: slabArray,
                payout: payoutArray,
                model: ISImodel.model,
              })
              .then((res) => {
                if (res.data.success === 1) {
                  Swal.fire({
                    icon: "success",
                    text: "Scheme Updated",
                    type: "success",
                    timer: 2000,
                    showConfirmButton: false,
                  });

                  setTimeout(() => {
                    navigate(`/termsandconditions/?id=${Sid}&speriod=${Input.schemeperoid}`);
                  }, 2000);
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
        } else {
          Swal.fire({
            icon: "error",
            text: "Please fill payout values...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
        }
      } else if (Input.schemetype === "Special Sell-Out") {
        let modelArray = [];
        let payoutArray = [];

        if (Input.model === "Single") {
          SSOSRow.forEach((item) => {
            if (item.model != "" && item.payout != "") {
              modelArray.push(parseFloat(item.model));
              payoutArray.push(parseFloat(item.payout));
            }
          });
        } else if (Input.model === "Multiple") {
          SSOMrows.forEach((item) => {
            if (item.model != "" && item.payout != "") {
              modelArray.push(parseFloat(item.model));
              payoutArray.push(parseFloat(item.payout));
            }
          });
        }
        if (
          modelArray.length > 0 &&
          payoutArray.length > 0 &&
          modelArray.length == payoutArray.length
        ) {
          // if (SSOmodel != '') {
          try {
            axios
              .put(`/specialsellout/${Sid}`, {
                schemename: Input.schemename,
                main_scheme_name: Input.mainschemename,
                schemeperiod: Input.schemeperoid,
                schemetype: Input.schemetype,
                basedon: Input.basedon,
                modelcategory: Input.model,
                productcategory: Input.productcategory,
                applicableto: Input.applicableto,
                opc: Input.opc,
                exclude_dealer_flag: Input.excludedealerflag,
                specific_dealer_flag: Input.specificdealerflag,
                exclude_modal_flag: Input.excludemodelflag,
                exclude_modal_id: Input.excludemodelid, 
                exclude_modal_type: Input.excludemodeltype,
                emi_eligible_flag: Input.emieligibleflag,    
                payoutsettlement: Input.payoutsettlement,
                payoutcalculation: Input.paymentcalculation,
                payouttype: Input.payouttype,
                imeiflag: Input.imei,
                //payouttype: SSOmodel,
                model: modelArray,
                payout: payoutArray,
              })
              .then((res) => {
                if (res.data.success === 1) {
                  Swal.fire({
                    icon: "success",
                    text: "Scheme Updated",
                    type: "success",
                    timer: 2000,
                    showConfirmButton: false,
                  });

                  setTimeout(() => {
                    navigate(`/termsandconditions/?id=${Sid}&speriod=${Input.schemeperoid}`);
                  }, 2000);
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
        } else {
          Swal.fire({
            icon: "error",
            text: "Please fill payout type..",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
        }
      } else if (Input.schemetype === "Oppo Premier Club") {
        if (selectedCategory == "overall") {
          let slabArray = [];
          let payoutArray = [];

          OPCrows.forEach((item) => {
            if (item.slab != "" && item.payout != "") {
              slabArray.push(parseFloat(item.slab));
              payoutArray.push(parseFloat(item.payout));
            }
          });

          if (
            OPCmodel != "" &&
            slabArray.length !== 0 &&
            payoutArray.length !== 0
          ) {
            try {
              axios
                .put(`/oppopremierclub/${Sid}`, {
                  schemename: Input.schemename,
                  main_scheme_name: Input.mainschemename,
                  schemeperiod: Input.schemeperoid,
                  schemetype: Input.schemetype,
                  basedon: Input.basedon,
                  modelcategory: Input.model,
                  productcategory: Input.productcategory,
                  applicableto: Input.applicableto,
                  opc: Input.opc,
                  exclude_dealer_flag: Input.excludedealerflag,
                  specific_dealer_flag: Input.specificdealerflag,
                  exclude_modal_flag: Input.excludemodelflag,
                  exclude_modal_id: Input.excludemodelid, 
                  exclude_modal_type: Input.excludemodeltype,
                  emi_eligible_flag: Input.emieligibleflag,    
                  payoutsettlement: Input.payoutsettlement,
                  payoutcalculation: Input.paymentcalculation,
                  payouttype: Input.payouttype,
                  imeiflag: Input.imei,
                  model: OPCmodel,
                  type: selectedCategory,
                  overall_slab: slabArray,
                  payout: payoutArray,
                })
                .then((res) => {
                  if (res.data.success === 1) {
                    Swal.fire({
                      icon: "success",
                      text: "Scheme Updated",
                      type: "success",
                      timer: 2000,
                      showConfirmButton: false,
                    });

                    setTimeout(() => {
                      navigate(`/termsandconditions/?id=${Sid}&speriod=${Input.schemeperoid}`);
                    }, 2000);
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
          } else {
            Swal.fire({
              icon: "error",
              text: "Please fill payout values...",
              type: "error",
              timer: 2000,
              showConfirmButton: false,
            });
          }
        } else if (selectedCategory == "price breakup") {
          let slabArray = [];
          let ltcfArray = [];
          let gtcfArray = [];

          OPCPBrows.forEach((item) => {
            if (item.slab != "" && item.ltcf != "" && item.gtcf != "") {
              slabArray.push(parseFloat(item.slab));
              ltcfArray.push(parseFloat(item.ltcf));
              gtcfArray.push(parseFloat(item.gtcf));
            }
          });

          if (
            OPCmodel != "" &&
            cutoff != "" &&
            slabArray.length !== 0 &&
            ltcfArray.length !== 0 &&
            gtcfArray.length !== 0
          ) {
            try {
              axios
                .put(`/oppopremierclub/${Sid}`, {
                  schemename: Input.schemename,
                  main_scheme_name: Input.mainschemename,
                  schemeperiod: Input.schemeperoid,
                  schemetype: Input.schemetype,
                  basedon: Input.basedon,
                  modelcategory: Input.model,
                  productcategory: Input.productcategory,
                  applicableto: Input.applicableto,
                  payoutsettlement: Input.payoutsettlement,
                  model: OPCmodel,
                  payoutcalculation: Input.paymentcalculation,
                  payouttype: Input.payouttype,
                  opc: Input.opc,
                  imeiflag: Input.imei,
                  exclude_dealer_flag: Input.excludedealerflag,
                  specific_dealer_flag: Input.specificdealerflag,
                  exclude_modal_flag: Input.excludemodelflag,
                  exclude_modal_id: Input.excludemodelid, 
                  exclude_modal_type: Input.excludemodeltype, 
                  emi_eligible_flag: Input.emieligibleflag,   
                  type: selectedCategory,
                  cutoff_value: cutoff,
                  pricebp_slab: slabArray,
                  less_than_cutoff: ltcfArray,
                  greater_than_cutoff: gtcfArray,
                })
                .then((res) => {
                  if (res.data.success === 1) {
                    Swal.fire({
                      icon: "success",
                      text: "Scheme Updated",
                      type: "success",
                      timer: 2000,
                      showConfirmButton: false,
                    });

                    setTimeout(() => {
                      navigate(`/termsandconditions/?id=${Sid}&speriod=${Input.schemeperoid}`);
                    }, 2000);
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
          } else {
            Swal.fire({
              icon: "error",
              text: "Please fill payout values...",
              type: "error",
              timer: 2000,
              showConfirmButton: false,
            });
          }
        } else {
          Swal.fire({
            icon: "error",
            text: "Please choose category...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
        }
      } else if (Input.schemetype === "Prebook Offer") {
        let modelArray = [];
        let slabfromArray = [];
        let slabtoArray = [];
        let result = {};
        let Payoutdetails = {};
        let flag = 0;
        if (Input.model === "Single") {
          selectedModels.forEach((item) => {
            modelArray.push(parseFloat(item.model_id));
          });
          PBSrows.forEach((item) => {
            slabfromArray.push(parseFloat(item.slabfrom));
            slabtoArray.push(parseFloat(item.slabto));
            let noEmptyValues = true;
            for (let key in item) {
              if (item.hasOwnProperty(key)) {
                if (key === "slabfrom" || key === "slabto") {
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

                result[key].push(parseFloat(item[key]));
              }
            }

            if (!noEmptyValues) {
              Swal.fire({
                icon: "error",
                text: "Please fill payout details..",
                type: "error",
                timer: 2000,
                showConfirmButton: false,
              });
              flag = 1;
            }
          });
        } else if (Input.model === "Multiple") {
          {
            selectedModels.forEach((item) => {
              modelArray.push(parseFloat(item.model_group_id));
            });
            cPBMrows.forEach((item) => {
              slabfromArray.push(parseFloat(item.slabfrom));
              slabtoArray.push(parseFloat(item.slabto));
              let noEmptyValues = true;
              for (let key in item) {
                if (item.hasOwnProperty(key)) {
                  if (key === "slabfrom" || key === "slabto") {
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

                  result[key].push(parseFloat(item[key]));
                }
              }

              if (!noEmptyValues) {
                Swal.fire({
                  icon: "error",
                  text: "Please fill payout details..",
                  type: "error",
                  timer: 2000,
                  showConfirmButton: false,
                });
                flag = 1;
              }
            });
          }
        }
        MRrows.forEach((item) => {
          slabfromArray.push(parseFloat(item.slabfrom));
          slabtoArray.push(parseFloat(item.slabto));
          let noEmptyValues = true;
          for (let key in item) {
            if (item.hasOwnProperty(key)) {
              if (key === "slabfrom" || key === "slabto" || key === "max") {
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

              result[key].push(parseFloat(item[key]));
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
          Payoutdetails = {
            rangevalues: PBSrows,
            maximumvalues: MRrows,
          };
        } else if (Input.model === "Multiple") {
          Payoutdetails = {
            rangevalues: cPBMrows,
            maximumvalues: MRrows,
          };
        }

        if (flag == 0) {
          try {
            axios
              .put(`/prebookoffer/${Sid}`, {
                schemename: Input.schemename,
                main_scheme_name: Input.mainschemename,
                schemeperiod: Input.schemeperoid,
                schemetype: Input.schemetype,
                basedon: Input.basedon,
                modelcategory: Input.model,
                productcategory: Input.productcategory,
                applicableto: Input.applicableto,
                opc: Input.opc,
                exclude_dealer_flag: Input.excludedealerflag,
                specific_dealer_flag: Input.specificdealerflag,
                exclude_modal_flag: Input.excludemodelflag,
                exclude_modal_id: Input.excludemodelid, 
                exclude_modal_type: Input.excludemodeltype,   
                payoutsettlement: Input.payoutsettlement,
                payoutcalculation: Input.paymentcalculation,
                emi_eligible_flag: Input.emieligibleflag, 
                payouttype: Input.payouttype,
                imeiflag: Input.imei,
                model_group_id: modelArray,
                payout: result,
                slab_from: slabfromArray,
                slab_out: slabtoArray,
                payoutdetails: Payoutdetails,
              })
              .then((res) => {
                if (res.data.success === 1) {
                  Swal.fire({
                    icon: "success",
                    text: "Scheme Updated",
                    type: "success",
                    timer: 2000,
                    showConfirmButton: false,
                  });

                  setTimeout(() => {
                    navigate(`/termsandconditions/?id=${Sid}&speriod=${Input.schemeperoid}`);
                  }, 2000);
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
      } else if (Input.schemetype === "Target Based") {
        let TBArray = [];
        let payoutArray = [];

        if (Input.model === "All") {
          TBrows.forEach((item) => {
            if (item.TB != "" && item.payout != "") {
              TBArray.push(item.TB);
              payoutArray.push(parseFloat(item.payout));
            }
          });
          if (TBArray.length === 0 || payoutArray.length === 0) {
            Swal.fire({
              icon: "error",
              text: "Please Give Payout values  ...",
              type: "error",
              timer: 2000,
              showConfirmButton: false,
            });
          } else {
            try {
              axios
                .put(`/target_based/${Sid}`, {
                  schemename: Input.schemename,
                  main_scheme_name: Input.mainschemename,
                  schemeperiod: Input.schemeperoid,
                  schemetype: Input.schemetype,
                  basedon: Input.basedon,
                  modelcategory: Input.model,
                  productcategory: Input.productcategory,
                  applicableto: Input.applicableto,
                  opc: Input.opc,
                  exclude_dealer_flag: Input.excludedealerflag,
                  specific_dealer_flag: Input.specificdealerflag,
                  exclude_modal_flag: Input.excludemodelflag,
                  exclude_modal_id: Input.excludemodelid, 
                  exclude_modal_type: Input.excludemodeltype,   
                  payoutsettlement: Input.payoutsettlement,
                  payoutcalculation: Input.paymentcalculation,
                  emi_eligible_flag: Input.emieligibleflag, 
                  payouttype: Input.payouttype,
                  imeiflag: Input.imei,
                  targettype: TBArray,
                  payout: payoutArray,
                })
                .then((res) => {
                  if (res.data.success === 1) {
                    Swal.fire({
                      icon: "success",
                      text: "Scheme Updated",
                      type: "success",
                      timer: 2000,
                      showConfirmButton: false,
                    });
                    setTimeout(() => {
                      navigate(`/termsandconditions/?id=${Sid}&speriod=${Input.schemeperoid}`);
                    }, 2000);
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
      }
    } else {
      Swal.fire({
        icon: "error",
        text: "Please fill the all fields...",
        type: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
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
              <div className="space-y-6">
                <h3 className="text-xl font-medium text-gray-900 dark:text-white">
                  Update Scheme
                </h3>
                <form method="post">
                <div className="flex gap-4">
                    <div className="w-1/2">
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="Scheme Name" />
                      </div>
                      <TextInput
                        name="schemename"
                        type="text"
                        value={Input.schemename}
                        readOnly
                        onChange={(e) => onChangeValue(e)}
                      />
                    </div>
                    </div>
                  <div className="flex gap-4">
                    <div className="w-1/2">
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="Main Scheme Name" />
                      </div>
                      <TextInput
                        name="mainschemename"
                        type="text"
                        value={Input.mainschemename}
                        readOnly
                        onChange={(e) => onChangeValue(e)}
                      />
                    </div>
                    <div className="w-1/2">
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="Scheme Period" />
                      </div>
                      <Select
                        id="type"
                        name="schemeperoid"
                        style={{
                          pointerEvents: "none",
                          backgroundColor: "#e9ecef",
                        }}
                        readOnly
                        value={Input.schemeperoid}
                        onChange={(e) => onChangeValue(e)}
                      >
                        <option>Select an option</option>

                        {Array.isArray(SchemePeriod) &&
                          SchemePeriod.map((SP, index) => (
                            <option key={SP.id} value={SP.id}>
                              {SP.scheme_period_name} ({SP.from_date}-
                              {SP.to_date})
                            </option>
                          ))}
                      </Select>
                    </div>
                  </div>
                  <br />
                  <div className="flex gap-4">
                    <div className="w-1/2">
                      <div className="mb-2 block ">
                        <Label htmlFor="password" value="Scheme Type" />
                      </div>
                      <Select
                        id="schemetype"
                        name="schemetype"
                        value={Input.schemetype}
                        style={{
                          pointerEvents: "none",
                          backgroundColor: "#e9ecef",
                        }}
                        readOnly
                        onChange={(e) => onChangeValue(e)}
                      >
                        <option>Select an option</option>
                        {/* {Array.isArray(schemetype) &&
                          schemetype.map((item, index) => (
                            <option key={item.id} value={item.scheme_type_name}>
                              {item.scheme_type_name}
                            </option>
                          ))} */}
                        {Array.isArray(schemetype) &&
                          schemetype.map((item, index) => {
                            const schemeName = schemes[item.scheme_type_name];
                            return schemeName ? (
                              <option
                                key={item.id}
                                value={item.scheme_type_name}
                              >
                                {schemeName}
                              </option>
                            ) : null;
                          })}
                      </Select>
                    </div>

                    <div className="w-1/2">
                      <div className="mb-2 block ">
                        <Label htmlFor="password" value="Based On" />
                      </div>
                      <Select
                        id="basedon"
                        name="basedon"
                        value={Input.basedon}
                        style={{
                          pointerEvents: "none",
                          backgroundColor: "#e9ecef",
                        }}
                        readOnly
                        onChange={(e) => onChangeValue(e)}
                      >
                        <option>Select an option</option>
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
                        style={{
                          pointerEvents: "none",
                          backgroundColor: "#e9ecef",
                        }}
                        readOnly
                        value={Input.model}
                        onChange={(e) => onChangeValue(e)}
                      >
                        <option>Select an option</option>
                        {Input.schemetype === "Sell-In on Invoice" && (
                          <>
                            <option value="Single">Single</option>
                            <option value="Multiple">Multiple</option>
                          </>
                        )}
                        {Input.schemetype === "Sell-in Bonanza" && (
                          <>
                            <option value="Single">Single</option>
                            <option value="Multiple">Multiple</option>
                          </>
                        )}
                        {Input.schemetype === "Sell-out Bonanza" && (
                          <>
                            <option value="Single">Single</option>
                            <option value="Multiple">Multiple</option>
                          </>
                        )}
                        {Input.schemetype === "Oppo Premier Club" && (
                          <>
                            <option value="Single">Single</option>
                            <option value="Multiple">Multiple</option>
                          </>
                        )}
                        {Input.schemetype === "NPO Addl Sell-Out" && (
                          <>
                            <option value="All">All</option>
                          </>
                        )}
                        {Input.schemetype === "Retailer Booster" && (
                          <>
                            <option value="All">All</option>
                          </>
                        )}
                        {Input.schemetype === "IOT Sell-In Slab Scheme" && (
                          <>
                            <option value="Single">Single</option>
                            <option value="Multiple">Multiple</option>
                            <option value="All">All</option>
                          </>
                        )}
                        {Input.schemetype === "Special Sell-Out" && (
                          <>
                            <option value="Single">Single</option>
                            <option value="Multiple">Multiple</option>
                          </>
                        )}
                        {Input.schemetype === "Addl Payout for OEC Outlets" && (
                          <>
                            <option value="Single">Single</option>
                            <option value="Multiple">Multiple</option>
                            <option value="All">All</option>
                          </>
                        )}
                        {Input.schemetype === "Prebook Offer" && (
                          <>
                            <option value="Single">Single</option>
                            <option value="Multiple">Multiple</option>
                          </>
                        )}
                        {/*<option>Single</option>
                          <option>Multiple</option>
                          <option>All</option>*/}
                      </Select>
                    </div>

                    <div className="w-1/2">
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="Product Category" />
                      </div>
                      <Select
                        id="productcategory"
                        name="productcategory"
                        value={Input.productcategory}
                        style={{
                          pointerEvents: "none",
                          backgroundColor: "#e9ecef",
                        }}
                        readOnly
                        onChange={(e) => onChangeValue(e)}
                      >
                        <option>Select an option</option>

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
                        value={Input.applicableto}
                        style={{
                          pointerEvents: "none",
                          backgroundColor: "#e9ecef",
                        }}
                        readOnly
                        onChange={(e) => onChangeValue(e)}
                      >
                        <option>Select an option</option>
                        {/* <option>All Dealers</option>
                                        <option>OPC</option>
                                        <option>OPC Lite</option>
                                        <option>NPO</option>
                                        <option>PO </option> */}
                        {Array.isArray(applicableto) &&
                          applicableto.map((item, index) => (
                            <option key={item.id} value={item.id}>
                              {item.scheme_applicable_to}
                            </option>
                          ))}
                      </Select>
                    </div>
                    <div className="w-1/2">
                      <div className="mb-2 block">
                        <Label htmlFor="countries" value="Payout Settlement" />
                      </div>
                      <Select
                        id="payoutsettlement"
                        name="payoutsettlement"
                        value={Input.payoutsettlement}
                        style={{
                          pointerEvents: "none",
                          backgroundColor: "#e9ecef",
                        }}
                        readOnly
                        onChange={(e) => onChangeValue(e)}
                      >
                        <option>Select an option</option>
                        <option>Parent </option>
                        <option>Child</option>
                      </Select>
                    </div>
                  </div>
                  <br />
                  <div className="flex gap-4">
                    <div className="w-1/2">
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="Payment Calculation" />
                      </div>
                      <Select
                        id="paymentcalculation"
                        name="paymentcalculation"
                        required
                        style={{
                          pointerEvents: "none",
                          backgroundColor: "#e9ecef",
                        }}
                        readOnly
                        onChange={(e) => onChangeValue(e)}
                        value={Input.paymentcalculation}
                      >
                        <option>Select an option</option>

                        <option>Parent </option>
                        <option>Child</option>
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
                        value={Input.payouttype}
                        style={{
                          pointerEvents: "none",
                          backgroundColor: "#e9ecef",
                        }}
                        readOnly
                      >
                        <option>Select an option</option>
                        <option>Percentage</option>
                        <option>Amount</option>
                      </Select>
                    </div>
                  </div>
                  <br />
                  <div className="flex gap-4">
                  <div className="w-1/2 p-4 border border-gray-300 rounded-md mb-2 flex flex-col justify-between">
                      <div className="mb-2 block">
                        <Label
                          htmlFor="countries"
                          value="IMEI Active Verification"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <Radio
                          id="united-state"
                          name="imei"
                          value="applicable"
                          // onChange={(e) => onChangeValue(e)}
                          // readOnly
                          defaultChecked={
                            Input.imei === "applicable" ? true : false
                          }
                          disabled
                        />
                        <Label htmlFor="united-state">Applicable</Label>
                        <Radio
                          id="germany"
                          name="imei"
                          // onChange={(e) => onChangeValue(e)}
                          value="notapplicable"
                          // readOnly
                          defaultChecked={
                            Input.imei === "notapplicable" ? true : false
                          }
                          disabled
                        />
                        <Label htmlFor="germany">Not Applicable</Label>
                      </div>
                    </div>
                    <div className="w-1/2 p-4 border border-gray-300 rounded-md mb-2 flex flex-col justify-between">
                  <div className="mb-2">
                    <Label htmlFor="rewardAmount" value="Exclude Dealer Upload" />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1/2">
                      <input
                        type="radio"
                        name="excludedealerflag"
                        className="mx-1"
                        value="yes"
                        checked={Input.excludedealerflag === "yes" }
                        onChange={(e) => {
                          onChangeValue(e);
                          setshowdealerUpload(true);
                        }}
                        disabled
                      />
                      <label className="mr-2">Yes</label>

                      <input
                        type="radio"
                        name="excludedealerflag"
                        className="mx-1"
                        value="no"
                      checked={Input.excludedealerflag === "no" }
                        onChange={(e) => {
                          onChangeValue(e);
                          setshowdealerUpload(false);
                        }}
                        disabled
                      />
                      <label className="mr-2">No</label>
                    </div>
                    <div className="w-2/3">
                      {showdealerupload && (
                        <FileInput
                          id="file"
                          name="file"
                          accept=".xlsx,.xls"
                          onChange={(e) => onChangeValue(e)}
                          className="w-full"
                        />
                      )}
                    </div>
                  </div>
                </div>
                  </div>
                  <div className="flex gap-4" >
                <div className="w-1/2 p-4 border border-gray-300 rounded-md mb-2 flex flex-col justify-between"  
                     style={{     pointerEvents: "none"  }}>
                  <div className="mb-2">
                    <Label htmlFor="rewardAmount" value = "Exclude Model" />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1/3">
                      <input
                        type="radio"
                        name="excludemodelflag"
                        className="mx-1"
                        value="yes"
                        checked={Input.excludemodelflag === "yes"}
                        onChange={(e) => {
                          onChangeValue(e);
                          setshowmodeltype(true);
                        }}
                      />
                      <label className="mr-2 ">Yes</label>

                      <input
                        type="radio"
                        name="excludemodelflag"
                        className="mx-1"
                        value="no"
                        checked={Input.excludemodelflag === "no"}
                        onChange={(e) => {
                          onChangeValue(e);
                          setshowmodeltype(false);
                        }}
                      />
                      <label className="mr-2">No</label>
                    </div>
                    { showmodeltype && (
                      <>
                     <div className="w-1/3">
                          <div className="mb-2 block">
                              <Label htmlFor="modelType" value="Model Type" />
                          </div>
                          <Select
                              id="modelType"
                              name="excludemodeltype"
                              value={Input.excludemodeltype}
                              required
                              onChange={(e) => onChangeValue(e)}
                          >
                              <option>Select an option</option>
                              <option value="Single">Single</option>
                              <option value="Multiple">Multiple</option>
                          </Select>
                      </div>

                      <div className="w-1/3">
                          <div className="mb-2 block">
                              <Label htmlFor="model" value="Model" />
                          </div>
                          <CustomSelect
                              key={Input.excludemodeltype}
                              id="model"
                              name="excludemodelid"
                              value={Input.excludemodelid} // The selected model ID
                              onChange={handleSelectChange} // Handle the selection change
                              options={modelOptions} // Provide model options
                              placeholder="Select or type "
                            />


                      </div>

                    </>
                    )}
                  </div>
                </div>
                <div className="w-1/2 p-4 border border-gray-300 rounded-md mb-2 flex flex-col justify-between">
                  <div className="mb-2">
                    <Label htmlFor="emieligible" value = "EMI Eligible" />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1/3">
                      <input
                        type="radio"
                        name="emieligibleflag"
                        className="mx-1"
                        value="yes"
                        checked={Input.emieligibleflag === "yes"}
                        onChange={(e) => {
                          onChangeValue(e);                         
                        }}
                      />
                      <label className="mr-2 ">Yes</label>

                      <input
                        type="radio"
                        name="emieligibleflag"
                        className="mx-1"
                        value="no"
                        checked={Input.emieligibleflag === "no"}
                        onChange={(e) => {
                          onChangeValue(e);
                          
                        }}
                      />
                      <label className="mr-2">No</label>
                    </div>
                  </div>
               
                </div>
             
                </div>
                <div className="flex gap-4">

                  {Input.applicableto == 2 && (
                      <div className="w-1/2">
                        <div className="mb-2 block  ">
                          <Label htmlFor="password" value="OPC" />
                        </div>
                        <Select
                          id="opc"
                          name="opc"
                          required
                          onChange={(e) => onChangeValue(e)}
                          style={{
                            pointerEvents: "none",
                            backgroundColor: "#e9ecef",
                          }}
                          readOnly
                          value={Input.opc}
                        >
                          <option>Select an option</option>
                          <option>Diamond</option>
                          <option>Lite</option>
                          <option>Gold</option>
                          <option>Platinum</option>
                          <option>Silver</option>
                        </Select>
                      </div>
                    )}

                    <div className="w-1/2 p-4 border border-gray-300 rounded-md mb-2 flex flex-col justify-between">
                                      <div className="mb-2">
                                        <Label htmlFor="specificdealer" value="Specific Dealer Upload" />
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <div className="w-1/2">
                                          <input
                                            type="radio"
                                            name="specificdealerflag"
                                            className="mx-1"
                                            value="yes"
                                            checked={Input.specificdealerflag === "yes" }
                                            onChange={(e) => {
                                              onChangeValue(e);
                                              setshowspecificdealerUpload(true);
                                            }}
                                            disabled
                                          />
                                          <label className="mr-2">Yes</label>

                                          <input
                                            type="radio"
                                            name="specificdealerflag"
                                            className="mx-1"
                                            value="no"
                                          checked={Input.specificdealerflag === "no" }
                                            onChange={(e) => {
                                              onChangeValue(e);
                                              setshowspecificdealerUpload(false);
                                            }}
                                            disabled
                                          />
                                          <label className="mr-2">No</label>
                                        </div>
                                        <div className="w-2/3">
                                          {showspecificdealerupload && (
                                            <FileInput
                                              id="file"
                                              name="file"
                                              accept=".xlsx,.xls"
                                              onChange={(e) => onChangeValue(e)}
                                              className="w-full"
                                            />
                                          )}
                                        </div>
                                      </div>
                      </div>
                    </div>
                  <br />
                  <br />
                  <hr className="border-green-500" />
                  <br />

                  {Input.schemetype === "Sell-In on Invoice" &&
                  (Input.model === "Multiple" || Input.model === "Single") ? (
                    <>
                      <div className="flex justify-center">
                        <fieldset className="flex flex-col gap-4 max-w-md text-start">
                          <legend className="mb-4 text-center">
                            Have Eligibility Crieteria based on Acheivement
                          </legend>
                          <div className="flex items-center gap-2">
                            <Radio
                              id="united-state"
                              name="categories"
                              value="Yes"
                              checked={selectedSellinCCategory === "Yes"}
                              onChange={handleSelinRadioChange}
                            />
                            <Label htmlFor="united-state">Yes</Label>
                          </div>
                          <div className="flex items-center gap-2">
                            <Radio
                              id="germany"
                              name="categories"
                              value="No"
                              checked={selectedSellinCCategory === "No"}
                              onChange={handleSelinRadioChange}
                            />
                            <Label htmlFor="germany">No</Label>
                          </div>
                        </fieldset>
                      </div>
                      <br />
                    </>
                  ) : null}

                  {Input.schemetype === "Sell-In on Invoice" &&
                  Input.model == "Single" ? (
                    <>
                      <div className="overflow-x-auto">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Model</Table.HeadCell>
                            <Table.HeadCell>Payout</Table.HeadCell>
                            <Table.HeadCell>Delete</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {SSrows.map((row, index) => (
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
                                      handleSSInputChange(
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
                                          item.category_name ==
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
                                    name="payout"
                                    type="number"
                                    min="1"
                                    autoComplete="off"
                                    required
                                    value={row.payout}
                                    onChange={(e) =>
                                      handleSSInputChange(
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
                                    style={{
                                      color:
                                        SSrows.length === 1 ? "grey" : "red",
                                      cursor:
                                        SSrows.length === 1
                                          ? "not-allowed"
                                          : "pointer",
                                    }}
                                    onClick={
                                      SSrows.length === 1
                                        ? null
                                        : () => handleDeleteSSRow(index)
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
                      <div className="flex justify-center gap-4">
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={handleAddSSRow}
                        >
                          {"Add "}
                        </Button>
                      </div>
                      <br />
                    </>
                  ) : null}

                  {Input.schemetype === "Sell-In on Invoice" &&
                  Input.model == "Multiple" ? (
                    <>
                      <div className="overflow-x-auto">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Model Group</Table.HeadCell>
                            <Table.HeadCell>Payout</Table.HeadCell>
                            <Table.HeadCell>Delete</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {SMrows.map((row, index) => (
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
                                      handleSMInputChange(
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
                                          item.category_name ==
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
                                    name="payout"
                                    type="number"
                                    min="1"
                                    autoComplete="off"
                                    required
                                    value={row.payout}
                                    onChange={(e) =>
                                      handleSMInputChange(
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
                                    style={{
                                      color:
                                        SMrows.length === 1 ? "grey" : "red",
                                      cursor:
                                        SMrows.length === 1
                                          ? "not-allowed"
                                          : "pointer",
                                    }}
                                    onClick={
                                      SMrows.length === 1
                                        ? null
                                        : () => handleDeleteSMRow(index)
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
                      <div className="flex justify-center gap-4">
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={handleAddSMRow}
                        >
                          {"Add "}
                        </Button>
                      </div>

                      <br />
                    </>
                  ) : null}

                  {Input.schemetype === "Sell-In on Invoice" &&
                  selectedSellinCCategory === "Yes" ? (
                    <>
                      <div className="overflow-x-auto">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>From</Table.HeadCell>
                            <Table.HeadCell>To</Table.HeadCell>
                            <Table.HeadCell>Payout %</Table.HeadCell>
                            <Table.HeadCell>Delete</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {SIYes.map((row, index) => (
                              <Table.Row
                                key={index}
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                              >
                                <Table.Cell>
                                  <TextInput
                                    name="from"
                                    type="text"
                                    autoComplete="off"
                                    required
                                    value={row.from}
                                    onChange={(e) =>
                                      handleSIYesInputChange(
                                        index,
                                        "from",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() =>
                                      handleSIYesInputBlur(index, "from")
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="to"
                                    type="text"
                                    autoComplete="off"
                                    required
                                    value={row.to}
                                    onChange={(e) =>
                                      handleSIYesInputChange(
                                        index,
                                        "to",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() =>
                                      handleSIYesInputBlur(index, "to")
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="number"
                                    autoComplete="off"
                                    min="1"
                                    max="100"
                                    required
                                    value={row.payout}
                                    onChange={(e) =>
                                      handleSIYesInputChange(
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
                                    style={{
                                      color:
                                        SIYes.length === 1 ? "grey" : "red",
                                      cursor:
                                        SIYes.length === 1
                                          ? "not-allowed"
                                          : "pointer",
                                    }}
                                    onClick={
                                      SIYes.length === 1
                                        ? null
                                        : () => handleDeleteSIYesRow(index)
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
                      <div className="flex justify-center gap-4">
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={handleAddSIYesRow}
                        >
                          {"Add "}
                        </Button>
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={setSIYesmaximumrangepayout}
                        >
                          {"Get Maximum Payout Details "}
                        </Button>
                      </div>

                      <br />
                    </>
                  ) : null}

                  {Input.schemetype === "Sell-In on Invoice" &&
                  selectedSellinCCategory === "Yes" &&
                  showsSIYesMR ? (
                    <>
                      <div className="overflow-x-auto">
                        <Table hoverable className="max-w-md mx-auto">
                          <Table.Head>
                            <Table.HeadCell>Maximum Range</Table.HeadCell>
                            <Table.HeadCell>Payout %</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {SIYesMR.map((row, index) => (
                              <Table.Row
                                key={index}
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                              >
                                <Table.Cell> above {row.max}</Table.Cell>

                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="number"
                                    autoComplete="off"
                                    min="1"
                                    max="100"
                                    required
                                    value={row.payout}
                                    onChange={(e) =>
                                      handleSIYesMRInputChange(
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
                  ) : null}

                  {Input.schemetype === "Sell-in Bonanza" &&
                  Input.model == "Single" ? (
                    <>
                      <div className="overflow-x-auto">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Model</Table.HeadCell>
                            <Table.HeadCell>Point</Table.HeadCell>
                            <Table.HeadCell>Delete</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {SBSrows.map((row, index) => (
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
                                      handleInputSBSChange(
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
                                          item.category_name ==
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
                                    name="points"
                                    autoComplete="off"
                                    type="number"
                                    min="1"
                                    required
                                    value={row.points}
                                    onChange={(e) =>
                                      handleInputSBSChange(
                                        index,
                                        "points",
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
                                        SBSrows.length === 1 ? "grey" : "red",
                                      cursor:
                                        SBSrows.length === 1
                                          ? "not-allowed"
                                          : "pointer",
                                    }}
                                    onClick={
                                      SBSrows.length === 1
                                        ? null
                                        : () => handleDeleteSBSRow(index)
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
                      <div className="flex justify-center gap-4">
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={() => setshowsSBSpayout(true)}
                        >
                          {"Get Payout Input "}
                        </Button>
                        {"  "}
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={handleSBSAddRow}
                        >
                          {"Add "}
                        </Button>
                      </div>

                      <br />
                      {showsSBSpayout &&
                        Input.schemetype === "Sell-in Bonanza" &&
                        Input.model == "Single" && (
                          <div className="overflow-x-auto">
                            <Table hoverable>
                              <Table.Head>
                                <Table.HeadCell>Points</Table.HeadCell>
                                <Table.HeadCell>Payout</Table.HeadCell>
                                <Table.HeadCell>Delete</Table.HeadCell>
                              </Table.Head>
                              <Table.Body className="divide-y">
                                {csbsrows.map((row, index) => (
                                  <Table.Row
                                    key={index}
                                    className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                  >
                                    <Table.Cell>
                                      <TextInput
                                        name="cpoints"
                                        autoComplete="off"
                                        type="number"
                                        min="1"
                                        required
                                        value={row.cpoints}
                                        onChange={(e) =>
                                          handleCPSInputChange(
                                            index,
                                            "cpoints",
                                            e.target.value
                                          )
                                        }
                                        onBlur={() =>
                                          handleCPSInputBlur(index, "cpoints")
                                        }
                                      />
                                    </Table.Cell>
                                    <Table.Cell>
                                      <TextInput
                                        name="payout"
                                        autoComplete="off"
                                        type="number"
                                        min="1"
                                        required
                                        value={row.payout}
                                        onChange={(e) =>
                                          handleCPSInputChange(
                                            index,
                                            "payout",
                                            e.target.value
                                          )
                                        }
                                        onBlur={() =>
                                          handleCPSInputBlur(index, "payout")
                                        }
                                      />
                                    </Table.Cell>
                                    <Table.Cell>
                                      <IoMdClose
                                        size={24}
                                        style={{
                                          color:
                                            csbsrows.length === 1
                                              ? "grey"
                                              : "red",
                                          cursor:
                                            csbsrows.length === 1
                                              ? "not-allowed"
                                              : "pointer",
                                        }}
                                        onClick={
                                          csbsrows.length === 1
                                            ? null
                                            : () => handleDeleteCPSRow(index)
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
                                onClick={handleCPSAddRow}
                              >
                                {"Add "}
                              </Button>
                            </div>

                            <br />
                          </div>
                        )}
                    </>
                  ) : null}

                  {Input.schemetype === "Sell-in Bonanza" &&
                  Input.model == "Multiple" ? (
                    <>
                      <div className="overflow-x-auto">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Model Group</Table.HeadCell>
                            <Table.HeadCell>Point</Table.HeadCell>
                            <Table.HeadCell>Delete</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {SBMrows.map((row, index) => (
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
                                      handleSBMInputChange(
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
                                          item.category_name ==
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
                                    autoComplete="off"
                                    name="points"
                                    type="number"
                                    min="1"
                                    required
                                    value={row.points}
                                    onChange={(e) =>
                                      handleSBMInputChange(
                                        index,
                                        "points",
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
                                        SBMrows.length === 1 ? "grey" : "red",
                                      cursor:
                                        SBMrows.length === 1
                                          ? "not-allowed"
                                          : "pointer",
                                    }}
                                    onClick={
                                      SBMrows.length === 1
                                        ? null
                                        : () => handleDeleteSBMRow(index)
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
                      <div className="flex justify-center gap-4">
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={() => setshowsSBMpayout(true)}
                        >
                          {"Get Payout Input "}
                        </Button>
                        {"  "}
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={handleSBMAddRow}
                        >
                          {"Add "}
                        </Button>
                      </div>

                      <br />
                      {showsSBMpayout &&
                        Input.schemetype === "Sell-in Bonanza" &&
                        Input.model == "Multiple" && (
                          <div className="overflow-x-auto">
                            <Table hoverable>
                              <Table.Head>
                                <Table.HeadCell>Points</Table.HeadCell>
                                <Table.HeadCell>Payout</Table.HeadCell>
                                <Table.HeadCell>Delete</Table.HeadCell>
                              </Table.Head>
                              <Table.Body className="divide-y">
                                {cSBMrows.map((row, index) => (
                                  <Table.Row
                                    key={index}
                                    className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                  >
                                    <Table.Cell>
                                      <TextInput
                                        name="cpoints"
                                        type="number"
                                        min="1"
                                        autoComplete="off"
                                        required
                                        value={row.cpoints}
                                        onChange={(e) =>
                                          handleCPMInputChange(
                                            index,
                                            "cpoints",
                                            e.target.value
                                          )
                                        }
                                        onBlur={() =>
                                          handleCPMInputBlur(index, "cpoints")
                                        }
                                      />
                                    </Table.Cell>
                                    <Table.Cell>
                                      <TextInput
                                        name="payout"
                                        type="number"
                                        autoComplete="off"
                                        min="1"
                                        required
                                        value={row.payout}
                                        onChange={(e) =>
                                          handleCPMInputChange(
                                            index,
                                            "payout",
                                            e.target.value
                                          )
                                        }
                                        onBlur={() =>
                                          handleCPMInputBlur(index, "payout")
                                        }
                                      />
                                    </Table.Cell>
                                    <Table.Cell>
                                      <IoMdClose
                                        size={24}
                                        style={{
                                          color:
                                            cSBMrows.length === 1
                                              ? "grey"
                                              : "red",
                                          cursor:
                                            cSBMrows.length === 1
                                              ? "not-allowed"
                                              : "pointer",
                                        }}
                                        onClick={
                                          cSBMrows.length === 1
                                            ? null
                                            : () => handleDeleteCPMRow(index)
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
                                onClick={handleCPMAddRow}
                              >
                                {"Add "}
                              </Button>
                            </div>

                            <br />
                          </div>
                        )}
                    </>
                  ) : null}

                  {Input.schemetype === "Sell-out Bonanza" &&
                  Input.model == "Single" ? (
                    <>
                      <div className="overflow-x-auto">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Model</Table.HeadCell>
                            <Table.HeadCell>Range From</Table.HeadCell>
                            <Table.HeadCell>Range To</Table.HeadCell>
                            <Table.HeadCell>Payout</Table.HeadCell>
                            <Table.HeadCell>Delete</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {SOBSrows.map((row, index) => (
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
                                      handleSOBSInputChange(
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
                                          item.category_name ==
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
                                    name="rfrom"
                                    type="text"
                                    required
                                    autoComplete="off"
                                    value={row.rfrom}
                                    onChange={(e) =>
                                      handleSOBSInputChange(
                                        index,
                                        "rfrom",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() =>
                                      handleSOBSInputBlur(index, "rfrom")
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="rto"
                                    type="text"
                                    required
                                    autoComplete="off"
                                    value={row.rto}
                                    onChange={(e) =>
                                      handleSOBSInputChange(
                                        index,
                                        "rto",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() =>
                                      handleSOBSInputBlur(index, "rto")
                                    }
                                  />
                                </Table.Cell>

                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="number"
                                    min="1"
                                    autoComplete="off"
                                    required
                                    value={row.payout}
                                    onChange={(e) =>
                                      handleSOBSInputChange(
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
                                    style={{
                                      color:
                                        SOBSrows.length === 1 ? "grey" : "red",
                                      cursor:
                                        SOBSrows.length === 1
                                          ? "not-allowed"
                                          : "pointer",
                                    }}
                                    onClick={
                                      SOBSrows.length === 1
                                        ? null
                                        : () => handleDeleteSOBSRow(index)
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
                      <div className="flex justify-center gap-4">
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={handleAddSOBSRow}
                        >
                          {"Add "}
                        </Button>
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          // onClick={() => setshowsSOB(true)}
                          onClick={() => setmaximumrangepayout()}
                        >
                          {"Get Maximum Range Payout "}
                        </Button>
                      </div>

                      <br />
                    </>
                  ) : null}

                  {Input.schemetype === "Sell-out Bonanza" &&
                  Input.model == "Multiple" ? (
                    <>
                      <div className="overflow-x-auto">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Model Group</Table.HeadCell>
                            <Table.HeadCell>Range From</Table.HeadCell>
                            <Table.HeadCell>Range To</Table.HeadCell>
                            <Table.HeadCell>Payout</Table.HeadCell>
                            <Table.HeadCell>Delete</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {SOBMrows.map((row, index) => (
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
                                      handleSOBMInputChange(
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
                                          item.category_name ==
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
                                    name="rfrom"
                                    type="text"
                                    required
                                    autoComplete="off"
                                    value={row.rfrom}
                                    onChange={(e) =>
                                      handleSOBMInputChange(
                                        index,
                                        "rfrom",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() =>
                                      handleSOBMInputBlur(index, "rfrom")
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="rto"
                                    type="text"
                                    required
                                    autoComplete="off"
                                    value={row.rto}
                                    onChange={(e) =>
                                      handleSOBMInputChange(
                                        index,
                                        "rto",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() =>
                                      handleSOBMInputBlur(index, "rto")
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
                                      handleSOBMInputChange(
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
                                    style={{
                                      color:
                                        SOBMrows.length === 1 ? "grey" : "red",
                                      cursor:
                                        SOBMrows.length === 1
                                          ? "not-allowed"
                                          : "pointer",
                                    }}
                                    onClick={
                                      SOBMrows.length === 1
                                        ? null
                                        : () => handleDeleteSOBMRow(index)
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
                      <div className="flex justify-center gap-4">
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={handleAddSOBMRow}
                        >
                          {"Add "}
                        </Button>
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          // onClick={() => setshowsSOB(true)}
                          onClick={() => setmaximumrangepayout()}
                        >
                          {"Get Maximum Range Payout "}
                        </Button>
                      </div>

                      <br />
                    </>
                  ) : null}

                  {Input.schemetype === "Sell-out Bonanza" && showsSOB ? (
                    <>
                      <div className="overflow-x-auto ">
                        <Table hoverable className="w-full">
                          <Table.Head>
                            <Table.HeadCell>Model</Table.HeadCell>
                            <Table.HeadCell>Maximum Range </Table.HeadCell>
                            <Table.HeadCell>Payout</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {SOBMRProws.map((row, index) => (
                              <Table.Row
                                key={index}
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer "
                              >
                                <Table.Cell>
                                  {Input.model == "Single" &&
                                    Model &&
                                    Model.filter(
                                      (item) => item.model_id == row.model
                                    ).map((Model, index) => (
                                      <option
                                        key={Model.model_id}
                                        value={Model.model_id}
                                      >
                                        {Model.model_name}
                                      </option>
                                    ))}
                                  {Input.model == "Multiple" &&
                                    ModelGroup &&
                                    ModelGroup.filter(
                                      (item) => item.model_group_id == row.model
                                    ).map((Model, index) => (
                                      <option
                                        key={Model.model_group_id}
                                        value={Model.model_group_id}
                                      >
                                        {Model.model_group_name}
                                      </option>
                                    ))}
                                </Table.Cell>

                                <Table.Cell> above {row.max} </Table.Cell>

                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="number"
                                    min="1"
                                    autoComplete="off"
                                    required
                                    value={row.payout}
                                    onChange={(e) =>
                                      handleSOBMRPInputChange(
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
                  ) : null}

                  {Input.schemetype === "Oppo Premier Club" ? (
                    <>
                      <div className="overflow-x-auto">
                        {Input.schemetype === "Oppo Premier Club" &&
                        Input.model === "Single" ? (
                          <div className="flex justify-center gap-4">
                            <div className="w-1/2">
                              <div className="mb-2 block ">
                                <Label htmlFor="password" value="Model" />
                              </div>
                              <Select
                                id="model"
                                name="model"
                                required
                                onChange={(e) => setOPCmodel(e.target.value)}
                                className="w-full"
                                value={OPCmodel}
                              >
                                <option>Select an option</option>
                                {Model &&
                                  Model.filter(
                                    (item) =>
                                      item.category_name ==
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
                        ) : null}

                        {Input.schemetype === "Oppo Premier Club" &&
                        Input.model === "Multiple" ? (
                          <div className="flex justify-center  gap-4">
                            <div className="w-1/2">
                              <div className="mb-2 block ">
                                <Label htmlFor="password" value="Model Group" />
                              </div>
                              <Select
                                id="model"
                                name="model"
                                required
                                onChange={(e) => setOPCmodel(e.target.value)}
                                className="w-full"
                                value={OPCmodel}
                              >
                                <option>Select an option</option>
                                {ModelGroup &&
                                  ModelGroup.filter(
                                    (item) =>
                                      item.category_name ==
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
                        ) : null}

                        <br />

                        {Input.schemetype === "Oppo Premier Club" &&
                        (Input.model === "Multiple" ||
                          Input.model === "Single") ? (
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
                                    value="overall"
                                    checked={selectedCategory === "overall"}
                                    onChange={handleRadioChange}
                                  />
                                  <Label htmlFor="united-state">Over All</Label>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Radio
                                    id="germany"
                                    name="categories"
                                    value="price breakup"
                                    checked={
                                      selectedCategory === "price breakup"
                                    }
                                    onChange={handleRadioChange}
                                  />
                                  <Label htmlFor="germany">Price Breakup</Label>
                                </div>
                              </fieldset>
                            </div>
                            <br />
                          </>
                        ) : null}

                        {Input.schemetype === "Oppo Premier Club" &&
                        (Input.model == "Multiple" ||
                          Input.model == "Single") &&
                        selectedCategory == "overall" ? (
                          <>
                            <Table hoverable>
                              <Table.Head>
                                <Table.HeadCell>Slab</Table.HeadCell>
                                <Table.HeadCell>Payout</Table.HeadCell>
                                <Table.HeadCell>Delete</Table.HeadCell>
                              </Table.Head>
                              <Table.Body className="divide-y">
                                {OPCrows.map((row, index) => (
                                  <Table.Row
                                    key={index}
                                    className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                  >
                                    <Table.Cell>
                                      <TextInput
                                        name="slab"
                                        type="number"
                                        min="1"
                                        required
                                        autoComplete="off"
                                        value={row.slab}
                                        onChange={(e) =>
                                          handleOPCInputChange(
                                            index,
                                            "slab",
                                            e.target.value
                                          )
                                        }
                                        onBlur={() =>
                                          handleOPCInputBlur(index, "slab")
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
                                          handleOPCInputChange(
                                            index,
                                            "payout",
                                            e.target.value
                                          )
                                        }
                                        onBlur={() =>
                                          handleOPCInputBlur(index, "payout")
                                        }
                                      />
                                    </Table.Cell>
                                    <Table.Cell>
                                      <IoMdClose
                                        size={24}
                                        style={{
                                          color:
                                            OPCrows.length === 1
                                              ? "grey"
                                              : "red",
                                          cursor:
                                            OPCrows.length === 1
                                              ? "not-allowed"
                                              : "pointer",
                                        }}
                                        onClick={
                                          OPCrows.length === 1
                                            ? null
                                            : () => handleDeleteOPCRow(index)
                                        }
                                      />
                                    </Table.Cell>
                                  </Table.Row>
                                ))}
                              </Table.Body>
                            </Table>
                            <br />
                            <br />
                            <div className="flex justify-center gap-4">
                              <Button
                                style={{ backgroundColor: "#FF8A27" }}
                                type="button"
                                onClick={handleAddOPCRow}
                              >
                                {"Add "}
                              </Button>
                            </div>
                          </>
                        ) : null}

                        {Input.schemetype === "Oppo Premier Club" &&
                        (Input.model == "Multiple" ||
                          Input.model == "Single") &&
                        selectedCategory == "price breakup" ? (
                          <>
                            <div className="flex justify-center gap-4">
                              <div className="w-1/2">
                                <div className="mb-2 block ">
                                  <Label
                                    htmlFor="password"
                                    value="Cutoff Value"
                                  />
                                </div>
                                <TextInput
                                  name="schemename"
                                  type="number"
                                  min="1"
                                  autoComplete="off"
                                  required
                                  value={cutoff}
                                  onChange={(e) => setcutoff(e.target.value)}
                                />
                              </div>
                            </div>
                            <br />
                            <Table hoverable>
                              <Table.Head>
                                <Table.HeadCell>Slab</Table.HeadCell>
                                <Table.HeadCell>
                                  Less than cutoff
                                </Table.HeadCell>
                                <Table.HeadCell>
                                  Greater than cutoff
                                </Table.HeadCell>
                                <Table.HeadCell>Delete</Table.HeadCell>
                              </Table.Head>
                              <Table.Body className="divide-y">
                                {OPCPBrows.map((row, index) => (
                                  <Table.Row
                                    key={index}
                                    className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                  >
                                    <Table.Cell>
                                      <TextInput
                                        name="slab"
                                        type="number"
                                        min="1"
                                        required
                                        autoComplete="off"
                                        value={row.slab}
                                        onChange={(e) =>
                                          handleOPCPBInputChange(
                                            index,
                                            "slab",
                                            e.target.value
                                          )
                                        }
                                        onBlur={() =>
                                          handleOPCPBInputBlur(index, "slab")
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
                                        value={row.ltcf}
                                        onChange={(e) =>
                                          handleOPCPBInputChange(
                                            index,
                                            "ltcf",
                                            e.target.value
                                          )
                                        }
                                        onBlur={() =>
                                          handleOPCPBInputBlur(index, "ltcf")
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
                                        value={row.gtcf}
                                        onChange={(e) =>
                                          handleOPCPBInputChange(
                                            index,
                                            "gtcf",
                                            e.target.value
                                          )
                                        }
                                        onBlur={() =>
                                          handleOPCPBInputBlur(index, "gtcf")
                                        }
                                      />
                                    </Table.Cell>
                                    <Table.Cell>
                                      <IoMdClose
                                        size={24}
                                        style={{
                                          color:
                                            OPCPBrows.length === 1
                                              ? "grey"
                                              : "red",
                                          cursor:
                                            OPCPBrows.length === 1
                                              ? "not-allowed"
                                              : "pointer",
                                        }}
                                        onClick={
                                          OPCPBrows.length === 1
                                            ? null
                                            : () => handleDeleteOPCPBRow(index)
                                        }
                                      />
                                    </Table.Cell>
                                  </Table.Row>
                                ))}
                              </Table.Body>
                            </Table>
                            <br />
                            <br />
                            <div className="flex justify-center gap-4">
                              <Button
                                style={{ backgroundColor: "#FF8A27" }}
                                type="button"
                                onClick={handleAddOPCPBRow}
                              >
                                {"Add "}
                              </Button>
                            </div>
                          </>
                        ) : null}
                      </div>
                      <br />
                    </>
                  ) : null}

                  {Input.schemetype === "NPO Addl Sell-Out" &&
                  Input.model == "All" ? (
                    <>
                      <div className="flex gap-4 items-center justify-center mb-4">
                        <div className="w-1/2">
                        {/* Flat Dealer Label and Radio Buttons */}
                          <div className="mb-2 block">
                            <Label htmlFor="flatdealer" value="Flat Dealer" />
                          </div>
                          <div className="flex gap-4 items-center mb-4">
                            <div className="flex items-center">
                              <input
                                type="radio"
                                id="flatdealer-yes"
                                name="flatdealer"
                                checked={Input.flatdealer === "yes"}  // add checked attribute
                                value="yes"
                                onChange={handleFlatDealerChange}
                              />
                              <label htmlFor="flatdealer-yes" className="ml-1">
                                Yes
                              </label>
                            </div>
                            <div className="flex items-center">
                              <input
                                type="radio"
                                id="flatdealer-no"
                                name="flatdealer"
                                checked={Input.flatdealer === "no"}  // add checked attribute
                                value="no"
                                onChange={handleFlatDealerChange}
                              />
                              <label htmlFor="flatdealer-no" className="ml-1">
                                No
                              </label>
                            </div>
                          </div>

                      {Input.flatdealer === "no" && (
                        <>
                          <div className="mb-2 block">
                            <Label
                              htmlFor="checkboxGroup"
                              value="Cutoff Slab"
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
                                  placeholder={`Cutoff  ${index + 1}`}
                                  required={true}
                                  className="flex-1"
                                  min="0"
                                />
                                <IoMdClose
                                  size={24}
                                  style={{
                                    color: units.length === 1 ? "grey" : "red",
                                    cursor:
                                      units.length === 1
                                        ? "not-allowed"
                                        : "pointer",
                                  }}
                                  onClick={
                                    units.length === 1
                                      ? null
                                      : () => removeInputField(index)
                                  }
                                />
                              </div>
                            ))}
                            <div className="flex justify-center gap-4 m-3">
                              <Button
                                style={{ backgroundColor: "#FF8A27" }}
                                onClick={addInputField}
                              >
                                Add Cutoff Input
                              </Button>
                              <Button
                                style={{ backgroundColor: "#FF8A27" }}
                                type="button"
                                onClick={() => setshowsNPOmodelPayout(true)}
                              >
                                Get Payout Input
                              </Button>
                            </div>
                          </div>
                          </>
                      )}
                       {Input.flatdealer === "yes" && (
                        <>
                        
                        </>
                       )}
                        </div>
                      </div>
                      <br />
                    </>
                  ) : null}

                  {Input.schemetype === "NPO Addl Sell-Out" &&
                  Input.model == "All" && Input.flatdealer === "no" && 
                  showsNPOmodelPayout ? (
                    <>
                      <div className="overflow-x-auto">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Range From</Table.HeadCell>
                            <Table.HeadCell>Range To</Table.HeadCell>
                            {units.map((u, index) => (
                              <Table.HeadCell key={index}>
                                {u.value}
                              </Table.HeadCell>
                            ))}
                            <Table.HeadCell>Maximum Cutoff</Table.HeadCell>
                            <Table.HeadCell>Additional Payout</Table.HeadCell>
                            <Table.HeadCell>Delete</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {NPOrows.map((row, index) => (
                              <Table.Row
                                key={index}
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                              >
                                <Table.Cell>
                                  <TextInput
                                    name="rfrom"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.rfrom}
                                    onChange={(e) =>
                                      handleNPOInputChange(
                                        index,
                                        "rfrom",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() =>
                                      handleNPOInputBlur(index, "rfrom")
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="rto"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.rto}
                                    onChange={(e) =>
                                      handleNPOInputChange(
                                        index,
                                        "rto",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() =>
                                      handleNPOInputBlur(index, "rto")
                                    }
                                  />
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
                                        handleNPOInputChange(
                                          index,
                                          u.value,
                                          e.target.value
                                        )
                                      }
                                    />
                                  </Table.Cell>
                                ))}

                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.Maxcutoff}
                                    onChange={(e) =>
                                      handleNPOInputChange(
                                        index,
                                        "Maxcutoff",
                                        e.target.value
                                      )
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
                                    value={row.Apayout}
                                    onChange={(e) =>
                                      handleNPOInputChange(
                                        index,
                                        "Apayout",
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
                                        NPOrows.length === 1 ? "grey" : "red",
                                      cursor:
                                        NPOrows.length === 1
                                          ? "not-allowed"
                                          : "pointer",
                                    }}
                                    onClick={
                                      NPOrows.length === 1
                                        ? null
                                        : () => handleDeleteNPORow(index)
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
                      <div className="flex justify-center gap-4">
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={handleAddNPORow}
                        >
                          {"Add "}
                        </Button>
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={setNPOmaximumrangepayout}
                        >
                          {"Get Maximum range payout"}
                        </Button>
                      </div>

                      <br />
                      {Input.flatdealer === "yes" && (
                      <>
                      </>
                    )}
                    </>
                    
                  ) : null}

                  {Input.schemetype === "NPO Addl Sell-Out" &&
                  Input.model == "All" &&
                  showsNPOmodelPayout && Input.flatdealer === "no" && 
                  showsNPOMR ? (
                    <>
                      <div className="overflow-x-auto">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Maximum Range</Table.HeadCell>
                            {units.map((u, index) => (
                              <Table.HeadCell key={index}>
                                {u.value}
                              </Table.HeadCell>
                            ))}
                            <Table.HeadCell>Maximum Cutoff</Table.HeadCell>
                            <Table.HeadCell>Additional Payout</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {NPOMRrows.map((row, index) => (
                              <Table.Row
                                key={index}
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                              >
                                <Table.Cell> above {row.max}</Table.Cell>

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
                                        handleNPOMRInputChange(
                                          index,
                                          u.value,
                                          e.target.value
                                        )
                                      }
                                    />
                                  </Table.Cell>
                                ))}

                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.Maxcutoff}
                                    onChange={(e) =>
                                      handleNPOMRInputChange(
                                        index,
                                        "Maxcutoff",
                                        e.target.value
                                      )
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
                                    value={row.Apayout}
                                    onChange={(e) =>
                                      handleNPOMRInputChange(
                                        index,
                                        "Apayout",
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
                    {Input.flatdealer === "yes" && (
                      <>
                      </>
                    )}
                    </>
                  ) : null}

                  {Input.schemetype === "Retailer Booster" &&
                  Input.model == "All" ? (
                    <>
                      <div className="overflow-x-auto">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Slab</Table.HeadCell>
                            <Table.HeadCell>Payout</Table.HeadCell>
                            <Table.HeadCell>Delete</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {RBrows.map((row, index) => (
                              <Table.Row
                                key={index}
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                              >
                                <Table.Cell>
                                  <TextInput
                                    name="slab"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={row.slab}
                                    onChange={(e) =>
                                      handleRBInputChange(
                                        index,
                                        "slab",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() =>
                                      handleRBInputBlur(index, "slab")
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="number"
                                    min="1"
                                    autoComplete="off"
                                    required
                                    value={row.payout}
                                    onChange={(e) =>
                                      handleRBInputChange(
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
                                    style={{
                                      color:
                                        RBrows.length === 1 ? "grey" : "red",
                                      cursor:
                                        RBrows.length === 1
                                          ? "not-allowed"
                                          : "pointer",
                                    }}
                                    onClick={
                                      RBrows.length === 1
                                        ? null
                                        : () => handleDeleteRBRow(index)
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
                      <div className="flex justify-center gap-4">
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={handleAddRBRow}
                        >
                          {"Add "}
                        </Button>
                      </div>

                      <br />
                    </>
                  ) : null}

                  {Input.schemetype === "IOT Sell-In Slab Scheme" &&
                  (Input.model == "Single" ||
                    Input.model == "Multiple" ||
                    Input.model == "All") ? (
                    <>
                      <div className="overflow-x-auto">
                        {Input.schemetype === "IOT Sell-In Slab Scheme" &&
                          (Input.model == "Single" ||
                            Input.model == "Multiple") && (
                            <>
                              <br />
                              <div className="w-1/2">
                                <div className="mb-2 block ">
                                  {Input.model == "Single" ? (
                                    <Label htmlFor="password" value="Model" />
                                  ) : Input.model == "Multiple" ? (
                                    <Label
                                      htmlFor="password"
                                      value="Model Group"
                                    />
                                  ) : null}
                                </div>
                                <Select
                                  id="model"
                                  name="model"
                                  required
                                  onChange={(e) =>
                                    setISImodel({
                                      ...ISImodel,
                                      [e.target.name]: e.target.value,
                                    })
                                  }
                                  className="w-full"
                                  value={ISImodel.model}
                                >
                                  <option>Select an option</option>
                                  {Input.model == "Single"
                                    ? Model &&
                                      Model.filter(
                                        (item) =>
                                          item.category_name ==
                                          Input.productcategory
                                      ).map((Model, index) => (
                                        <option
                                          key={Model.model_id}
                                          value={Model.model_id}
                                        >
                                          {Model.model_name}
                                        </option>
                                      ))
                                    : Input.model == "Multiple"
                                    ? ModelGroup &&
                                      ModelGroup.filter(
                                        (item) =>
                                          item.category_name ==
                                          Input.productcategory
                                      ).map((Model, index) => (
                                        <option
                                          key={Model.model_group_id}
                                          value={Model.model_group_id}
                                        >
                                          {Model.model_group_name}
                                        </option>
                                      ))
                                    : null}
                                </Select>
                              </div>
                              <br />
                            </>
                          )}

                        <br />
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Slab</Table.HeadCell>
                            <Table.HeadCell>Payout</Table.HeadCell>
                            <Table.HeadCell>Delete</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {ISIRow.map((row, index) => (
                              <Table.Row
                                key={index}
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                              >
                                <Table.Cell>
                                  <TextInput
                                    name="slab"
                                    type="number"
                                    min="1"
                                    autoComplete="off"
                                    required
                                    value={row.slab}
                                    onChange={(e) =>
                                      handleISIInputChange(
                                        index,
                                        "slab",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() => handleSlabBlur(index)}
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="number"
                                    min="1"
                                    autoComplete="off"
                                    required
                                    value={row.payout}
                                    onChange={(e) =>
                                      handleISIInputChange(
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
                                    style={{
                                      color:
                                        ISIRow.length === 1 ? "grey" : "red",
                                      cursor:
                                        ISIRow.length === 1
                                          ? "not-allowed"
                                          : "pointer",
                                    }}
                                    onClick={
                                      ISIRow.length === 1
                                        ? null
                                        : () => handleDeleteISIRow(index)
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
                      <div className="flex justify-center gap-4">
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={handleAddISIRow}
                        >
                          {"Add "}
                        </Button>
                      </div>

                      <br />
                    </>
                  ) : null}

                  {Input.schemetype === "Special Sell-Out" &&
                  Input.model == "Single" ? (
                    <>
                      <div className="overflow-x-auto">
                        {/*  <div className="flex gap-4 mb-1">
                                            <div className="w-1/2 mb-5">
                                                <div className="mb-2 block ">
                                                    <Label htmlFor="password" value="Payout Type" />
                                                </div>
                                                <Select
                                                    id="payoutype"
                                                    name="payouttype"
                                                    required
                                                    onChange={(e) => setSSOmodel(e.target.value)}
                                                    value={SSOmodel}
                                                >
                                                    <option>Select an option</option>
                                                    <option key={flatmargin} value={flatmargin}>
                                                        {flatmargin}
                                                    </option>
                                                    <option key={fixedamount} value={fixedamount}>
                                                        {fixedamount}
                                                    </option>
                                                </Select>
                                            </div>
                                        </div>*/}
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Model</Table.HeadCell>
                            <Table.HeadCell>Payout</Table.HeadCell>
                            <Table.HeadCell>Delete</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {SSOSRow.map((row, index) => (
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
                                      handleSSOSInputChange(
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
                                          item.category_name ==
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
                                    name="payout"
                                    type="number"
                                    min="1"
                                    autoComplete="off"
                                    required
                                    value={row.payout}
                                    onChange={(e) =>
                                      handleSSOSInputChange(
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
                                    style={{
                                      color:
                                        SSOSRow.length === 1 ? "grey" : "red",
                                      cursor:
                                        SSOSRow.length === 1
                                          ? "not-allowed"
                                          : "pointer",
                                    }}
                                    onClick={
                                      SSOSRow.length === 1
                                        ? null
                                        : () => handleDeleteSSOSRow(index)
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
                      <div className="flex justify-center gap-4">
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={handleAddSSOSRow}
                        >
                          {"Add "}
                        </Button>
                      </div>

                      <br />
                    </>
                  ) : null}

                  {Input.schemetype === "Special Sell-Out" &&
                  Input.model == "Multiple" ? (
                    <>
                      <div className="overflow-x-auto">
                        {/*  <div className="flex gap-4 mb-1">
                                            <div className="w-1/2 mb-5">
                                                <div className="mb-2 block ">
                                                    <Label htmlFor="password" value="Payout Type" />
                                                </div>
                                                <Select
                                                    id="payoutype"
                                                    name="payouttype"
                                                    required
                                                    onChange={(e) => setSSOmodel(e.target.value)}
                                                    value={SSOmodel}
                                                >
                                                    <option>Select an option</option>
                                                    <option key={flatmargin} value={flatmargin}>
                                                        {flatmargin}
                                                    </option>
                                                    <option key={fixedamount} value={fixedamount}>
                                                        {fixedamount}
                                                    </option>
                                                </Select>
                                            </div>
                                        </div> */}
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Model Group</Table.HeadCell>
                            <Table.HeadCell>Payout</Table.HeadCell>
                            <Table.HeadCell>Delete</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {SSOMrows.map((row, index) => (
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
                                      handleSSOMInputChange(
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
                                          item.category_name ==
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
                                    name="payout"
                                    type="number"
                                    min="1"
                                    autoComplete="off"
                                    required
                                    value={row.payout}
                                    onChange={(e) =>
                                      handleSSOMInputChange(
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
                                    style={{
                                      color:
                                        SSOMrows.length === 1 ? "grey" : "red",
                                      cursor:
                                        SSOMrows.length === 1
                                          ? "not-allowed"
                                          : "pointer",
                                    }}
                                    onClick={
                                      SSOMrows.length === 1
                                        ? null
                                        : () => handleDeleteSSOMRow(index)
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
                      <div className="flex justify-center gap-4">
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={handleAddSSOMRow}
                        >
                          {"Add "}
                        </Button>
                      </div>

                      <br />
                    </>
                  ) : null}

                  {Input.schemetype === "Addl Payout for OEC Outlets" &&
                  (Input.model == "Single" || Input.model == "Multiple") ? (
                    <>
                      <div className="overflow-x-auto">
                        <div className="flex  gap-4">
                          <div className="w-1/2">
                            <div className="mb-2 block ">
                              {Input.model == "Single" ? (
                                <Label htmlFor="password" value="Model" />
                              ) : Input.model == "Multiple" ? (
                                <Label htmlFor="password" value="Model Group" />
                              ) : null}
                            </div>
                            <Select
                              id="model"
                              name="model"
                              required
                              onChange={(e) => setADPmodel(e.target.value)}
                              className="w-full"
                              value={ADPmodel}
                            >
                              <option>Select an option</option>
                              {Input.model == "Single"
                                ? Model &&
                                  Model.filter(
                                    (item) =>
                                      item.category_name ==
                                      Input.productcategory
                                  ).map((Model, index) => (
                                    <option
                                      key={Model.model_id}
                                      value={Model.model_id}
                                    >
                                      {Model.model_name}
                                    </option>
                                  ))
                                : Input.model == "Multiple"
                                ? ModelGroup &&
                                  ModelGroup.filter(
                                    (item) =>
                                      item.category_name ==
                                      Input.productcategory
                                  ).map((Model, index) => (
                                    <option
                                      key={Model.model_group_id}
                                      value={Model.model_group_id}
                                    >
                                      {Model.model_group_name}
                                    </option>
                                  ))
                                : null}
                            </Select>
                          </div>
                        </div>
                        <br />
                      </div>

                      <br />
                    </>
                  ) : null}

                  {Input.schemetype === "Addl Payout for OEC Outlets" ? (
                    <>
                      <div className="overflow-x-auto">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Value</Table.HeadCell>
                            <Table.HeadCell>Payout</Table.HeadCell>
                            <Table.HeadCell>Delete</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {ADPRow.map((row, index) => (
                              <Table.Row
                                key={index}
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                              >
                                <Table.Cell>
                                  <TextInput
                                    name="value"
                                    type="number"
                                    min="1"
                                    autoComplete="off"
                                    required
                                    value={row.value}
                                    onChange={(e) =>
                                      handlADPInputChange(
                                        index,
                                        "value",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() => handleValueBlur(index)}
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="number"
                                    min="1"
                                    autoComplete="off"
                                    required
                                    value={row.payout}
                                    onChange={(e) =>
                                      handlADPInputChange(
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
                                    style={{
                                      color:
                                        ADPRow.length === 1 ? "grey" : "red",
                                      cursor:
                                        ADPRow.length === 1
                                          ? "not-allowed"
                                          : "pointer",
                                    }}
                                    onClick={
                                      ADPRow.length === 1
                                        ? null
                                        : () => handleDeleteADPRow(index)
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
                      <div className="flex justify-center gap-4">
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={handleAddADPRow}
                        >
                          {"Add "}
                        </Button>
                      </div>

                      <br />
                    </>
                  ) : null}

                  {Input.schemetype === "Prebook Offer" &&
                  Input.model == "Single" ? (
                    <>
                      <div className="overflow-x-auto">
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
                                          item.category_name ==
                                          Input.productcategory
                                      )
                                    : []
                                }
                                placeholder="Select Model"
                                selectedValues={selectedValue}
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

                        {showsPBSmodelPayout &&
                          Input.schemetype === "Prebook Offer" &&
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
                                            handleInputPBSBlur(
                                              index,
                                              "slabfrom"
                                            )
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
                                      {selectedModels.map(
                                        (model, modelIndex) => (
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
                                        )
                                      )}
                                      <Table.Cell>
                                        <IoMdClose
                                          size={24}
                                          style={{
                                            color:
                                              PBSrows.length === 1
                                                ? "grey"
                                                : "red",
                                            cursor:
                                              PBSrows.length === 1
                                                ? "not-allowed"
                                                : "pointer",
                                          }}
                                          onClick={
                                            PBSrows.length === 1
                                              ? null
                                              : () => handleDeletePBSRow(index)
                                          }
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
                                <Button
                                  style={{
                                    backgroundColor: "#FF8A27",
                                    margin: "5px",
                                  }}
                                  type="button"
                                  onClick={setPBmaximumrangepayout}
                                >
                                  {"Get Maximum Value Payout "}
                                </Button>
                              </div>
                            </>
                          )}
                      </div>
                    </>
                  ) : null}

                  {Input.schemetype === "Prebook Offer" &&
                  Input.model == "Multiple" ? (
                    <>
                      <div className="overflow-x-auto">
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
                                          item.category_name ==
                                          Input.productcategory
                                      )
                                    : []
                                }
                                placeholder="Select Model Group"
                                selectedValues={selectedValue}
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

                        {showsPBMmodelPayout &&
                          Input.schemetype === "Prebook Offer" &&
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
                                            handleInputPBMBlur(
                                              index,
                                              "slabfrom"
                                            )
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
                                          // onBlur={() => handleInputPBMBlur(index, "slabto")}
                                        />
                                      </Table.Cell>
                                      {selectedModels.map(
                                        (model, modelIndex) => (
                                          <Table.Cell key={modelIndex}>
                                            <TextInput
                                              name={model.model_group_name}
                                              type="number"
                                              min="1"
                                              autoComplete="off"
                                              required
                                              value={
                                                row[model.model_group_id] || ""
                                              }
                                              onChange={(e) =>
                                                handleInputPBMChange(
                                                  index,
                                                  model.model_group_id,
                                                  e.target.value
                                                )
                                              }
                                            />
                                          </Table.Cell>
                                        )
                                      )}
                                      <Table.Cell>
                                        <IoMdClose
                                          size={24}
                                          style={{
                                            color:
                                              cPBMrows.length === 1
                                                ? "grey"
                                                : "red",
                                            cursor:
                                              cPBMrows.length === 1
                                                ? "not-allowed"
                                                : "pointer",
                                          }}
                                          onClick={
                                            cPBMrows.length === 1
                                              ? null
                                              : () => handleDeletecPBMRow(index)
                                          }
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
                                <Button
                                  style={{
                                    backgroundColor: "#FF8A27",
                                    margin: "5px",
                                  }}
                                  type="button"
                                  onClick={setPBmaximumrangepayout}
                                >
                                  {"Get Maximum Value Payout "}
                                </Button>
                              </div>
                            </>
                          )}
                      </div>
                    </>
                  ) : null}

                  {showsPRMR && Input.schemetype === "Prebook Offer" && (
                    <>
                      <Table hoverable>
                        <Table.Head>
                          <Table.HeadCell>Maximum Range</Table.HeadCell>
                          {Input.model == "Multiple" &&
                            selectedModels.map((model, index) => (
                              <Table.HeadCell key={index}>
                                {model.model_group_name}
                              </Table.HeadCell>
                            ))}

                          {Input.model === "Single" &&
                            selectedModels.map((model, index) => (
                              <Table.HeadCell key={index}>
                                {model.model_name}
                              </Table.HeadCell>
                            ))}
                        </Table.Head>
                        <Table.Body className="divide-y">
                          {MRrows.map((row, index) => (
                            <Table.Row
                              key={index}
                              className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                            >
                              <Table.Cell> above {row.max}</Table.Cell>

                              {Input.model == "Multiple" &&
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
                                ))}

                              {Input.model === "Single" &&
                                selectedModels.map((model, modelIndex) => (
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
                                ))}
                            </Table.Row>
                          ))}
                        </Table.Body>
                      </Table>
                    </>
                  )}

                  {Input.schemetype === "Target Based" &&
                  Input.model == "All" ? (
                    <>
                      <div className="overflow-x-auto">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Target Type</Table.HeadCell>
                            <Table.HeadCell>Payout</Table.HeadCell>
                            <Table.HeadCell>Delete</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {TBrows.map((row, index) => (
                              <Table.Row
                                key={index}
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                              >
                                <Table.Cell>
                                  <Select
                                    id="TB"
                                    name="TB"
                                    required
                                    value={row.TB}
                                    onChange={(e) =>
                                      handleTBInputChange(
                                        index,
                                        "TB",
                                        e.target.value
                                      )
                                    }
                                  >
                                    <option>Select an option</option>
                                    {target &&
                                      target
                                        .filter(
                                          (item) =>
                                            item.scheme_period ==
                                            Input.schemeperoid
                                        )
                                        .map((target, index) => (
                                          <option
                                            key={target.target_list}
                                            value={target.target_list}
                                          >
                                            {target.target_list.toUpperCase()}
                                          </option>
                                        ))}
                                  </Select>
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="number"
                                    min="1"
                                    autoComplete="off"
                                    required
                                    value={row.payout}
                                    onChange={(e) =>
                                      handleTBInputChange(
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
                                    style={{
                                      color:
                                        TBrows.length === 1 ? "grey" : "red",
                                      cursor:
                                        TBrows.length === 1
                                          ? "not-allowed"
                                          : "pointer",
                                    }}
                                    onClick={
                                      TBrows.length === 1
                                        ? null
                                        : () => handleDeleteTBRow(index)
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
                      <div className="flex justify-center gap-4">
                        <Button
                          style={{ backgroundColor: "#FF8A27" }}
                          type="button"
                          onClick={handleAddTBRow}
                        >
                          {"Add "}
                        </Button>
                      </div>

                      <br />
                    </>
                  ) : null}

                  <div className="flex justify-center gap-4">
                    <Button
                      style={{ backgroundColor: "#FF8A27" }}
                      type="button"
                      onClick={updatescheme}
                    >
                      {"Submit"}
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Schemeupdate;
