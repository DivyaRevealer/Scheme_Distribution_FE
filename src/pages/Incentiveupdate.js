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

import { IoMdClose } from "react-icons/io";
import { useNavigate, useSearchParams } from "react-router-dom";
import CustomSelect from '../components/CustomSelect'; 
function Incentiveupdate() {
  const [Input, setInput] = useState({
    incentivename: "",
    mainincentivename: "",
    incentiveperiod: "",
    incentivetype: "",
    basedon: "",
    model: "",
    imei: "",
    productcategory: "",
    applicableto: "",
    osmtype: "",
    maxamount: "",
    osmtype: "",
    cutoffdate: "",
    rewardAmount: "",
    oecjoinflag: "",
    excludemodelid:"",
    excludemodelflag:"",
    excludemodeltype:"",
    emieligibleflag: "",
  });
  const [showmodeltype, setshowmodeltype] = useState(false);
  const [showCutoffDate, setShowCutoffDate] = useState(false);
  const [showmaxAmt, setshowmaxAmt] = useState(false);

  const [Model, setModel] = useState({});
  const [applicableto, setapplicableto] = useState({});
  const [productcategory, setproductcategory] = useState({});
  const [schemetype, setschemetype] = useState({});
  const [ModelGroup, setModelGroup] = useState({});
  const [SchemePeriod, setSchemePeriod] = useState({});
  const [selectedCategory, setSelectedCategory] = useState("");
  const [salaryband, setsalaryband] = useState({});
  const [TargetData, setTargetData] = useState([]);
  const navigate = useNavigate();
  const [isDuplicate, setIsDuplicate] = useState(false);

  const [ModelLoad, setModelLoad] = useState(true);
  const [Finalload, setFinalload] = useState(true);

  const [searchParams] = useSearchParams();
  const Iid = searchParams.get("id");
  const Itype = searchParams.get("type");

  const onChangeValue = (e) => {
    setInput({ ...Input, [e.target.name]: e.target.value });

    // console.log(Input);
  };
  const [filteredTargetData, setFilteredTargetData] = useState([]);
  const [Incentiveperiod, setIncentiveperiod] = useState("");
  const [modelblur, setModelblur] = useState("");
  const [applicabletoblur, setApplicableto] = useState("");

  /*const onblurtargetfilter = (e) => {
      setApplicableto(Input.applicableto);
      setModelblur(Input.model);
      setIncentiveperiod(Input.incentiveperiod);
      }*/

  const [selectedOptions, setSelectedOptions] = useState([]);
  const [noneSelected, setNoneSelected] = useState(false);

  const handleCheckboxChange = (event) => {
    const { id, checked } = event.target;

    setSelectedOptions((prev) =>
      checked ? [...prev, id] : prev.filter((option) => option !== id)
    );
    setApplicableto(Input.applicableto);
    setModelblur(Input.model);
    setIncentiveperiod(Input.incentiveperiod);
  };

  useEffect(() => {
    console.log(Object.values(Model).length);
    if (Object.values(Model).length === 0) {
      fetchmodel();
    }
    if (Object.values(ModelGroup).length === 0) {
      fetchmodelGroup();
    }
    if (Object.values(salaryband).length === 0) {
      fetchSalaryband();
    }
    if (Object.values(applicableto).length === 0) {
      fetchapplicableto();
    }
    if (Object.values(productcategory).length === 0) {
      fetchproductcategory();
    }
    if (Object.values(schemetype).length === 0) {
      fetchschemetype();
    }

    if (Object.values(SchemePeriod).length === 0) {
      fetchSchemePeriod();
    }
    fetchSalaryband();
    fetchIncentive();
    fetchtarget();

    setTimeout(() => setFinalload(false), 3000);
  }, [Model, ModelGroup, ModelLoad]);

  const fetchtarget = async () => {
    try {
      const response = await axios.get("/employeetarget/");
      const temp = response.data;
      setTargetData(temp);
      console.log(TargetData);
    } catch (error) {
      console.error("Error fetching Target data:", error);
    }
  };

  useEffect(() => {
    if (!Array.isArray(TargetData)) {
      console.error("TargetData is not an array:", TargetData);
      return; // Exit the effect if TargetData is not an array
    }

    let filteredData = TargetData.filter(
      (item) => item.scheme_period === String(Incentiveperiod)
    );

    console.log(filteredData);
    console.log(Incentiveperiod);
    console.log(filteredData);

    // Filtering based on the 'model' selection
    // if (modelblur === "All") {
    //     console.log(modelblur);
    //     filteredData = filteredData.filter(item => item.target_list.toLowerCase().includes("overall"));
    //     console.log(filteredData);
    // } else if (modelblur === "Single" || modelblur === "Multiple") {
    //     console.log(Input.model);
    //     filteredData = filteredData.filter(item => item.target_list.toLowerCase().includes("focus"));
    //     console.log(filteredData);
    // }

    if (applicabletoblur === 1) {
      console.log("Applicable to:", applicabletoblur);
      filteredData = filteredData.filter((item) =>
        item.target_list.toLowerCase().includes("zm")
      );
    } else if (applicabletoblur === 2) {
      console.log("Applicable to: bdm", applicabletoblur);

      filteredData = filteredData.filter((item) =>
        item.target_list.toLowerCase().startsWith("bdm")
      );
    } else if (applicabletoblur === 3) {
      console.log("Applicable to:osm", applicabletoblur);

      filteredData = filteredData.filter((item) =>
        item.target_list.toLowerCase().startsWith("osm")
      );
    } else if (applicabletoblur === 4) {
      console.log("Applicable to:oec", applicabletoblur);

      filteredData = filteredData.filter((item) =>
        item.target_list.toLowerCase().startsWith("oec")
      );
      console.log("Filtered by applicable to (starts with oec):", filteredData);
    }

    // Set the filtered data
    setFilteredTargetData(filteredData);
    console.log(filteredTargetData);
  }, [applicabletoblur, modelblur, Incentiveperiod, TargetData]);

  const onblurtargetfilter = (e) => {
    setApplicableto(Input.applicableto);
    setModelblur(Input.model);
    setIncentiveperiod(Input.incentiveperiod);
  };
  
  const fetchIncentive = async () => {
    console.log(Itype);
    try {
      if (Itype === "Focus Model Incentive") {
        const response = await axios.get(`/focus/${Iid}`);

        const SchemeData = response.data;
        const scheme = SchemeData.incentive_master;
        setInput({
          incentivename: scheme.incentive_name,
          mainincentivename: scheme.main_incentive_name,
          incentiveperiod: scheme.period_id,
          incentivetype: scheme.incentive_type,
          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payouttype: scheme.payout_type,
          imei: scheme.imei_flag,
          oecoutlet: scheme.oec_outlet,
          maxamount: scheme.max_reward_amt,
          osmtype: scheme.osm_type,
          cutoffdate: scheme.oec_joining_date_cutoff,
          rewardAmount: scheme.max_reward_flag,
          oecjoinflag: scheme.oec_joining_date_flag,
          excludemodelid:scheme.exclude_modal_id,
          excludemodelflag:scheme.exclude_modal_flag,
          excludemodeltype:scheme.exclude_modal_type,
          emieligibleflag:scheme.emi_eligible_flag
        });
        if(scheme.exclude_modal_flag == "yes")
        {
          setshowmodeltype(true);
        }
        setApplicableto(Input.applicableto);
        setModelblur(Input.model);
        setIncentiveperiod(Input.incentiveperiod);
        // console.log(Input);
        if (Input.rewardAmount == "yes") {
          setshowmaxAmt(true);
        }
        if (Input.oecjoinflag == "yes") {
          setShowCutoffDate(true);
        }

        const focus = SchemeData.focus;
        SetFocus({
          targett1: focus.t1_target,
          targett2: focus.t2_target,
          targett1_type: focus.t1_target_type,
          targett2_type: focus.t2_target_type,
        });
        if (scheme.model_type === "Multiple") {
          const focusdata = focus.model.map((model, index) => ({
            model: focus.model[index] || "0",
            emit1: focus.we_t1[index]?.toString() || "0",
            emit2: focus.we_t2[index]?.toString() || "0",
            wemit1: focus.wo_t1[index]?.toString() || "0",
            wemit2: focus.wo_t2[index]?.toString() || "0",
          }));
          setFMIMrows(focusdata);
        }
        if (scheme.model_type === "Single") {
          const focusdata = focus.model.map((model, index) => ({
            model: focus.model[index] || "0",
            emit1: focus.we_t1[index]?.toString() || "0",
            emit2: focus.we_t2[index]?.toString() || "0",
            wemit1: focus.wo_t1[index]?.toString() || "0",
            wemit2: focus.wo_t2[index]?.toString() || "0",
          }));
          setFMISrows(focusdata);
        }
      } else if (Itype === "PLS Incentive Scheme") {
        const response = await axios.get(`/pls/${Iid}`);

        const SchemeData = response.data;
        const scheme = SchemeData.incentive_master;
        setInput({
          incentivename: scheme.incentive_name,
          mainincentivename: scheme.main_incentive_name,
          incentiveperiod: scheme.period_id,
          incentivetype: scheme.incentive_type,
          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payouttype: scheme.payout_type,
          imei: scheme.imei_flag,
          oecoutlet: scheme.oec_outlet,
          maxamount: scheme.max_reward_amt,
          osmtype: scheme.osm_type,
          cutoffdate: scheme.oec_joining_date_cutoff,
          rewardAmount: scheme.max_reward_flag,
          oecjoinflag: scheme.oec_joining_date_flag,
          excludemodelid:scheme.exclude_modal_id,
          excludemodelflag:scheme.exclude_modal_flag,
          excludemodeltype:scheme.exclude_modal_type,
          emieligibleflag:scheme.emi_eligible_flag
        });
        if(scheme.exclude_modal_flag == "yes")
          {
            setshowmodeltype(true);
          }
        setApplicableto(Input.applicableto);
        setModelblur(Input.model);
        setIncentiveperiod(Input.incentiveperiod);
        if (Input.rewardAmount == "yes") {
          setshowmaxAmt(true);
        }
        if (Input.oecjoinflag == "yes") {
          setShowCutoffDate(true);
        }
        setshowsPLSmodelPayout(true);
        const plsdata = SchemeData.pls;

        const fetchUnits = Object.entries(plsdata.sellout_unit_per_slab).map(
          ([key, value], index) => ({
            id: index + 1,
            value: key,
          })
        );

        setUnits(fetchUnits);

        const pls = SchemeData.pls;
        const input = plsdata.sellout_unit_per_slab;
        const keys = Object.keys(input);
        let result = [];
        const length = input[keys[0]].length;

        for (let i = 0; i < length; i++) {
          let entry = {};

          keys.forEach((key) => {
            entry[key] = input[key][i].toString();
          });

          result.push(entry);
        }

        const plsset = plsdata.salary_band.map((model, index) => ({
          salaryband: pls.salary_band[index] || "0",
        }));

        const combinedData = plsset.map((item, index) => ({
          ...item,
          ...result[index],
        }));
        setPLSrows(combinedData);
        console.log(combinedData);
      } else if (Itype === "MOP Flat Incentive") {
        const response = await axios.get(`/mop_flat/${Iid}`);

        const SchemeData = response.data;
        const scheme = SchemeData.incentive_master;
        setInput({
          incentivename: scheme.incentive_name,
          mainincentivename: scheme.main_incentive_name,
          incentiveperiod: scheme.period_id,
          incentivetype: scheme.incentive_type,
          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payouttype: scheme.payout_type,
          imei: scheme.imei_flag,
          oecoutlet: scheme.oec_outlet,
          maxamount: scheme.max_reward_amt,
          osmtype: scheme.osm_type,
          cutoffdate: scheme.oec_joining_date_cutoff,
          rewardAmount: scheme.max_reward_flag,
          oecjoinflag: scheme.oec_joining_date_flag,   
          excludemodelid:scheme.exclude_modal_id,
          excludemodelflag:scheme.exclude_modal_flag,
          excludemodeltype:scheme.exclude_modal_type,
          emieligibleflag:scheme.emi_eligible_flag
        });
        setApplicableto(Input.applicableto);
        setModelblur(Input.model);
        setIncentiveperiod(Input.incentiveperiod);
        if(scheme.exclude_modal_flag == "yes")
          {
            setshowmodeltype(true);
          }

        if (Input.rewardAmount == "yes") {
          setshowmaxAmt(true);
        }
        if (Input.oecjoinflag == "yes") {
          setShowCutoffDate(true);
        }
        const mop = SchemeData.mop_flat;
        if (scheme.model_type === "All") {
          const payoutrange = mop.payout_details.rangedetails;
          console.log(payoutrange);
          const focusdata = payoutrange.map((model) => ({
            mfrom: model.mfrom,
            mto: model.mto,
            payout: model.payout,
          }));
          setMOProws(focusdata);
          console.log(focusdata);

          setMOPMRFlag(true);

          const payoutdetails = mop.payout_details.maximumrange;

          setMOPMRrows(
            payoutdetails.map((detail) => ({
              mfrom: detail.mfrom,
              mto: detail.mto,
              payout: detail.payout,
              max: detail.max,
            }))
          );
        }
      } else if (Itype === "Master OEC Reward") {
        const response = await axios.get(`/master_oec_reward/${Iid}`);

        const SchemeData = response.data;
        const scheme = SchemeData.incentive_master;
        setInput({
          incentivename: scheme.incentive_name,
          mainincentivename: scheme.main_incentive_name,
          incentiveperiod: scheme.period_id,
          incentivetype: scheme.incentive_type,
          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payouttype: scheme.payout_type,
          imei: scheme.imei_flag,
          oecoutlet: scheme.oec_outlet,
          maxamount: scheme.max_reward_amt,
          osmtype: scheme.osm_type,
          cutoffdate: scheme.oec_joining_date_cutoff,
          rewardAmount: scheme.max_reward_flag,
          oecjoinflag: scheme.oec_joining_date_flag,
          
          excludemodelid:scheme.exclude_modal_id,
          excludemodelflag:scheme.exclude_modal_flag,
          excludemodeltype:scheme.exclude_modal_type,
          emieligibleflag:scheme.emi_eligible_flag
        });

        if(scheme.exclude_modal_flag == "yes")
          {
            setshowmodeltype(true);
          }
          
        setApplicableto(Input.applicableto);
        setModelblur(Input.model);
        setIncentiveperiod(Input.incentiveperiod);
        if (Input.rewardAmount == "yes") {
          setshowmaxAmt(true);
        }
        if (Input.oecjoinflag == "yes") {
          setShowCutoffDate(true);
        }
        const mor = SchemeData.master_oec_reward;
        setMOECmodel({
          ...MOECmodel,
          target_type1: mor.target_type1,
          target_type2: mor.target_type2,
          target_type3: mor.target_type3,
        });

        const focusdata = mor.kpy.map((model, index) => ({
          kpi: mor.kpy[index]?.toString() || "0",
          payout: mor.payout[index]?.toString() || "0",
        }));
        setMOECrows(focusdata);
      } 
    //   else if (Itype === "Senior OSM Incentive") {
    //     const response = await axios.get(`/senior_osm/${Iid}`);

    //     const SchemeData = response.data;
    //     const scheme = SchemeData.incentive_master;
    //     setInput({
    //       incentivename: scheme.incentive_name,
    //       incentiveperiod: scheme.period_id,
    //       incentivetype: scheme.incentive_type,
    //       basedon: scheme.based_on,
    //       model: scheme.model_type,
    //       productcategory: scheme.product_category_id,
    //       applicableto: scheme.applicable_to_id,
    //       payouttype: scheme.payout_type,
    //       imei: scheme.imei_flag,
    //       oecoutlet: scheme.oec_outlet,
    //       maxamount: scheme.max_reward_amt,
    //       osmtype: scheme.osm_type,
    //       cutoffdate: scheme.oec_joining_date_cutoff,
    //       rewardAmount: scheme.max_reward_flag,
    //       oecjoinflag: scheme.oec_joining_date_flag,
    //     });
    //     setApplicableto(Input.applicableto);
    //     setModelblur(Input.model);
    //     setIncentiveperiod(Input.incentiveperiod);
    //     if (Input.rewardAmount == "yes") {
    //       setshowmaxAmt(true);
    //     }
    //     if (Input.oecjoinflag == "yes") {
    //       setShowCutoffDate(true);
    //     }
    //     const sosm = SchemeData.senior_osm;
    //     if (scheme.model_type === "All") {
        

    //       setPOSMRFlag(true);
    //       setSOSMFlag(true);
    //       const oecmaxrange = sosm.payout_details.Prod_OEC_maximumvalues;
    //       const oecrange = sosm.payout_details.Prod_OEC_rangevalues;
    //       const salarymaxrange = sosm.payout_details.salary_OEC_maximumvalues;
    //       const salaryrange = sosm.payout_details.salary_OEC_rangevalues;

    //       const focusdata = oecrange.map((model) => ({
    //         from: model.from,
    //         to: model.to,
    //         payout: model.payout,
    //       }));

    //       setPOSMrows(focusdata);
    //       setPOSMRrows(
    //         oecmaxrange.map((detail) => ({
    //           mfrom: detail.from,
    //           mto: detail.to,
    //           payout: detail.payout,
    //           max: detail.max,
    //         }))
    //       );
    //       const focusdata2 = salaryrange.map((model) => ({
    //         from: model.from,
    //         to: model.to,
    //         payout: model.payout,
    //       }));

    //       setSOSMrows(focusdata2);
    //       setSOSMRrows(
    //         salarymaxrange.map((detail) => ({
    //           mfrom: detail.from,
    //           mto: detail.to,
    //           payout: detail.payout,
    //           max: detail.max,
    //         }))
    //       );
    //     }
    //   }
       else if (Itype === "Slab based additional Incentive") {
        const response = await axios.get(`/slab_based/${Iid}`);

        const SchemeData = response.data;
        const scheme = SchemeData.incentive_master;
        setInput({
          incentivename: scheme.incentive_name,
          mainincentivename: scheme.main_incentive_name,
          incentiveperiod: scheme.period_id,
          incentivetype: scheme.incentive_type,
          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payouttype: scheme.payout_type,
          imei: scheme.imei_flag,
          oecoutlet: scheme.oec_outlet,
          maxamount: scheme.max_reward_amt,
          osmtype: scheme.osm_type,
          cutoffdate: scheme.oec_joining_date_cutoff,
          rewardAmount: scheme.max_reward_flag,
          oecjoinflag: scheme.oec_joining_date_flag,
          
          excludemodelid:scheme.exclude_modal_id,
          excludemodelflag:scheme.exclude_modal_flag,
          excludemodeltype:scheme.exclude_modal_type,
          emieligibleflag:scheme.emi_eligible_flag
        });
        if(scheme.exclude_modal_flag == "yes")
          {
            setshowmodeltype(true);
          }
        setApplicableto(Input.applicableto);
        setModelblur(Input.model);
        setIncentiveperiod(Input.incentiveperiod);
        if (Input.rewardAmount == "yes") {
          setshowmaxAmt(true);
        }
        if (Input.oecjoinflag == "yes") {
          setShowCutoffDate(true);
        }
        const sba = SchemeData.slab_based;
        const sbamodel = sba.model;
        setSBAImodel(sbamodel);

        const range = sba.payout_details.rangevalues;
        console.log(range);
        const sosmdata = range.map((model) => ({
          sfrom: model.sfrom,
          sto: model.sto,
          payout: model.payout,
        }));
        setSBAIrows(sosmdata);
        setSBAIflag(true);

        const payoutdetails = sba.payout_details.maximumrange;
        console.log(payoutdetails);
        setSBAIMRrows(
          payoutdetails.map((detail) => ({
            sfrom: detail.sfrom,
            sto: detail.sto,
            payout: detail.payout,
            max: detail.max,
          }))
        );
        // console.log(SBAIMRrows);
      } else if (Itype === "Pre-Book Offer") {
        const response = await axios.get(`/incentive_prebook_offer/${Iid}`);

        const SchemeData = response.data;
        const scheme = SchemeData.incentive_master;
        setInput({
          incentivename: scheme.incentive_name,
          mainincentivename: scheme.main_incentive_name,
          incentiveperiod: scheme.period_id,
          incentivetype: scheme.incentive_type,
          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payouttype: scheme.payout_type,
          imei: scheme.imei_flag,
          oecoutlet: scheme.oec_outlet,
          maxamount: scheme.max_reward_amt,
          osmtype: scheme.osm_type,
          cutoffdate: scheme.oec_joining_date_cutoff,
          rewardAmount: scheme.max_reward_flag,
          oecjoinflag: scheme.oec_joining_date_flag,
          
          excludemodelid:scheme.exclude_modal_id,
          excludemodelflag:scheme.exclude_modal_flag,
          excludemodeltype:scheme.exclude_modal_type,
          emieligibleflag:scheme.emi_eligible_flag
        });

        if(scheme.exclude_modal_flag == "yes")
          {
            setshowmodeltype(true);
          }

        setApplicableto(Input.applicableto);
        setModelblur(Input.model);
        setIncentiveperiod(Input.incentiveperiod);
        if (Input.rewardAmount == "yes") {
          setshowmaxAmt(true);
        }
        if (Input.oecjoinflag == "yes") {
          setShowCutoffDate(true);
        }
        // const pbo = SchemeData.incentive_prebook_offer;
        const prebook_offer = SchemeData.incentive_prebook_offer;
        const sosmcate = prebook_offer.slab_flag;
        setSelectedCategory(sosmcate);
        const targettypeget = prebook_offer.target_type;
        setptargettype(targettypeget);
        //  alert(targettypeget);

        if (scheme.model_type === "Single") {
          console.log("single");
          console.log(prebook_offer.payout);

          setSelectedModels(
            Model &&
              Model.filter((model) =>
                prebook_offer.models.includes(model.model_id)
              )
          );
          setSelectedValue(
            Model &&
              Model.filter((model) =>
                prebook_offer.models.includes(model.model_id)
              )
          );
          setShowsPBSmodelPayout(true);

          // Debugging logs
          console.log("prebook_offerData before mapping:");

          const prebookpayout = prebook_offer.payout_details.rangevalues;

          const prebook_offerData = prebookpayout.map((item) => {
            let payouts = {};

            Object.keys(item).forEach((key) => {
              if (key !== "slabfrom" && key !== "slabto" && key !== "target") {
                payouts[key] = item[key];
              }
            });

            return {
              slabfrom: item.slabfrom,
              slabto: item.slabto,
              target: item.target,
              ...payouts,
            };
          });

          console.log("prebook_offerData:", prebook_offerData);

          // Set PBSrows with the extracted values
          setPBSrows(prebook_offerData);
          setshowsPRMR(true);
          // console.log(prebook_offer.payout_details.maximumvalues);
          const payoutdetails = prebook_offer.payout_details.maximumvalues;
          const prebook_offerDatamax = payoutdetails.map((item) => {
            let payouts = {};

            Object.keys(item).forEach((key) => {
              if (key !== "slabfrom" && key !== "slabto" && key !== "target") {
                payouts[key] = item[key];
              }
            });

            return {
              slabfrom: item.slabfrom,
              slabto: item.slabto,
              target: item.target,
              max: item.max,
              ...payouts,
            };
          });
          setMRrows(prebook_offerDatamax);

          console.log(MRrows);

          /*const prebook_offerData = prebookpayout.map((item) => ({
                      slabfrom: item.slabfrom,
                      slabto: item.slabto,
                      target: item.target,
          
                    }));
                    
                    console.log("prebook_offerData:", prebook_offerData);
                    
                    // Set PBSrows directly from prebook_offerData
                    setPBSrows(prebook_offerData);
          
                    const input = prebook_offer.payout_details.rangevalues;
          
                    console.log("Input before processing:".input);
                    setshowsPRMR(true);
                    const keys = Object.keys(input);
                    let result = "";
                    const length = input[keys[0]].length;
          
                    for (let i = 0; i < length; i++) {
                      let entry = {};
          
                      keys.forEach((key) => {
                        entry[key] = input[key][i].toString();
                      });
          
                      result.push(entry);
                    }
          
                    console.log("Result array after processing:", result);
          
                    // Combine the two arrays
                    const combinedData = prebook_offerData.map((item) => ({
                      ...item,
                      ...result,
                    }));
          
                    console.log("Combined Data:", combinedData);
          
                    // Store the combined data in PBSrows
                    setPBSrows(combinedData);*/
        }
        if (scheme.model_type === "Multiple") {
          setSelectedModels(
            ModelGroup &&
              ModelGroup.filter((model) =>
                prebook_offer.models.includes(model.model_group_id)
              )
          );
          setSelectedValue(
            ModelGroup &&
              ModelGroup.filter((model) =>
                prebook_offer.models.includes(model.model_group_id)
              )
          );
          setshowsPBMmodelPayout(true);

          /*  const prebook_offerData = prebook_offer.slab_from.map(
                        (model, index) => ({
                          slabfrom: prebook_offer.slab_from[index]?.toString() || "0",
                          slabto: prebook_offer.slab_to[index]?.toString() || "0",
                          target: prebook_offer.target_ach_percent[index]?.toString() || "0",
                        })
                      );
                      setshowsPRMR(true);*/
          const prebookpayout = prebook_offer.payout_details.rangevalues;

          const prebook_offerData = prebookpayout.map((item) => {
            let payouts = {};

            Object.keys(item).forEach((key) => {
              if (key !== "slabfrom" && key !== "slabto" && key !== "target") {
                payouts[key] = item[key];
              }
            });

            return {
              slabfrom: item.slabfrom,
              slabto: item.slabto,
              target: item.target,
              ...payouts,
            };
          });

          console.log("prebook_offerData:", prebook_offerData);

          // Set PBSrows with the extracted values
          setcPBMrows(prebook_offerData);
          setshowsPRMR(true);
          // console.log(prebook_offer.payout_details.maximumvalues);
          const payoutdetails = prebook_offer.payout_details.maximumvalues;
          const prebook_offerDatamax = payoutdetails.map((item) => {
            let payouts = {};

            Object.keys(item).forEach((key) => {
              if (key !== "slabfrom" && key !== "slabto" && key !== "target") {
                payouts[key] = item[key];
              }
            });

            return {
              slabfrom: item.slabfrom,
              slabto: item.slabto,
              target: item.target,
              max: item.max,
              ...payouts,
            };
          });
          setMRrows(prebook_offerDatamax);

          console.log(MRrows);

          setshowsPRMR(true);
        }
      } else if (Itype === "Growth Over Base Incentive") {
        const response = await axios.get(`/growth_based/${Iid}`);

        const SchemeData = response.data;
        const scheme = SchemeData.incentive_master;
        setInput({
          incentivename: scheme.incentive_name,
          mainincentivename: scheme.main_incentive_name,
          incentiveperiod: scheme.period_id,
          incentivetype: scheme.incentive_type,
          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payouttype: scheme.payout_type,
          imei: scheme.imei_flag,
          oecoutlet: scheme.oec_outlet,
          maxamount: scheme.max_reward_amt,
          osmtype: scheme.osm_type,
          cutoffdate: scheme.oec_joining_date_cutoff,
          rewardAmount: scheme.max_reward_flag,
          oecjoinflag: scheme.oec_joining_date_flag,
          
          excludemodelid:scheme.exclude_modal_id,
          excludemodelflag:scheme.exclude_modal_flag,
          excludemodeltype:scheme.exclude_modal_type,
          emieligibleflag:scheme.emi_eligible_flag
        });

        if(scheme.exclude_modal_flag == "yes")
          {
            setshowmodeltype(true);
          }

        if (Input.rewardAmount == "yes") {
          setshowmaxAmt(true);
        }
        if (Input.oecjoinflag == "yes") {
          setShowCutoffDate(true);
        }

        
        const growthdata = SchemeData.growth_based;
        setbasePeriod(SchemeData.growth_based.basePeriod);
        const unitper = Object.keys(growthdata.unit_point).map((key) => ({
          unitValue: key,
          percentageValue: growthdata.unit_point[key]?.toString() || "0",
        }));

        setUnitPercentage(unitper);
        console.log(unitPercentage.length)
        setshowsGOBmodelPayout(true);
        const Data = growthdata.model.map((model) => ({
          model: model.toString() || "0",
        }));
        console.log(Data);
        const input = growthdata.payout;
        const keys = Object.keys(input);
        let result = [];
        const length = input[keys[0]].length;

        for (let i = 0; i < length; i++) {
          let entry = {};

          keys.forEach((key) => {
            entry[key] = input[key][i].toString();
          });

          result.push(entry);
        }
        console.log(result);
        // Combine the two arrays
        const combinedData = Data.map((item, index) => ({
          ...item,
          ...result[index],
        }));
        setGOBrows(combinedData);
        console.log(GOBrows);
      } else if (Itype === "General Incentive Scheme") {
        const response = await axios.get(`/general/${Iid}`);

        const SchemeData = response.data;
        const scheme = SchemeData.incentive_master;
        setInput({
          incentivename: scheme.incentive_name,
          mainincentivename: scheme.main_incentive_name,
          incentiveperiod: scheme.period_id,
          incentivetype: scheme.incentive_type,
          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payouttype: scheme.payout_type,
          imei: scheme.imei_flag,
          oecoutlet: scheme.oec_outlet,
          maxamount: scheme.max_reward_amt,
          osmtype: scheme.osm_type,
          cutoffdate: scheme.oec_joining_date_cutoff,
          rewardAmount: scheme.max_reward_flag,
          oecjoinflag: scheme.oec_joining_date_flag,
          
          excludemodelid:scheme.exclude_modal_id,
          excludemodelflag:scheme.exclude_modal_flag,
          excludemodeltype:scheme.exclude_modal_type,
          emieligibleflag:scheme.emi_eligible_flag
        });
        if(scheme.exclude_modal_flag == "yes")
          {
            setshowmodeltype(true);
          }

        setApplicableto(Input.applicableto);
        setModelblur(Input.model);
        setIncentiveperiod(Input.incentiveperiod);
        if (Input.rewardAmount == "yes") {
          setshowmaxAmt(true);
        }
        if (Input.oecjoinflag == "yes") {
          setShowCutoffDate(true);
        }

        const general = SchemeData.general;
        setSelectedOptions(general.checked_val);

        const fsellinmax = general.payout_details.FSell_In_MaxValues;
        const fsellinrange = general.payout_details.FSell_In_RangeValues;
        const fselloutmax = general.payout_details.FSell_Out_MaxValues;
        const fselloutrange = general.payout_details.FSell_Out_RangeValues;
        const oecmax = general.payout_details.OEC_MaxValues;
        const oecrange = general.payout_details.OEC_RangeValues;
        const sellinmax = general.payout_details.Sell_In_MaxValues;
        const sellinrange = general.payout_details.Sell_In_RangeValues;
        const selloutmax = general.payout_details.Sell_Out_MaxValues;
        const selloutrange = general.payout_details.Sell_Out_RangeValues;

        const primarymax = general.payout_details.Primary_MaxValues;
        const primaryrange = general.payout_details.Primary_RangeValues;
        const fprimarymax = general.payout_details.FPrimary_MaxValues;
        const fprimaryrange = general.payout_details.FPrimary_RangeValues;

        const loecrange = general.payout_details.Prod_OEC_RangeValues;
        const salaryrange = general.payout_details.Salary_OEC_RangeValues;

       
        const newValues = {
          sellin: general.sellin_targettype,
          sellout: general.sellout_targettype,
          fsellin: general.fsellin_targettype,
          fsellout: general.fsellout_targettype,
          primary: general.primary_targettype,
          fprimary:general.fprimary_targettype

        };

        setGTarget((prevState) => ({
          ...prevState, // Spread the existing properties
          sellin: newValues.sellin, // Assign new values
          sellout: newValues.sellout,
          fsellin: newValues.fsellin,
          fsellout: newValues.fsellout,
          primary: newValues.primary,
          Fprimary: newValues.fprimary,
        }));

      
        if (selectedOptions.includes("Primary")) {
           
            const mdata = primaryrange.map((model) => ({
              tfrom: model.tfrom,
              tto: model.tto,
              payout: model.payout,
            }));
            setGPMrows(mdata);
            setGPMMRFlag(true);
  
            setGPMMRrows(
                primarymax.map((detail) => ({
                tfrom: detail.tfrom,
                tto: detail.tto,
                payout: detail.payout,
                max: detail.max,
              }))
            );
          }

          if (selectedOptions.includes("Focus Model - Primary")) {
           
            const mdata = fprimaryrange.map((model) => ({
              tfrom: model.tfrom,
              tto: model.tto,
              payout: model.payout,
            }));
            setFGPMrows(mdata);
            setFGPMMRFlag(true);
  
            setFGPMMRrows(
                fprimarymax.map((detail) => ({
                tfrom: detail.tfrom,
                tto: detail.tto,
                payout: detail.payout,
                max: detail.max,
              }))
            );
          }


        if (selectedOptions.includes("Sell-In")) {
          /*const sellin = general.sellin_target_from.map((model, index) => ({
          
                      tfrom: general.sellin_target_from[index]?.toString() || "0",
                      tto: general.sellin_target_to[index]?.toString() || "0",
                      payout: general.sellin_payout[index]?.toString() || "0",
                    }));
                    setGSIrows(sellin); */
          const mdata = sellinrange.map((model) => ({
            tfrom: model.tfrom,
            tto: model.tto,
            payout: model.payout,
          }));
          setGSIrows(mdata);
          setGSIMRFlag(true);

          //  setGTarget(general.sellin_targettype);
          setGSIMRrows(
            sellinmax.map((detail) => ({
              tfrom: detail.tfrom,
              tto: detail.tto,
              payout: detail.payout,
              max: detail.max,
            }))
          );
        }

        if (selectedOptions.includes("Sell-Out")) {
          const mdata = selloutrange.map((model) => ({
            tfrom: model.tfrom,
            tto: model.tto,
            payout: model.payout,
          }));

          setGSOrows(mdata);
          setGSOMRFlag(true);
          // setGTarget(general.sellout_targettype);
          setGSOMRrows(
            selloutmax.map((detail) => ({
              tfrom: detail.tfrom,
              tto: detail.tto,
              payout: detail.payout,
              max: detail.max,
            }))
          );
        }

        if (selectedOptions.includes("Focus Model - Sell-In")) {
          const mdata = fsellinrange.map((model) => ({
            tfrom: model.tfrom,
            tto: model.tto,
            payout: model.payout,
          }));
          setGFSIrows(mdata);
          setFGSImodel(general.fsellin_model);
          setFGSIMRFlag(true);
          //setGTarget(general.fsellin_targettype);
          setGFSIMRrows(
            fsellinmax.map((detail) => ({
              tfrom: detail.tfrom,
              tto: detail.tto,
              payout: detail.payout,
              max: detail.max,
            }))
          );
        }

        if (selectedOptions.includes("Focus Model - Sell-Out")) {
          const mdata = fselloutrange.map((model) => ({
            tfrom: model.tfrom,
            tto: model.tto,
            payout: model.payout,
          }));
          setGFSOrows(mdata);
          setFGSOmodel(general.fsellout_model);
          // setGTarget(general.fsellout_targettype);
          setFGSOMRFlag(true);
          setGFSOMRrows(
            fselloutmax.map((detail) => ({
              tfrom: detail.tfrom,
              tto: detail.tto,
              payout: detail.payout,
              max: detail.max,
            }))
          );
        }

        if (selectedOptions.includes("OEC Productivity")) {
          const mdata = oecrange.map((model) => ({
            pfrom: model.pfrom,
            pto: model.pto,
            payout: model.payout,
          }));
          setGOECrows(mdata);
          setGOECMRFlag(true);
          setGOECMRrows(
            oecmax.map((detail) => ({
              pfrom: detail.pfrom,
              pto: detail.pto,
              payout: detail.payout,
              max: detail.max,
            }))
          );
        }

        if (selectedOptions.includes("100% Salary Achievement OEC Count")) {   
            const focusdata= salaryrange.map((model) => ({
            slab: model.slab,
            payout: model.payout,
            }));
            setSOSMrows(focusdata);
        }

        if (selectedOptions.includes("Low Productivity OEC Count% (Below 30 Qty)")) {
            const focusdata = loecrange.map((model) => ({
              slab: model.slab,
              to: model.to,
              payout: model.payout,
            })); 
            setPOSMrows(focusdata); 
        }

      }
    } catch (error) {
      console.error("Error fetching Model data:", error);
    }
  };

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

  // const modelOptions = Input.excludemodeltype && Input.excludemodeltype == "Single"
  // ? Array.isArray(Model)&& Model.length > 0 ? Model?.filter(item => item.category_name == Input.productcategory)
  //     .map(item => ({ value: item.model_id, label: item.model_name })): []
  // : Array.isArray(ModelGroup) && ModelGroup.length > 0
  //   ? ModelGroup && ModelGroup.filter(item => item.category_name == Input.productcategory)
  //       .map(item => ({ value: item.model_group_id, label: item.model_group_name }))
  //   : []; // Return an empty array if ModelGroup is not an array or is empty

 
// console.log("model" , Model)
//  console.log(Input.excludemodeltype)
//  console.log(Input.productcategory)
//  console.log("Model Options:", modelOptions);

  
const modelOptions = Input.excludemodeltype === "Single"
?Array.isArray(Model)&& Model.length > 0 ?  Model?.map(item => ({ value: item.model_id, label: item.model_name })): [] 
:  Input.excludemodeltype === "Multiple" && Array.isArray(ModelGroup) && ModelGroup.length > 0
  ?  Array.isArray(ModelGroup) && ModelGroup.length > 0 ? ModelGroup.map(item => ({ value: item.model_group_id, label: item.model_group_name })): [] 
  : [];


// Handle select change to update the state
const handleSelectChange = (selectedOption) => {
  console.log("Selected Option:", selectedOption); 
  onChangeValue({
      target: {
          name: 'excludemodelid',
          value: selectedOption ? selectedOption.value : '',
      },
  });
};
  // General Incentive Scheme
  const [GTarget, setGTarget] = useState([
    { sellin: "", sellout: "", fsellin: "", fsellout: "" ,  primary: "", Fprimary: "", },
  ]);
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
        currentRow[field] = "";
        setGSIrows(newRows);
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
          currentRow[field] = "";
          setGSIrows(newRows);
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
          currentRow[field] = "";
          setGSIrows(newRows);
          return;
        }
      }
    }

    setGSIrows(newRows);
  };

  const handleDeleteGSIRow = (index) => {
    if (GSIrows.length === 1) {
      return;
    }
    const newRows = GSIrows.filter((row, i) => i !== index);
    setGSIrows(newRows);
  };
  const handleAddGSIRow = () => {
    const lastRow = GSIrows[GSIrows.length - 1];
    const newRfrom = lastRow.tto
      ? (parseFloat(lastRow.tto) + 0.01).toFixed(2)
      : "";
    const newRow = { tfrom: newRfrom, tto: "", payout: "" };
    setGSIrows([...GSIrows, newRow]);
  };

  //maximum general Incenive scheme sellin

  const setGSImaximumrangepayout = () => {
    const MtoValues = GSIrows.map((row) => parseFloat(row.tto));
    const maxMto = Math.max(...MtoValues);

    if (maxMto !== 0) {
      setGSIMRrows([
        {
          tfrom: parseFloat((maxMto + 0.01).toFixed(2)),
          tto: 100000,
          payout: "",
          max: maxMto,
        },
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
  const [GSIMRFlag, setGSIMRFlag] = useState(false);
  const [GSIMRrows, setGSIMRrows] = useState([
    { tfrom: "", tto: 100000, payout: "", max: "" },
  ]);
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

    const newRows = GSIMRrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setGSIMRrows(newRows);
  };

    // General Incentive Scheme -Primary
    const [GPMrows, setGPMrows] = useState([{ tfrom: "", tto: "", payout: "" }]);
    const handleGPMInputChange = (index, field, value) => {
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
  
      const newRows = GPMrows.map((row, i) =>
        i === index ? { ...row, [field]: value } : row
      );
      setGPMrows(newRows);
    };
  
    const handleGPMInputBlur = (index, field) => {
      const newRows = [...GPMrows];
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
          currentRow[field] = "";
          setGPMrows(newRows);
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
            currentRow[field] = "";
            setGPMrows(newRows);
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
            currentRow[field] = "";
            setGPMrows(newRows);
            return;
          }
        }
      }
  
      setGPMrows(newRows);
    };
  
    const handleDeleteGPMRow = (index) => {
      if (GPMrows.length === 1) {
        return;
      }
      const newRows = GPMrows.filter((row, i) => i !== index);
      setGPMrows(newRows);
    };
    const handleAddGPMRow = () => {
      const lastRow = GPMrows[GPMrows.length - 1];
      const newRfrom = lastRow.tto
        ? (parseFloat(lastRow.tto) + 0.01).toFixed(2)
        : "";
      const newRow = { tfrom: newRfrom, tto: "", payout: "" };
      setGPMrows([...GPMrows, newRow]);
    };
  
    //maximum general Incenive scheme Primary
  
    const setGPMmaximumrangepayout = () => {
      const MtoValues = GPMrows.map((row) => parseFloat(row.tto));
      const maxMto = Math.max(...MtoValues);
  
      if (maxMto !== 0) {
        setGPMMRrows([
          {
            tfrom: parseFloat((maxMto + 0.01).toFixed(2)),
            tto: 100000,
            payout: "",
            max: maxMto,
          },
        ]);
        setGPMMRFlag(true);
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
    const [GPMMRFlag, setGPMMRFlag] = useState(false);
    const [GPMMRrows, setGPMMRrows] = useState([
      { tfrom: "", tto: 100000, payout: "", max: "" },
    ]);
    const handleGPMMRInputChange = (index, field, value) => {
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
  
      const newRows = GPMMRrows.map((row, i) =>
        i === index ? { ...row, [field]: value } : row
      );
      setGPMMRrows(newRows);
    };
  
    // General Incentive Scheme -Primary
    const [FGPMmodel, setFGPMmodel] = useState("");
    const [FGPMrows, setFGPMrows] = useState([
      { tfrom: "", tto: "", payout: "" },
    ]);
    const handleFGPMInputChange = (index, field, value) => {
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
  
      const newRows = FGPMrows.map((row, i) =>
        i === index ? { ...row, [field]: value } : row
      );
      setFGPMrows(newRows);
    };
  
    const handleFGPMInputBlur = (index, field) => {
      const newRows = [...FGPMrows];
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
          currentRow[field] = "";
          setFGPMrows(newRows);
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
            currentRow[field] = "";
            setFGPMrows(newRows);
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
            currentRow[field] = "";
            setFGPMrows(newRows);
            return;
          }
        }
      }
  
      setFGPMrows(newRows);
    };
  
    const handleDeleteFGPMRow = (index) => {
      if (FGPMrows.length === 1) {
        return;
      }
      const newRows = FGPMrows.filter((row, i) => i !== index);
      setFGPMrows(newRows);
    };
    const handleAddFGPMRow = () => {
      const lastRow = FGPMrows[FGPMrows.length - 1];
      const newRfrom = lastRow.tto
        ? (parseFloat(lastRow.tto) + 0.01).toFixed(2)
        : "";
      const newRow = { tfrom: newRfrom, tto: "", payout: "" };
      setFGPMrows([...FGPMrows, newRow]);
    };
  
    //maximum general Incenive scheme Primary FOCUS
  
    const setFGPMmaximumrangepayout = () => {
      const MtoValues = FGPMrows.map((row) => parseFloat(row.tto));
      const maxMto = Math.max(...MtoValues);
  
      if (maxMto !== 0) {
        setFGPMMRrows([
          {
            tfrom: parseFloat((maxMto + 0.01).toFixed(2)),
            tto: 100000,
            payout: "",
            max: maxMto,
          },
        ]);
        setFGPMMRFlag(true);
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
    const [FGPMMRFlag, setFGPMMRFlag] = useState(false);
    const [FGPMMRrows, setFGPMMRrows] = useState([
      { tfrom: "", tto: 100000, payout: "", max: "" },
    ]);
    const handleFGPMMRInputChange = (index, field, value) => {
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
  
      const newRows = FGPMMRrows.map((row, i) =>
        i === index ? { ...row, [field]: value } : row
      );
      setFGPMMRrows(newRows);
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
        currentRow[field] = "";
        setGSOrows(newRows);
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
          currentRow[field] = "";
          setGSOrows(newRows);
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
          currentRow[field] = "";
          setGSOrows(newRows);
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
    const lastRow = GSOrows[GSOrows.length - 1];
    const newRfrom = lastRow.tto
      ? (parseFloat(lastRow.tto) + 0.01).toFixed(2)
      : "";
    console.log(newRfrom);
    const newRow = { tfrom: newRfrom, tto: "", payout: "" };
    setGSOrows([...GSOrows, newRow]);
  };

  const setGSOmaximumrangepayout = () => {
    const MtoValues = GSOrows.map((row) => parseFloat(row.tto));
    const maxMto = Math.max(...MtoValues);

    if (maxMto !== 0) {
      setGSOMRrows([
        {
          tfrom: parseFloat((maxMto + 0.01).toFixed(2)),
          tto: 100000,
          payout: "",
          max: maxMto,
        },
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
  const [GSOMRFlag, setGSOMRFlag] = useState(false);
  const [GSOMRrows, setGSOMRrows] = useState([
    { tfrom: "", tto: "", payout: "" },
  ]);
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

    const newRows = GFSIrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setGFSIrows(newRows);
  };

  const handleGFSIInputBlur = (index, field) => {
    const newRows = [...GFSIrows];
    const threshold = parseFloat(newRows[newRows.length - 1].tfrom);
    console.log(threshold);
    console.log(newRows);
    const currentRow = newRows[index];
    const tfromValue = parseFloat(currentRow.tfrom);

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
        currentRow[field] = "";
        setGFSIrows(newRows);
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
          currentRow[field] = "";
          setGFSIrows(newRows);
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
          currentRow[field] = "";
          setGFSIrows(newRows);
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
    const lastRow = GFSIrows[GFSIrows.length - 1];
    const newRfrom = lastRow.tto
      ? (parseFloat(lastRow.tto) + 0.01).toFixed(2)
      : "";
    const newRow = { tfrom: newRfrom, tto: "", payout: "" };
    setGFSIrows([...GFSIrows, newRow]);
  };

  const setFGSImaximumrangepayout = () => {
    const MtoValues = GFSIrows.map((row) => parseFloat(row.tto));
    const maxMto = Math.max(...MtoValues);

    if (maxMto !== 0) {
      setGFSIMRrows([
        {
          tfrom: parseFloat((maxMto + 0.01).toFixed(2)),
          tto: 100000,
          payout: "",
          max: maxMto,
        },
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

  const [FGSIMRFlag, setFGSIMRFlag] = useState(false);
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
        currentRow[field] = "";
        setGFSOrows(newRows);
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
          currentRow[field] = "";
          setGFSOrows(newRows);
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
          currentRow[field] = "";
          setGFSOrows(newRows);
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
    const lastRow = GFSOrows[GFSOrows.length - 1];
    const newRfrom = lastRow.tto
      ? (parseFloat(lastRow.tto) + 0.01).toFixed(2)
      : "";
    const newRow = { tfrom: newRfrom, tto: "", payout: "" };
    setGFSOrows([...GFSOrows, newRow]);
  };

  const setFGSOmaximumrangepayout = () => {
    const MtoValues = GFSOrows.map((row) => parseFloat(row.tto));
    const maxMto = Math.max(...MtoValues);

    if (maxMto !== 0) {
      setGFSOMRrows([
        {
          tfrom: parseFloat((maxMto + 0.01).toFixed(2)),
          tto: 100000,
          payout: "",
          max: maxMto,
        },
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

  const [FGSOMRFlag, setFGSOMRFlag] = useState(false);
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
        currentRow[field] = "";
        setGOECrows(newRows);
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
          currentRow[field] = "";
          setGOECrows(newRows);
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
          currentRow[field] = "";
          setGOECrows(newRows);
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
    // setGOECrows([...GOECrows, { pfrom: "", pto: "", payout: "" }]);
    const lastRow = GOECrows[GOECrows.length - 1];
    const newRfrom = lastRow.pto ? parseFloat(lastRow.pto) + 1 : "";
    const newRow = { pfrom: newRfrom, pto: "", payout: "" };
    setGOECrows([...GOECrows, newRow]);
  };

  const setGOECmaximumrangepayout = () => {
    const MtoValues = GOECrows.map((row) => parseFloat(row.pto));
    const maxMto = Math.max(...MtoValues);

    if (maxMto !== 0) {
      setGOECMRrows([
        { pfrom: maxMto + 1, pto: 1000000000, payout: "", max: maxMto },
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

  const [FGOECMRFlag, setGOECMRFlag] = useState(false);
  const [GOECMRrows, setGOECMRrows] = useState([
    { pfrom: "", pto: 1000000000, payout: "", max: "" },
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
        currentRow[field] = "";
        setMOProws(newRows);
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
          currentRow[field] = "";
          setMOProws(newRows);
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
          currentRow[field] = "";
          setMOProws(newRows);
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
    // setMOProws([...MOProws, { mfrom: "", mto: "", payout: "" }]);

    const lastRow = MOProws[MOProws.length - 1];
    const newRfrom = lastRow.mto ? parseFloat(lastRow.mto) + 1 : "";
    const newRow = { mfrom: newRfrom, mto: "", payout: "" };
    setMOProws([...MOProws, newRow]);
  };

  const setMOPmaximumrangepayout = () => {
    const MtoValues = MOProws.map((row) => parseFloat(row.mto));
    const maxMto = Math.max(...MtoValues);

    if (maxMto !== 0) {
      setMOPMRrows([
        {
          mfrom: maxMto + 1,
          mto: 100000,
          payout: "",
          max: maxMto,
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

  const [MOPMRFlag, setMOPMRFlag] = useState(false);
  const [MOPMRrows, setMOPMRrows] = useState([
    { mfrom: "", mto: 100000, payout: "", max: "" },
  ]);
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

    const newRows = MOPMRrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setMOPMRrows(newRows);
  };

  // Senior OSM Incentive
//Salary Achievement OEC Count
const [SOSMrows, setSOSMrows] = useState([{ slab: "", payout: "" }]);
const handleSOSMInputChange = (index, field, value) => {
  if (field === "slab"  || field === "payout") {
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

  const newRows = SOSMrows.map((row, i) =>
    i === index ? { ...row, [field]: value } : row
  );
  setSOSMrows(newRows);
};
const handleDeleteSOSMRow = (index) => {
  const newRows = SOSMrows.filter((row, i) => i !== index);
  setSOSMrows(newRows);
};
const handleAddSOSMRow = () => {
  const newRow = { slab: "", payout: "" };
  setSOSMrows([...SOSMrows, newRow]);
};

const handleSOSMBlur = (index) => {
    if (index > 0) {
      const currentSlab = parseFloat(SOSMrows[index].slab);
      const previousSlab = parseFloat(SOSMrows[index - 1].slab);
  
      if (currentSlab <= previousSlab) {
        Swal.fire({
          icon: "error",
          text: "Slab must be greater than the previous slab value.",
          timer: 2000,
          showConfirmButton: false,
        });
        const newRows = SOSMrows.map((row, i) =>
          i === index ? { ...row, slab: "" } : row
        );
        setSOSMrows(newRows);
      }
    }
  };
//Low Productivity OEC Count

const [POSMrows, setPOSMrows] = useState([{ slab:"", payout: "" }]);
const handlePOSMInputChange = (index, field, value) => {
  if (field === "slab" || field === "payout") {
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

  const newRows = POSMrows.map((row, i) =>
    i === index ? { ...row, [field]: value } : row
  );
  setPOSMrows(newRows);
};
const handlePOSMBlur = (index) => {
    if (index > 0) {
      const currentSlab = parseFloat(POSMrows[index].slab);
      const previousSlab = parseFloat(POSMrows[index - 1].slab);
  
      // Ensure current slab is greater than previous slab
      if (currentSlab <= previousSlab) {
        Swal.fire({
          icon: "error",
          text: "Slab must be greater than the previous slab value.",
          timer: 2000,
          showConfirmButton: false,
        });
        const newRows = POSMrows.map((row, i) =>
          i === index ? { ...row, slab: "" } : row
        );
        setPOSMrows(newRows);
      }
    }
  };

const handleDeletePOSMRow = (index) => {
  const newRows = POSMrows.filter((row, i) => i !== index);
  setPOSMrows(newRows);
};
const handleAddPOSMRow = () => {
  const newRow = { slab: "", payout: "" };
  setPOSMrows([...POSMrows, newRow]);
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
        currentRow[field] = "";
        setSBAIrows(newRows);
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
          currentRow[field] = "";
          setSBAIrows(newRows);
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
          currentRow[field] = "";
          setSBAIrows(newRows);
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
    // setSBAIrows([...SBAIrows, { sfrom: "", sto: "", payout: "" }]);

    const lastRow = SBAIrows[SBAIrows.length - 1];
    const newRfrom = lastRow.sto ? parseFloat(lastRow.sto) + 1 : "";
    const newRow = { sfrom: newRfrom, sto: "", payout: "" };
    setSBAIrows([...SBAIrows, newRow]);
  };

  const setSBAImaximumrangepayout = () => {
    const MtoValues = SBAIrows.map((row) => parseFloat(row.sto));
    const maxMto = Math.max(...MtoValues);

    if (maxMto !== 0) {
      setSBAIMRrows([
        { sfrom: maxMto + 1, sto: 100000, payout: "", max: maxMto },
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
    { sfrom: "", sto: 100000, payout: "", max: "" },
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

    const newRows = SBAIMRrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setSBAIMRrows(newRows);
  };

  //Master OEC Reward
  const [MOECmodel, setMOECmodel] = useState({
    target_type1: "",
    target_type2: "",
    target_type3: "",
  });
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

    const newRows = MOECrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setMOECrows(newRows);
  };
  //Prebook Offer single
  const [ptargettype, setptargettype] = useState([{ target: "" }]);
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
        currentRow[field] = "";
        setPBSrows(newRows);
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
          currentRow[field] = "";
          setPBSrows(newRows);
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
          currentRow[field] = "";
          setPBSrows(newRows);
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
    // setPBSrows([...PBSrows, { slabfrom: "", slabto: "", target: "" }]);

    const lastRow = PBSrows[PBSrows.length - 1];
    const newRfrom = lastRow.slabto ? parseFloat(lastRow.slabto) + 1 : "";
    const newRow = { slabfrom: newRfrom, slabto: "" };
    setPBSrows([...PBSrows, newRow]);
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
        currentRow[field] = "";
        setcPBMrows(newRows);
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
          currentRow[field] = "";
          setcPBMrows(newRows);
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
          currentRow[field] = "";
          setcPBMrows(newRows);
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
    // setcPBMrows([...cPBMrows, { slabfrom: "", slabto: "", target: "" }]);

    const lastRow = cPBMrows[cPBMrows.length - 1];
    const newRfrom = lastRow.slabto
      ? (parseFloat(lastRow.slabto) + 1)
      : "";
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
        setMRrows([
          {
            slabfrom: parseFloat((maxrto + 1)),
            slabto: 100000,
            max: maxrto,
          },
        ]);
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

  const [Focus, SetFocus] = useState({
    targett1: "",
    targett2: "",
    targett1_type: "",
    targett2_type: "",
  });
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

    if (
      (field === "emit1" ||
        field === "emit2" ||
        field === "wemit1" ||
        field === "wemit2") &&
      Input.payouttype === "Percentage"
    ) {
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

    if (
      (field === "emit1" ||
        field === "emit2" ||
        field === "wemit1" ||
        field === "wemit2") &&
      Input.payouttype === "Percentage"
    ) {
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
  const plsvalidation = () => {
    const emptyFields = units.filter((unit) => unit.value.trim() === "");
    if (emptyFields.length > 0) {
      Swal.fire({
        icon: "error",
        text: "Please fill Sell-Out Unit / Slab !",
        type: "error",
        timer: 2000,
        showConfirmButton: false,
      });
      return false;
    }
    setshowsPLSmodelPayout(true);
    return true;
  };

  // PLS Addl Sell-Out ALL

  const [PLSrows, setPLSrows] = useState([{ salaryband: "" }]);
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
  const [basePeriod,setbasePeriod] =useState("")
  const [unitPercentage, setUnitPercentage] = useState([
    { id: 1, unitValue: "", percentageValue: "" },
  ]);
  const handleUnitPercentageChange = (index, event, field) => {
    const value = event.target.value;
    const updatedUnitPercentage = [...unitPercentage];
    updatedUnitPercentage[index][field] = value;
    setUnitPercentage(updatedUnitPercentage);
  };
  
  const handleUnitPercentageBlur = (index, field) => {
    const value = unitPercentage[index][field];
  
    if (value < 0) {
      Swal.fire({
        icon: "error",
        text: "Invalid input! No negative values allowed.",
        timer: 2000,
        showConfirmButton: false,
      });
      return;
    }
  
    if (
      field === "unitValue" &&
      unitPercentage.some((unit, i) => unit.unitValue === value && i !== index)
    ) {
      Swal.fire({
        icon: "error",
        text: "Duplicate unit value!",
        timer: 2000,
        showConfirmButton: false,
      });
      const updatedUnitPercentage = [...unitPercentage];
      updatedUnitPercentage[index].unitValue = ""; // Resetting the value on duplicate
      setUnitPercentage(updatedUnitPercentage);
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

  const updateincentive = () => {
    if (
      !Input.incentivename ||
      !Input.mainincentivename ||
      !Input.incentiveperiod ||
      !Input.incentivetype ||
      !Input.basedon ||
      !Input.model ||
      !Input.productcategory ||
      !Input.applicableto ||
      !Input.payouttype ||
      !Input.emieligibleflag ||
      Input.incentivename == "" ||
      Input.mainincentivename == "" ||
      Input.incentiveperiod == "" ||
      Input.incentivetype == "" ||
      Input.basedon == "" ||
      Input.model == "" ||
      Input.productcategory == "" ||
      Input.imei == "" ||
      Input.applicableto == "" ||
      Input.payouttype == "" ||
      Input.rewardAmount == "" ||
      Input.emieligibleflag == "" 

      //Input.oecoutlet == ""
    ) {
      console.log(Input);
      Swal.fire({
        icon: "error",
        text: "Please fill all the values...",
        type: "error",
        timer: 2000,
        showConfirmButton: false,
      });
      return;
    }

    if (Input.rewardAmount === "yes") {
      if (Input.maxamount === "" || !Input.maxamount) {
        console.log("max empty");
        Swal.fire({
          icon: "error",
          text: "Please fill maximum amount values...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      }
    }
    if (Input.applicableto === "4" || Input.applicableto === 4) {
      console.log("4");
      if (Input.oecjoinflag === "yes") {
        if (Input.cutoffdate == "" || !Input.cutoffdate) {
          console.log("oec cutooff null");
          Swal.fire({
            icon: "error",
            text: "Please fill cutt off date...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      } else {
        if (Input.oecjoinflag === "") {
          Swal.fire({
            icon: "error",
            text: "Please fill oec joining flag cannot be empty...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      }
    }
    if (Input.applicableto === "3" || Input.applicableto === 3) {
      console.log("3");
      if (
        Input.osmtype === "" ||
        !Input.osmtype ||
        Input.osmtype === "Select an option"
      ) {
        console.log("osm type null");
        Swal.fire({
          icon: "error",
          text: "Please fill OSM Type...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
        return;
      } else {
        console.log(Input.osmtype);
      }
      console.log("else of out 3");
    }
    if (Input.incentivetype === "MOP Flat Incentive") {
      let mfrom_array = [];
      let mto_array = [];
      let payout_Array = [];
      let payoutdetails = {};
      let flag = 0;
      if (Input.model === "All") {
        MOProws.forEach((item) => {
          if (item.mfrom != "" && item.mto != "" && item.payout != "") {
            mfrom_array.push(parseFloat(item.mfrom));
            mto_array.push(parseFloat(item.mto));
            payout_Array.push(parseFloat(item.payout));
          } else {
            flag = 1;
          }
        });
        MOPMRrows.forEach((item) => {
          if (item.mfrom != "" && item.mto != "" && item.payout != "") {
            mfrom_array.push(parseFloat(item.mfrom));
            mto_array.push(parseFloat(item.mto));
            payout_Array.push(parseFloat(item.payout));
          } else {
            flag = 1;
          }
        });

        payoutdetails = {
          rangedetails: MOProws,
          maximumrange: MOPMRrows,
        };

        if (flag == 1) {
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
              .put(`/mop_flat/${Iid}`, {
                incentive_name: Input.incentivename,
                main_incentive_name: Input.mainincentivename,
                period_id: Input.incentiveperiod,
                incentive_type: Input.incentivetype,
                based_on: Input.basedon,
                model_type: Input.model,
                product_category_id: Input.productcategory,
                applicable_to_id: Input.applicableto,
                payouttype: Input.payouttype,
                imei_flag: Input.imei,
                mop_from: mfrom_array,
                mop_to: mto_array,
                mop_payout: payout_Array,
                payout_details: payoutdetails,
                oec_joining_date_cutoff: Input.cutoffdate,
                osm_type: Input.osmtype,
                max_reward_flag: Input.rewardAmount,
                max_reward_amt: Input.maxamount,
                oec_joining_date_flag: Input.oecjoinflag,
                oec_outlet: Input.oecoutlet,
                emi_eligible_flag: Input.emieligibleflag,
                exclude_modal_flag: Input.excludemodelflag,
                exclude_modal_id: Input.excludemodelid, 
                exclude_modal_type: Input.excludemodeltype, 
              })
              .then((res) => {
                if (res.data.success === 1) {
                  Swal.fire({
                    icon: "success",
                    text: "Incentive Updated",
                    type: "success",
                    timer: 2000,
                    showConfirmButton: false,
                  });
                  setTimeout(() => {
                    // navigate("/scheme");
                    navigate(`/IncentiveTermscondition/?id=${Iid}&schemePeriodId=${Input.incentiveperiod}`);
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
    } else if (Input.incentivetype === "Slab based additional Incentive") {
      let sfrom_array = [];
      let sto_array = [];
      let payout_Array = [];
      let payout_details = {};
      let flag = 0;
      SBAIrows.forEach((item) => {
        if (item.sfrom != "" && item.sto != "" && item.payout != "") {
          sfrom_array.push(parseFloat(item.sfrom));
          sto_array.push(parseFloat(item.sto));
          payout_Array.push(parseFloat(item.payout));
        } else {
          flag = 1;
        }
      });

      SBAIMRrows.forEach((item) => {
        if (item.sfrom != "" && item.sto != "" && item.payout != "") {
          sfrom_array.push(parseFloat(item.sfrom));
          sto_array.push(parseFloat(item.sto));
          payout_Array.push(parseFloat(item.payout));
        } else {
          flag = 1;
        }
      });

      payout_details = {
        rangevalues: SBAIrows,
        maximumrange: SBAIMRrows,
      };

      if (
        (Input.model === "Single" || Input.model === "Multiple") &&
        (SBAImodel === "" || SBAImodel === "Select an option")
      ) {
        flag = 1;
      }
      if (flag == 1) {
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
            .put(`/slab_based/${Iid}`, {
              incentive_name: Input.incentivename,
              main_incentive_name: Input.mainincentivename,
              period_id: Input.incentiveperiod,
              incentive_type: Input.incentivetype,
              based_on: Input.basedon,
              model_type: Input.model,

              product_category_id: Input.productcategory,
              applicable_to_id: Input.applicableto,
              payouttype: Input.payouttype,
              imei_flag: Input.imei,
              model: SBAImodel,
              from: sfrom_array,
              to: sto_array,
              payout: payout_Array,
              payout_details: payout_details,
              oec_joining_date_cutoff: Input.cutoffdate,
              osm_type: Input.osmtype,
              max_reward_flag: Input.rewardAmount,
              max_reward_amt: Input.maxamount,
              oec_joining_date_flag: Input.oecjoinflag,
              oec_outlet: Input.oecoutlet,
              emi_eligible_flag: Input.emieligibleflag,
              exclude_modal_flag: Input.excludemodelflag,
              exclude_modal_id: Input.excludemodelid, 
              exclude_modal_type: Input.excludemodeltype, 
            })
            .then((res) => {
              if (res.data.success === 1) {
                Swal.fire({
                  icon: "success",
                  text: "Incentive Updated",
                  type: "success",
                  timer: 2000,
                  showConfirmButton: false,
                });
                setTimeout(() => {
                  // navigate("/scheme");
                  navigate(`/IncentiveTermscondition/?id=${Iid}&schemePeriodId=${Input.incentiveperiod}`);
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
    } else if (Input.incentivetype === "Master OEC Reward") {
      let kpi_array = [];
      let payout_Array = [];
      let flag = 0;

      if (
        MOECmodel.target_type1 == "" ||
        MOECmodel.target_type1 == null ||
        MOECmodel.target_type2 == "" ||
        MOECmodel.target_type2 == null ||
        MOECmodel.target_type3 == "" ||
        MOECmodel.target_type3 == null
      ) {
        flag = 1;
      }

      MOECrows.forEach((item) => {
        if (item.kpi != "" && item.payout != "") {
          kpi_array.push(item.kpi);
          payout_Array.push(parseFloat(item.payout));
        } else {
          flag = 1;
        }
      });

      if (flag == 1) {
        Swal.fire({
          icon: "error",
          text: "please fill payout values...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
      } else {
        try {
          axios
            .put(`/master_oec_reward/${Iid}`, {
              incentive_name: Input.incentivename,
              main_incentive_name: Input.mainincentivename,
              period_id: Input.incentiveperiod,
              incentive_type: Input.incentivetype,
              based_on: Input.basedon,
              model_type: Input.model,
              product_category_id: Input.productcategory,
              applicable_to_id: Input.applicableto,
              payouttype: Input.payouttype,
              imei_flag: Input.imei,
              // model: MOECmodel.model,
              target_type1: MOECmodel.target_type1,
              target_type2: MOECmodel.target_type2,
              target_type3: MOECmodel.target_type3,
              kpy: kpi_array,
              payout: payout_Array,
              oec_joining_date_cutoff: Input.cutoffdate,
              osm_type: Input.osmtype,
              max_reward_flag: Input.rewardAmount,
              max_reward_amt: Input.maxamount,
              oec_joining_date_flag: Input.oecjoinflag,
              oec_outlet: Input.oecoutlet,
              emi_eligible_flag: Input.emieligibleflag,
              exclude_modal_flag: Input.excludemodelflag,
              exclude_modal_id: Input.excludemodelid, 
              exclude_modal_type: Input.excludemodeltype, 
            })
            .then((res) => {
              if (res.data.success === 1) {
                Swal.fire({
                  icon: "success",
                  text: "Incentive Updated",
                  type: "success",
                  timer: 2000,
                  showConfirmButton: false,
                });
                setTimeout(() => {
                  // navigate("/scheme");
                  navigate(`/IncentiveTermscondition/?id=${Iid}&schemePeriodId=${Input.incentiveperiod}`);
                }, 2000);
              } else if (res.data.success === 2) {
                Swal.fire({
                  icon: "error",
                  text: "Incentive Name already exists...",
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
    } else if (Input.incentivetype === "Focus Model Incentive") {
      let emit1_array = [];
      let emit2_array = [];
      let wemit1_array = [];
      let wemit2_array = [];
      let model_array = [];
      let flag = 0;
      if (
        !Focus.targett1_type ||
        !Focus.targett2_type ||
        Focus.targett1 == "" ||
        Focus.targett1 == "" ||
        Focus.targett1_type == "" ||
        Focus.targett2_type == ""
      ) {
        flag = 1;
      }
      if (Input.model === "Single") {
        FMISrows.forEach((item) => {
          if (
            item.emit1 != "" &&
            item.emit2 != "" &&
            item.wemit1 != "" &&
            item.wemit2 != "" &&
            item.model != ""
          ) {
            emit1_array.push(parseFloat(item.emit1));
            emit2_array.push(parseFloat(item.emit2));
            wemit1_array.push(parseFloat(item.wemit1));
            wemit2_array.push(parseFloat(item.wemit2));
            model_array.push(parseFloat(item.model));
          } else {
            flag = 1;
          }
        });
        if (flag == 1) {
          Swal.fire({
            icon: "error",
            text: "please fill payout values...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
        } else {
          try {
            axios
              .put(`/focus/${Iid}`, {
                incentive_name: Input.incentivename,
                main_incentive_name: Input.mainincentivename,
                period_id: Input.incentiveperiod,
                incentive_type: Input.incentivetype,
                based_on: Input.basedon,
                model_type: Input.model,
                product_category_id: Input.productcategory,
                applicable_to_id: Input.applicableto,
                payouttype: Input.payouttype,
                imei_flag: Input.imei,
                t1_target: Focus.targett1,
                t2_target: Focus.targett2,
                t1_target_type: Focus.targett1_type,
                t2_target_type: Focus.targett2_type,
                model: model_array,
                we_t1: emit1_array,
                we_t2: emit2_array,
                wo_t1: wemit1_array,
                wo_t2: wemit2_array,
                oec_joining_date_cutoff: Input.cutoffdate,
                osm_type: Input.osmtype,
                max_reward_flag: Input.rewardAmount,
                max_reward_amt: Input.maxamount,
                oec_joining_date_flag: Input.oecjoinflag,
                oec_outlet: Input.oecoutlet,
                emi_eligible_flag: Input.emieligibleflag,
                exclude_modal_flag: Input.excludemodelflag,
                exclude_modal_id: Input.excludemodelid, 
                exclude_modal_type: Input.excludemodeltype, 
              })
              .then((res) => {
                if (res.data.success === 1) {
                  Swal.fire({
                    icon: "success",
                    text: "Incentive Updated",
                    type: "success",
                    timer: 2000,
                    showConfirmButton: false,
                  });
                  console.log(Input.incentiveperiod)
                  setTimeout(() => {
                    navigate(`/IncentiveTermscondition/?id=${Iid}&schemePeriodId=${Input.incentiveperiod}`);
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
      } else if (Input.model === "Multiple") {
        FMIMrows.forEach((item) => {
          if (
            item.emit1 != "" &&
            item.emit2 != "" &&
            item.wemit1 != "" &&
            item.wemit2 != "" &&
            item.model != ""
          ) {
            emit1_array.push(parseFloat(item.emit1));
            emit2_array.push(parseFloat(item.emit2));
            wemit1_array.push(parseFloat(item.wemit1));
            wemit2_array.push(parseFloat(item.wemit2));
            model_array.push(parseFloat(item.model));
          } else {
            flag = 1;
          }
        });
        if (flag == 1) {
          Swal.fire({
            icon: "error",
            text: "please fill payout values...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
        } else {
          try {
            axios
              .put(`/focus/${Iid}/`, {
                incentive_name: Input.incentivename,
                main_incentive_name: Input.mainincentivename,
                period_id: Input.incentiveperiod,
                incentive_type: Input.incentivetype,
                based_on: Input.basedon,
                model_type: Input.model,
                imei_flag: Input.imei,
                product_category_id: Input.productcategory,
                applicable_to_id: Input.applicableto,
                t1_target: Focus.targett1,
                t2_target: Focus.targett2,
                model: model_array,
                we_t1: emit1_array,
                we_t2: emit2_array,
                wo_t1: wemit1_array,
                wo_t2: wemit2_array,
                oec_joining_date_cutoff: Input.cutoffdate,
                osm_type: Input.osmtype,
                max_reward_flag: Input.rewardAmount,
                max_reward_amt: Input.maxamount,
                oec_joining_date_flag: Input.oecjoinflag,
                oec_outlet: Input.oecoutlet,
                emi_eligible_flag: Input.emieligibleflag,
                exclude_modal_flag: Input.excludemodelflag,
                exclude_modal_id: Input.excludemodelid, 
                exclude_modal_type: Input.excludemodeltype, 
                exclude_modal_id: Input.excludemodelid, 
                exclude_modal_type: Input.excludemodeltype, 
                
              })
              .then((res) => {
                if (res.data.success === 1) {
                  Swal.fire({
                    icon: "success",
                    text: "Incentive Updated",
                    type: "success",
                    timer: 2000,
                    showConfirmButton: false,
                  });
                  setTimeout(() => {
                    // navigate("/scheme");
                    navigate(`/IncentiveTermscondition/?id=${Iid}&schemePeriodId=${Input.incentiveperiod}`);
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
    // else if (Input.incentivetype === "Senior OSM Incentive") {
    //   let SOSfrom = [];
    //   let SOSto = [];
    //   let SOSpayout = [];
    //   let POSfrom = [];
    //   let POSto = [];
    //   let POSpayout = [];
    //   let payout_details = {};
    //   let flag = 0;
    //   if (Input.model === "All") {
    //     SOSMrows.forEach((item) => {
    //       if (item.from != "" && item.payout != "" && item.to != "") {
    //         SOSfrom.push(parseFloat(item.from));
    //         SOSto.push(parseFloat(item.to));
    //         SOSpayout.push(parseFloat(item.payout));
    //       } else {
    //         flag = 1;
    //       }
    //     });

    //     SOSMRrows.forEach((item) => {
    //       if (item.from != "" && item.payout != "" && item.to != "") {
    //         SOSfrom.push(parseFloat(item.from));
    //         SOSto.push(parseFloat(item.to));
    //         SOSpayout.push(parseFloat(item.payout));
    //       } else {
    //         flag = 1;
    //       }
    //     });

    //     POSMrows.forEach((item) => {
    //       if (item.from != "" && item.payout != "" && item.to != "") {
    //         POSfrom.push(parseFloat(item.from));
    //         POSto.push(parseFloat(item.to));
    //         POSpayout.push(parseFloat(item.payout));
    //       } else {
    //         flag = 1;
    //       }
    //     });

    //     POSMRrows.forEach((item) => {
    //       if (item.from != "" && item.payout != "" && item.to != "") {
    //         POSfrom.push(parseFloat(item.from));
    //         POSto.push(parseFloat(item.to));
    //         POSpayout.push(parseFloat(item.payout));
    //       } else {
    //         flag = 1;
    //       }
    //     });

    //     payout_details = {
    //       salary_OEC_rangevalues: SOSMrows,
    //       salary_OEC_maximumvalues: SOSMRrows,
    //       Prod_OEC_rangevalues: POSMrows,
    //       Prod_OEC_maximumvalues: POSMRrows,
    //     };

    //     if (
    //       SOSfrom.length !== 0 &&
    //       SOSto.length !== 0 &&
    //       SOSpayout.length !== 0 &&
    //       POSfrom.length !== 0 &&
    //       POSto.length !== 0 &&
    //       POSpayout.length !== 0 &&
    //       flag == 0
    //     ) {
    //       try {
    //         axios
    //           .put(`/senior_osm/${Iid}`, {
    //             incentive_name: Input.incentivename,
    //             period_id: Input.incentiveperiod,
    //             incentive_type: Input.incentivetype,
    //             based_on: Input.basedon,
    //             model_type: Input.model,
    //             product_category_id: Input.productcategory,
    //             applicable_to_id: Input.applicableto,
    //             payouttype: Input.payouttype,
    //             imei_flag: Input.imei,
    //             salary_ach_from: SOSfrom,
    //             salary_ach_to: SOSto,
    //             salary_ach_payout: SOSpayout,
    //             low_prod_from: POSfrom,
    //             low_prod_to: POSto,
    //             low_prod_payout: POSpayout,
    //             payout_details: payout_details,
    //             oec_joining_date_cutoff: Input.cutoffdate,
    //             osm_type: Input.osmtype,
    //             max_reward_flag: Input.rewardAmount,
    //             max_reward_amt: Input.maxamount,
    //             oec_joining_date_flag: Input.oecjoinflag,
    //             oec_outlet: Input.oecoutlet,
    //           })
    //           .then((res) => {
    //             if (res.data.success === 1) {
    //               Swal.fire({
    //                 icon: "success",
    //                 text: "Incentive Updated",
    //                 type: "success",
    //                 timer: 2000,
    //                 showConfirmButton: false,
    //               });
    //               setTimeout(() => {
    //                 // navigate("/scheme");
    //                 navigate(`/IncentiveTermscondition/?id=${Iid}`);
    //               }, 2000);
    //             } else if (res.data.success === 2) {
    //               Swal.fire({
    //                 icon: "error",
    //                 text: "SchemeName already exists...",
    //                 type: "error",
    //                 timer: 2000,
    //                 showConfirmButton: false,
    //               });
    //             } else if (res.data.success === 10) {
    //               Swal.fire({
    //                 icon: "error",
    //                 text: "please fill payout values...",
    //                 type: "error",
    //                 timer: 2000,
    //                 showConfirmButton: false,
    //               });
    //             } else {
    //               Swal.fire({
    //                 icon: "error",
    //                 text: "Server Problem. Please Try Again...",
    //                 type: "error",
    //                 timer: 2000,
    //                 showConfirmButton: false,
    //               });
    //             }
    //             return;
    //           });
    //       } catch (error) {
    //         throw error;
    //       }
    //     } else {
    //       Swal.fire({
    //         icon: "error",
    //         text: "Please Give Payout values  ...",
    //         type: "error",
    //         timer: 2000,
    //         showConfirmButton: false,
    //       });
    //     }
    //   }
    // }
     else if (Input.incentivetype === "PLS Incentive Scheme") {
      if (Input.model === "All") {
        let SalarybandArray = [];
        let result = {};

        PLSrows.forEach((item) => {
          SalarybandArray.push(parseFloat(item.salaryband));

          for (let key in item) {
            if (item.hasOwnProperty(key)) {
              if (key === "salaryband") {
                continue;
              }

              if (!result[key]) {
                result[key] = [];
              }

              result[key].push(parseFloat(item[key]));
            }
          }
        });

        if (SalarybandArray.length !== 0) {
          try {
            axios
              .put(`/pls/${Iid}`, {
                incentive_name: Input.incentivename,
                main_incentive_name: Input.mainincentivename,
                period_id: Input.incentiveperiod,
                incentive_type: Input.incentivetype,
                based_on: Input.basedon,
                model_type: Input.model,
                product_category_id: Input.productcategory,
                applicable_to_id: Input.applicableto,
                payouttype: Input.payouttype,
                salary_band: SalarybandArray,
                imei_flag: Input.imei,
                sellout_unit_per_slab: result,
                oec_joining_date_cutoff: Input.cutoffdate,
                osm_type: Input.osmtype,
                max_reward_flag: Input.rewardAmount,
                max_reward_amt: Input.maxamount,
                oec_joining_date_flag: Input.oecjoinflag,
                oec_outlet: Input.oecoutlet,
                emi_eligible_flag: Input.emieligibleflag,
                exclude_modal_flag: Input.excludemodelflag,
                exclude_modal_id: Input.excludemodelid, 
                exclude_modal_type: Input.excludemodeltype, 
              })
              .then((res) => {
                if (res.data.success === 1) {
                  Swal.fire({
                    icon: "success",
                    text: "Incentive Updated",
                    type: "success",
                    timer: 2000,
                    showConfirmButton: false,
                  });
                  setTimeout(() => {
                    // navigate("/scheme");
                    navigate(`/IncentiveTermscondition/?id=${Iid}&schemePeriodId=${Input.incentiveperiod}`);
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
        } else {
          Swal.fire({
            icon: "error",
            text: "Please Give Payout values  ...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
        }
      }
    } else if (Input.incentivetype === "Pre-Book Offer") {
      let modelArray = [];
      let slabfromArray = [];
      let slabtoArray = [];
      let targetArray = [];
      let result = {};
      let payout_details = {};
      let flag = 0;
      console.log(PBSrows);
      console.log(cPBMrows);

      if (Input.model === "Single") {
        selectedModels.forEach((item) => {
          modelArray.push(parseFloat(item.model_id));
        });

        PBSrows.forEach((item) => {
          slabfromArray.push(parseFloat(item.slabfrom));
          slabtoArray.push(parseFloat(item.slabto));
          targetArray.push(parseFloat(item.target));

          for (let key in item) {
            if (item.hasOwnProperty(key)) {
              if (key === "slabfrom" || key === "slabto" || key === "target") {
                continue;
              }
              if (!result[key]) {
                result[key] = [];
              }
              result[key].push(parseFloat(item[key]));
            }
          }
        });
      } else if (Input.model === "Multiple") {
        selectedModels.forEach((item) => {
          modelArray.push(parseFloat(item.model_group_id));
        });

        cPBMrows.forEach((item) => {
          slabfromArray.push(parseFloat(item.slabfrom));
          slabtoArray.push(parseFloat(item.slabto));
          targetArray.push(parseFloat(item.target));

          for (let key in item) {
            if (item.hasOwnProperty(key)) {
              if (key === "slabfrom" || key === "slabto" || key === "target") {
                continue;
              }
              if (!result[key]) {
                result[key] = [];
              }
              result[key].push(parseFloat(item[key]));
            }
          }
        });
      }

      if (
        ptargettype == "" ||
        ptargettype == "Select an option" ||
        !ptargettype
      ) {
        flag = 1;
      }

      MRrows.forEach((item) => {
        slabfromArray.push(parseFloat(item.slabfrom));
        slabtoArray.push(parseFloat(item.slabto));
        targetArray.push(parseFloat(item.target));

        let noEmptyValues = true;
        for (let key in item) {
          if (item.hasOwnProperty(key)) {
            if (
              key === "slabfrom" ||
              key === "slabto" ||
              key === "max" ||
              key === "target"
            ) {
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
        payout_details = {
          rangevalues: PBSrows,
          maximumvalues: MRrows,
        };
      } else if (Input.model === "Multiple") {
        payout_details = {
          rangevalues: cPBMrows,
          maximumvalues: MRrows,
        };
      }

      if(selectedCategory === "Only Target")
        {
          slabfromArray=[];
          slabtoArray=[];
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

      if (
        selectedCategory === "Slab & Target" &&
        (slabfromArray.length === 0 || slabtoArray.length === 0)
      ) {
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
        console.log(targetArray);
        console.log(slabfromArray);
        console.log(slabtoArray);
        targetArray = targetArray.filter((value) => !isNaN(value));
        slabfromArray = slabfromArray.filter((value) => !isNaN(value));
        slabtoArray = slabtoArray.filter((value) => !isNaN(value));
        if (slabtoArray.length == 1 && slabtoArray[0] == 100000) {
          slabtoArray = [];
        }

        try {
          axios
            .put(`/incentive_prebook_offer/${Iid}`, {
              incentive_name: Input.incentivename,
              main_incentive_name: Input.mainincentivename,
              period_id: Input.incentiveperiod,
              incentive_type: Input.incentivetype,
              based_on: Input.basedon,
              model_type: Input.model,
              product_category_id: Input.productcategory,
              applicable_to_id: Input.applicableto,
              payouttype: Input.payouttype,
              imei_flag: Input.imei,
              slab_flag: selectedCategory,
              slab_from: slabfromArray,
              slab_to: slabtoArray,
              models: modelArray,
              target_ach_percent: targetArray,
              payout: result,
              payout_details: payout_details,
              target_type: ptargettype,
              oec_joining_date_cutoff: Input.cutoffdate,
              osm_type: Input.osmtype,
              max_reward_flag: Input.rewardAmount,
              max_reward_amt: Input.maxamount,
              oec_joining_date_flag: Input.oecjoinflag,
              oec_outlet: Input.oecoutlet,
              emi_eligible_flag: Input.emieligibleflag,
              exclude_modal_flag: Input.excludemodelflag,
              exclude_modal_id: Input.excludemodelid, 
              exclude_modal_type: Input.excludemodeltype, 
            })
            .then((res) => {
              if (res.data.success === 1) {
                Swal.fire({
                  icon: "success",
                  text: "Incentive Updated",
                  type: "success",
                  timer: 2000,
                  showConfirmButton: false,
                });
                setTimeout(() => {
                  // navigate("/scheme");
                  navigate(`/IncentiveTermscondition/?id=${Iid}&schemePeriodId=${Input.incentiveperiod}`);
                }, 2000);
              } else if (res.data.success === 2) {
                Swal.fire({
                  icon: "error",
                  text: "Incentive Name already exists...",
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
      } else {
        Swal.fire({
          icon: "error",
          text: "Please Give payout values  ...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
      }
    } else if (Input.incentivetype === "General Incentive Scheme") {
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
        let GPMfrom = [];
        let GPMtto = [];
        let GPMpayout = [];
        let FGPMfrom = [];
        let FGPMtto = [];
        let FGPMpayout = [];
         //100% Salary Achievement OEC Count
         let SOSslab = [];
         let SOSpayout = [];
         //Low Productivity OEC Count% (Below 30 Qty)    
         let POSslab = [];
         let POSpayout = [];

        let payout_details = {};
        let flag = 0;
        if (selectedOptions.includes("Sell-In")) {
          GSIrows.forEach((item) => {
            if (item.tfrom != "" && item.tto != "" && item.payout != "") {
              GSItfrom.push(parseFloat(item.tfrom));
              GSItto.push(parseFloat(item.tto));
              GSIpayout.push(parseFloat(item.payout));
            } else {
              flag = 1;
            }
            if (
              GTarget.sellin == "" ||
              GTarget.sellin == "Select an option" ||
              !GTarget.sellin
            ) {
              flag = 1;
            }
          });
          GSIMRrows.forEach((item) => {
            if (item.tfrom != "" && item.tto != "" && item.payout != "") {
              GSItfrom.push(parseFloat(item.tfrom));
              GSItto.push(parseFloat(item.tto));
              GSIpayout.push(parseFloat(item.payout));
            } else {
              flag = 1;
            }
          });
        } else {
          GSItfrom = [];
          GSItto = [];
          GSIpayout = [];
        }
        if (selectedOptions.includes("Sell-Out")) {
          GSOrows.forEach((item) => {
            if (item.tfrom != "" && item.tto != "" && item.payout != "") {
              GSOtfrom.push(parseFloat(item.tfrom));
              GSOtto.push(parseFloat(item.tto));
              GSOpayout.push(parseFloat(item.payout));
            } else {
              flag = 1;
            }
          });
          if (
            GTarget.sellout == "" ||
            GTarget.sellout == "Select an option" ||
            !GTarget.sellout
          ) {
            flag = 1;
          }
          GSOMRrows.forEach((item) => {
            if (item.tfrom != "" && item.tto != "" && item.payout != "") {
              GSOtfrom.push(parseFloat(item.tfrom));
              GSOtto.push(parseFloat(item.tto));
              GSOpayout.push(parseFloat(item.payout));
            } else {
              flag = 1;
            }
          });
        } else {
          GSOtfrom = [];
          GSOtto = [];
          GSOpayout = [];
        }

        if (selectedOptions.includes("Focus Model - Sell-In")) {
          if (
            GTarget.fsellin == "" ||
            GTarget.fsellin == "Select an option" ||
            !GTarget.fsellin
          ) {
            flag = 1;
          }
          GFSIrows.forEach((item) => {
            if (item.tfrom != "" && item.tto != "" && item.payout != "") {
              GFSItfrom.push(parseFloat(item.tfrom));
              GFSIttto.push(parseFloat(item.tto));
              GFSItpayout.push(parseFloat(item.payout));
            } else {
              flag = 1;
            }
          });

          GFSIMRrows.forEach((item) => {
            if (item.tfrom != "" && item.tto != "" && item.payout != "") {
              GFSItfrom.push(parseFloat(item.tfrom));
              GFSIttto.push(parseFloat(item.tto));
              GFSItpayout.push(parseFloat(item.payout));
            } else {
              flag = 1;
            }
          });
        } else {
          GFSItfrom = [];
          GFSIttto = [];
          GFSItpayout = [];
          setFGSImodel("");
        }

        if (selectedOptions.includes("Focus Model - Sell-Out")) {
          if (
            GTarget.fsellout == "" ||
            GTarget.fsellout == "Select an option" ||
            !GTarget.fsellout
          ) {
            flag = 1;
          }
          GFSOrows.forEach((item) => {
            if (item.tfrom != "" && item.tto != "" && item.payout != "") {
              GFSOtfrom.push(parseFloat(item.tfrom));
              GFSOttto.push(parseFloat(item.tto));
              GFSOtpayout.push(parseFloat(item.payout));
            } else {
              flag = 1;
            }
          });
          GFSOMRrows.forEach((item) => {
            if (item.tfrom != "" && item.tto != "" && item.payout != "") {
              GFSOtfrom.push(parseFloat(item.tfrom));
              GFSOttto.push(parseFloat(item.tto));
              GFSOtpayout.push(parseFloat(item.payout));
            } else {
              flag = 1;
            }
          });
        } else {
          GFSOtfrom = [];
          GFSOttto = [];
          GFSOtpayout = [];
          setFGSOmodel("");
        }

        if (selectedOptions.includes("OEC Productivity")) {
          GOECrows.forEach((item) => {
            if (item.pfrom != "" && item.pto != "" && item.payout != "") {
              GOECfrom.push(parseFloat(item.pfrom));
              GOECtto.push(parseFloat(item.pto));
              GOECpayout.push(parseFloat(item.payout));
            } else {
              flag = 1;
            }
          });
          GOECMRrows.forEach((item) => {
            if (item.pfrom != "" && item.pto != "" && item.payout != "") {
              GOECfrom.push(parseFloat(item.pfrom));
              GOECtto.push(parseFloat(item.pto));
              GOECpayout.push(parseFloat(item.payout));
            } else {
              flag = 1;
            }
          });
        } else {
          GOECfrom = [];
          GOECtto = [];
          GOECpayout = [];
        }

        if (selectedOptions.includes("Primary")) {
          GPMrows.forEach((item) => {
            if (item.tfrom != "" && item.tto != "" && item.payout != "") {
              GPMfrom.push(parseFloat(item.tfrom));
              GPMtto.push(parseFloat(item.tto));
              GPMpayout.push(parseFloat(item.payout));
            } else {
              flag = 1;
            }
            if (
              GTarget.primary == "" ||
              GTarget.primary == "Select an option" ||
              !GTarget.primary
            ) {
              flag = 1;
            }
          });
          GPMMRrows.forEach((item) => {
            if (item.tfrom != "" && item.tto != "" && item.payout != "") {
              GPMfrom.push(parseFloat(item.tfrom));
              GPMtto.push(parseFloat(item.tto));
              GPMpayout.push(parseFloat(item.payout));
            } else {
              flag = 1;
            }
          });
        } else {
          GPMfrom = [];
          GPMtto = [];
          GPMpayout = [];
        }

        if (selectedOptions.includes("Focus Model - Primary")) {
          if (
            GTarget.Fprimary == "" ||
            GTarget.Fprimary == "Select an option" ||
            !GTarget.Fprimary
          ) {
            flag = 1;
          }

          FGPMrows.forEach((item) => {
            if (item.tfrom != "" && item.tto != "" && item.payout != "") {
              FGPMfrom.push(parseFloat(item.tfrom));
              FGPMtto.push(parseFloat(item.tto));
              FGPMpayout.push(parseFloat(item.payout));
            } else {
              flag = 1;
            }
          });
          FGPMMRrows.forEach((item) => {
            if (item.tfrom != "" && item.tto != "" && item.payout != "") {
              FGPMfrom.push(parseFloat(item.tfrom));
              FGPMtto.push(parseFloat(item.tto));
              FGPMpayout.push(parseFloat(item.payout));
            } else {
              flag = 1;
            }
          });
        } else {
          FGPMfrom = [];
          FGPMtto = [];
          FGPMpayout = [];
        }

        if (selectedOptions.includes("100% Salary Achievement OEC Count")) {

            SOSMrows.forEach((item) => {
              if (item.slab != "" && item.payout != "" ) {
                SOSslab.push(parseFloat(item.slab));
                SOSpayout.push(parseFloat(item.payout));
              } else {
                flag = 1;
              }
            });
          }else
          {
            SOSslab=[];
            SOSpayout=[];
          }
  
          if (selectedOptions.includes("Low Productivity OEC Count% (Below 30 Qty)")) {
      
              POSMrows.forEach((item) => {
                if (item.slab != "" && item.payout != "") {
                  POSslab.push(parseFloat(item.slab));
                  POSpayout.push(parseFloat(item.payout));
                } else {
                  flag = 1;
                }
              });
  
             
  
          }else
          {
            POSslab=[];
            POSpayout=[];
          }

        const cleanArray = (arr) => arr.filter((item) => item !== null);
        payout_details = {
          Sell_In_RangeValues: cleanArray(GSIrows),
          Sell_In_MaxValues: cleanArray(GSIMRrows),
          Sell_Out_RangeValues: cleanArray(GSOrows),
          Sell_Out_MaxValues: cleanArray(GSOMRrows),
          FSell_In_RangeValues: cleanArray(GFSIrows),
          FSell_In_MaxValues: cleanArray(GFSIMRrows),
          FSell_Out_RangeValues: cleanArray(GFSOrows),
          FSell_Out_MaxValues: cleanArray(GFSOMRrows),
          OEC_RangeValues: cleanArray(GOECrows),
          OEC_MaxValues: cleanArray(GOECMRrows),
          Primary_RangeValues: cleanArray(GPMrows),
          Primary_MaxValues: cleanArray(GPMMRrows),
          FPrimary_RangeValues: cleanArray(FGPMrows),
          FPrimary_MaxValues: cleanArray(FGPMMRrows),
          Salary_OEC_RangeValues: cleanArray(SOSMrows),
          Prod_OEC_RangeValues: cleanArray(POSMrows),
        };
        if (flag == 0) {
          try {
            axios
              .put(`/general/${Iid}`, {
                incentive_name: Input.incentivename,
                main_incentive_name: Input.mainincentivename,
                period_id: Input.incentiveperiod,
                incentive_type: Input.incentivetype,
                based_on: Input.basedon,
                model_type: Input.model,
                product_category_id: Input.productcategory,
                applicable_to_id: Input.applicableto,
                payouttype: Input.payouttype,
                imei_flag: Input.imei,
                checked_val: selectedOptions,
                sellin_target_from: GSItfrom,
                sellin_target_to: GSItto,
                sellin_payout: GSIpayout,
                sellout_target_from: GSOtfrom,
                sellout_target_to: GSOtto,
                sellout_payout: GSOpayout,
                fsellin_model: FGSImodel,
                fsellin_target_from: GFSItfrom,
                fsellin_target_to: GFSIttto,
                fsellin_payout: GFSItpayout,
                fsellout_model: FGSOmodel,
                fsellout_target_from: GFSOtfrom,
                fsellout_target_to: GFSOttto,
                fsellout_payout: GFSOtpayout,
                oec_prod_from: GOECfrom,
                oec_prod_to: GOECtto,
                oec_payout: GOECpayout,
                primary_from: GPMfrom,
                primary_to: GPMtto,
                primary_payout: GPMpayout,
                fprimary_from: FGPMfrom,
                fprimary_to: FGPMtto,
                fprimary_payout: FGPMpayout,
                salary_ach_slab: SOSslab,
                salary_ach_payout: SOSpayout,
                low_prod_slab: POSslab,
                low_prod_payout: POSpayout,
                F_primary_model: FGPMmodel,
                payout_details: payout_details,
                sellin_targettype: GTarget.sellin || "",
                sellout_targettype: GTarget.sellout || "",
                fsellin_targettype: GTarget.fsellin || "",
                fsellout_targettype: GTarget.fsellout || "",
                primary_targettype: GTarget.primary || "",
                fprimary_targettype: GTarget.Fprimary || "",
                oec_joining_date_cutoff: Input.cutoffdate,
                osm_type: Input.osmtype,
                max_reward_flag: Input.rewardAmount,
                max_reward_amt: Input.maxamount,
                oec_joining_date_flag: Input.oecjoinflag,
                oec_outlet: Input.oecoutlet,
                emi_eligible_flag: Input.emieligibleflag,
                exclude_modal_flag: Input.excludemodelflag,
                exclude_modal_id: Input.excludemodelid, 
                exclude_modal_type: Input.excludemodeltype,   
               
              })
              .then((res) => {
                if (res.data.success === 1) {
                  Swal.fire({
                    icon: "success",
                    text: "Incentive Updated",
                    type: "success",
                    timer: 2000,
                    showConfirmButton: false,
                  });
                  setTimeout(() => {
                    // navigate("/scheme");
                    navigate(`/IncentiveTermscondition/?id=${Iid}&schemePeriodId=${Input.incentiveperiod}`);
                  }, 2000);
                } else if (res.data.success === 2) {
                  Swal.fire({
                    icon: "error",
                    text: "Incentive Name already exists...",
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
        } else {
          Swal.fire({
            icon: "error",
            text: "Please Give payout values  ...",
            type: "error",
            timer: 2000,
            showConfirmButton: false,
          });
        }
      } else {
        Swal.fire({
          icon: "error",
          text: "Please Choose General Incentive Scheme...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
      }
    } else if (Input.incentivetype === "Growth Over Base Incentive") {
      const unitPercentageJson = {};
      let modelArray = [];
      let result = {};
      let flag = 0;
      
      unitPercentage.forEach((item) => {
        if (item.unitValue !== "" && item.percentageValue !== "") {
          unitPercentageJson[item.unitValue] = parseFloat(item.percentageValue);
        } else {
          flag = 1; 
        }
      });
      
   
      GOBrows.forEach((item) => {
        if (item.model !== "") {
          modelArray.push(parseFloat(item.model));
          let hasValidEntries = false;
      
          for (let key in item) {
            if (item.hasOwnProperty(key)) {
              if (key === "model" || !unitPercentageJson.hasOwnProperty(key)) continue;
      
              if (item[key] === "") {
               
                flag = 1;
                continue;
              }
      
              const value = parseFloat(item[key]);
              if (!isNaN(value)) {
                if (!result[key]) {
                  result[key] = [];
                }
                result[key].push(value);
                hasValidEntries = true;
              }
            }
          }
      
          if (!hasValidEntries) {
            flag = 1;
          }
        } else {
          flag = 1;
        }
      });
      
     
      for (let key in unitPercentageJson) {
        if (!result.hasOwnProperty(key)) {
          flag = 1;
        }
      }

      if (Object.keys(result).length === 0) {
        flag = 1;
      }

      if(basePeriod == "" || basePeriod == undefined)
        {
          flag = 1;
        }
  
      if (flag == 1) {
        Swal.fire({
          icon: "error",
          text: "please fill payout values...",
          type: "error",
          timer: 2000,
          showConfirmButton: false,
        });
      } else {
        try {
          axios
            .put(`/growth_based/${Iid}`, {
              incentive_name: Input.incentivename,
              main_incentive_name: Input.mainincentivename,
              period_id: Input.incentiveperiod,
              incentive_type: Input.incentivetype,
              based_on: Input.basedon,
              model_type: Input.model,
              product_category_id: Input.productcategory,
              applicable_to_id: Input.applicableto,
              payouttype: Input.payouttype,
              unit_point: unitPercentageJson,
              model: modelArray,
              payout: result,
              imei_flag: Input.imei,
              basePeriod:basePeriod,
              oec_joining_date_cutoff: Input.cutoffdate,
              osm_type: Input.osmtype,
              max_reward_flag: Input.rewardAmount,
              max_reward_amt: Input.maxamount,
              oec_joining_date_flag: Input.oecjoinflag,
              oec_outlet: Input.oecoutlet,
              emi_eligible_flag: Input.emieligibleflag,
              exclude_modal_flag: Input.excludemodelflag,
              exclude_modal_id: Input.excludemodelid, 
              exclude_modal_type: Input.excludemodeltype,   
              emi_eligible_flag: Input.emieligibleflag, 
            })
            .then((res) => {
              if (res.data.success === 1) {
                Swal.fire({
                  icon: "success",
                  text: "Incentive Updated",
                  type: "success",
                  timer: 2000,
                  showConfirmButton: false,
                });
                setTimeout(() => {
                  // navigate("/scheme");
                  navigate(`/IncentiveTermscondition/?id=${Iid}&schemePeriodId=${Input.incentiveperiod}`);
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
                  Incentive Update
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
                        value={Input.incentivename}
                        required
                        autoComplete="off"
                        onChange={(e) => onChangeValue(e)}
                        style={{
                          pointerEvents: "none",
                          backgroundColor: "#e9ecef",
                        }}
                      />
                    </div>
                    </div>
                  <div className="flex gap-4">
                  <div className="w-1/2">
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="Main Incentive Name" />
                      </div>
                      <TextInput
                        name="mainincentivename"
                        type="text"
                        value={Input.mainincentivename}
                        required
                        autoComplete="off"
                        onChange={(e) => onChangeValue(e)}
                        style={{
                          pointerEvents: "none",
                          backgroundColor: "#e9ecef",
                        }}
                      />
                    </div>
                    <div className="w-1/2">
                      <div className="mb-2 block  ">
                        <Label htmlFor="password" value="Incentive Period" />
                      </div>
                      <Select
                        id="type"
                        name="incentiveperiod"
                        value={Input.incentiveperiod}
                        required
                        onChange={(e) => onChangeValue(e)}
                        style={{
                          pointerEvents: "none",
                          backgroundColor: "#e9ecef",
                        }}
                        onBlur={(e) => onblurtargetfilter(e)}
                      >
                        <option value="">Select an option</option>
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
                        <Label htmlFor="password" value="Incentive Type" />
                      </div>
                      <Select
                        id="incentivetype"
                        name="incentivetype"
                        value={Input.incentivetype}
                        required
                        onChange={(e) => onChangeValue(e)}
                        style={{
                          pointerEvents: "none",
                          backgroundColor: "#e9ecef",
                        }}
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
                        <option value="Master OEC Reward">
                          Master OEC Reward
                        </option>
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
                        value={Input.basedon}
                        required
                        onChange={(e) => onChangeValue(e)}
                        style={{
                          pointerEvents: "none",
                          backgroundColor: "#e9ecef",
                        }}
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
                        value={Input.model}
                        required
                        onChange={(e) => onChangeValue(e)}
                        style={{
                          pointerEvents: "none",
                          backgroundColor: "#e9ecef",
                        }}
                        onBlur={(e) => onblurtargetfilter(e)}
                      >
                        <option>Select an option</option>
                        {Input.incentivetype === "General Incentive Scheme" && (
                          <>
                            <option value="Single">Single</option>
                            <option value="Multiple">Multiple</option>
                            <option>All</option>
                          </>
                        )}
                        {Input.incentivetype === "PLS Incentive Scheme" && (
                          <>
                            <option>All</option>
                          </>
                        )}
                        {Input.incentivetype === "Focus Model Incentive" && (
                          <>
                            <option value="Single">Single</option>
                            <option value="Multiple">Multiple</option>
                          </>
                        )}
                        {Input.incentivetype === "MOP Flat Incentive" && (
                          <>
                            <option>All</option>
                          </>
                        )}
                        {Input.incentivetype === "Senior OSM Incentive" && (
                          <>
                            <option>All</option>
                          </>
                        )}
                        {Input.incentivetype ===
                          "Slab based additional Incentive" && (
                          <>
                            <option value="Single">Single</option>
                            <option value="Multiple">Multiple</option>
                            <option>All</option>
                          </>
                        )}
                        {Input.incentivetype === "Master OEC Reward" && (
                          <>
                            <option>All</option>
                          </>
                        )}
                        {Input.incentivetype ===
                          "Growth Over Base Incentive" && (
                          <>
                            <option value="Single">Single</option>
                            <option value="Multiple">Multiple</option>
                          </>
                        )}
                        {Input.incentivetype === "Pre-Book Offer" && (
                          <>
                            <option value="Single">Single</option>
                            <option value="Multiple">Multiple</option>
                          </>
                        )}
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
                        required
                        onChange={(e) => onChangeValue(e)}
                        style={{
                          pointerEvents: "none",
                          backgroundColor: "#e9ecef",
                        }}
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
                      <div className="mb-2 block">
                        <Label
                          htmlFor="countries"
                          value="Single / Multiple OEC outlet"
                        />
                      </div>
                      <Select
                        id="payouttype"
                        name="oecoutlet"
                        required
                        value={Input.oecoutlet}
                        style={{
                          pointerEvents: "none",
                          backgroundColor: "#e9ecef",
                        }}
                        onChange={(e) => onChangeValue(e)}
                      >
                        <option>Select an option</option>
                        <option>Single</option>
                        <option>Multiple</option>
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
                      >
                        <option>Select an option</option>
                        <option>Percentage</option>
                        <option>Amount</option>
                      </Select>
                    </div>
                  </div>
                  <br />

                  <div className="flex gap-4">
                    <div className="w-1/2 p-4 border border-gray-300 rounded-md">
                      <div className="mb-2 block">
                        <Label
                          htmlFor="rewardAmount"
                          value="Maximum Reward Amount"
                        />
                      </div>

                      <div className="flex gap-2">
                        <div
                          className="w-1/3"
                          style={{ pointerEvents: "none" }}
                        >
                          {/* Radio buttons */}
                          <label className="mr-2">
                            <input
                              type="radio"
                              name="rewardAmount"
                              value="yes"
                              checked={Input.rewardAmount === "yes"}
                              onChange={(e) => {
                                onChangeValue(e);
                                setshowmaxAmt(true); // Show input field when 'Yes' is selected
                              }}
                            />
                            Yes
                          </label>

                          <label className="ml-4 mr-4">
                            <input
                              type="radio"
                              name="rewardAmount"
                              value="no"
                              checked={Input.rewardAmount === "no"}
                              onChange={(e) => {
                                onChangeValue(e);
                                setshowmaxAmt(false); // Hide input field when 'No' is selected
                              }}
                            />
                            No
                          </label>
                        </div>
                        <div className="w-2/3">
                          {showmaxAmt && (
                            <TextInput
                              name="maxamount"
                              type="number"
                              className="ml-4"
                              value={Input.maxamount}
                              style={{
                                pointerEvents: "none",
                                backgroundColor: "#e9ecef",
                              }}
                              onChange={(e) => onChangeValue(e)}
                              required
                              placeholder="Maximum reward amount"
                            />
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="w-1/2 p-4 border border-gray-300 rounded-md">
                      <div className="mb-2 block">
                        <Label
                          htmlFor="countries"
                          value="IMEI Active Verification"
                        />
                      </div>
                      <div
                        className="flex items-center gap-2"
                        style={{ pointerEvents: "none" }}
                      >
                        <Radio
                          id="united-state"
                          name="imei"
                          value="applicable"
                          onChange={(e) => onChangeValue(e)}
                          // readOnly
                          defaultChecked={
                            Input.imei === "applicable" ? true : false
                          }
                          // disabled
                        />
                        <Label htmlFor="united-state">Applicable</Label>
                        <Radio
                          id="germany"
                          name="imei"
                          onChange={(e) => onChangeValue(e)}
                          value="notapplicable"
                          // readOnly
                          defaultChecked={
                            Input.imei === "notapplicable" ? true : false
                          }
                          // disabled
                        />
                        <Label htmlFor="germany">Not Applicable</Label>
                      </div>
                    </div>
                  </div>
                  <br />
                    <div className="flex gap-4 "  style={{ pointerEvents: "none" }}>

                      <div className="w-1/2 p-4 border border-gray-300 rounded-md mb-2 flex flex-col justify-between">
                        <div className="mb-2">
                          <Label htmlFor="rewardAmount" value="Exclude Model" />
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
                          {showmodeltype && (
                            <>
                              <div className="w-1/3">
                                <div className="mb-2 block">
                                  <Label htmlFor="modelType" value="Model Type" />
                                </div>
                                <Select
                                  id="modelType"
                                  name="excludemodeltype"
                                  required
                                  value={Input.excludemodeltype}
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
                    <Label htmlFor="emieligible" value = "Finance Reject IMEI to be considered" />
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
                        required
                        onChange={(e) => onChangeValue(e)}
                        onBlur={(e) => onblurtargetfilter(e)}
                        style={{
                          pointerEvents: "none",
                          backgroundColor: "#e9ecef",
                        }}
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
                  {Input.applicableto == 3 && (
                    <>
                      <div className="mb-2 block">
                        <Label htmlFor="countries" value="OSM Type" />
                      </div>
                      <Select
                        id="osmtype"
                        name="osmtype"
                        required
                        value={Input.osmtype}
                        onChange={(e) => onChangeValue(e)}
                        style={{
                          pointerEvents: "none",
                          backgroundColor: "#e9ecef",
                        }}
                      >
                        <option>Select an option</option>
                        <option>All</option>
                        <option>PO</option>
                        <option>NPO</option>
                        <option>Hybrid</option>
                      </Select>
                    </>
                  )}
                  {Input.applicableto == 4 && (
                    <div className="p-3 border border-gray-300 rounded-md">
                      <div className="mb-2 block">
                        <Label
                          htmlFor="rewardAmount"
                          value="OEC Joining Date Cutt-off"
                        />
                      </div>
                      <div className="flex gap-2">
                        <div className="w-1/3">
                          <label className="mr-2">
                            <input
                              type="radio"
                              name="oecjoinflag"
                              value="yes"
                              checked={Input.oecjoinflag === "yes"}
                              onChange={(e) => {
                                onChangeValue(e);
                                setShowCutoffDate(true); // Show input field when 'Yes' is selected
                              }}
                              style={{
                                pointerEvents: "none",
                                backgroundColor: "#e9ecef",
                              }}
                            />
                            Yes
                          </label>
                          <label className="ml-4">
                            <input
                              type="radio"
                              name="oecjoinflag"
                              value="no"
                              checked={Input.oecjoinflag === "no"}
                              onChange={(e) => {
                                onChangeValue(e);
                                setShowCutoffDate(false); // Hide input field when 'No' is selected
                              }}
                            />
                            No
                          </label>
                        </div>

                        <div className="w-2/3">
                          {showCutoffDate && (
                            <TextInput
                              name="cutoffdate"
                              type="date"
                              value={Input.cutoffdate}
                              onChange={(e) => onChangeValue(e)}
                              required
                              style={{
                                pointerEvents: "none",
                                backgroundColor: "#e9ecef",
                              }}
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                    </div>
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
                              "Primary",
                              "Sell-In",
                              "Sell-Out",
                              "Focus Model - Primary",
                              "Focus Model - Sell-In",
                              "Focus Model - Sell-Out",
                              "OEC Productivity",
                               "100% Salary Achievement OEC Count",
                               "Low Productivity OEC Count% (Below 30 Qty)"
                            ].map((label) => (
                              <div
                                className="flex items-center gap-2"
                                key={label}
                              >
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
                        {selectedOptions.includes("Primary") && (
                            <>
                                <h4 className="text-l font-bold text-gray-900 dark:text-white">
                                    Primary
                                </h4>
                                <br />
                                <div className="flex justify-center gap-4">
                                    <div className="w-1/2">
                                        <div className="mb-2 block ">
                                            <Label htmlFor="password" value="Target Type" />
                                        </div>
                                        <Select
                                            id="targettype"
                                            name="targettype"
                                            required
                                            value={GTarget.primary}
                                            onChange={(e) =>
                                                setGTarget({
                                                    ...GTarget,
                                                    primary: e.target.value,
                                                })
                                            }
                                        >
                                            <option value="">Select an option</option>
                                            {filteredTargetData.map((item, index) => (
                                                <option key={index} value={item.target_list}>
                                                    {item.target_list}
                                                </option>
                                            ))}
                                        </Select>
                                    </div>
                                </div>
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
                                            {GPMrows.map((row, index) => (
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
                                                                handleGPMInputChange(
                                                                    index,
                                                                    "tfrom",
                                                                    e.target.value
                                                                )
                                                            }
                                                            onBlur={() =>
                                                                handleGPMInputBlur(index, "tfrom")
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
                                                                handleGPMInputChange(
                                                                    index,
                                                                    "tto",
                                                                    e.target.value
                                                                )
                                                            }
                                                            onBlur={() =>
                                                                handleGPMInputBlur(index, "tto")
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
                                                                handleGPMInputChange(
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
                                                                    GPMrows.length === 1 ? "grey" : "red",
                                                                cursor:
                                                                    GPMrows.length === 1
                                                                        ? "not-allowed"
                                                                        : "pointer",
                                                            }}
                                                            onClick={
                                                                GPMrows.length === 1
                                                                    ? null
                                                                    : () => handleDeleteGPMRow(index)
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
                                        onClick={handleAddGPMRow}
                                    >
                                        {"Add "}
                                    </Button>
                                    <Button
                                        style={{ backgroundColor: "#FF8A27" }}
                                        type="button"
                                        onClick={setGPMmaximumrangepayout}
                                    >
                                        {"Get Maximum Range Payout"}
                                    </Button>
                                </div>
                                <br />
                                {GPMMRFlag && (
                                    <div className="overflow-x-auto max-w-md mx-auto">
                                        <Table hoverable>
                                            <Table.Head>
                                                <Table.HeadCell>Maximum Range</Table.HeadCell>
                                                <Table.HeadCell>Payout</Table.HeadCell>
                                            </Table.Head>
                                            <Table.Body className="divide-y">
                                                {GPMMRrows.map((row, index) => (
                                                    <Table.Row
                                                        key={index}
                                                        className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                                    >
                                                        <Table.Cell>{row.max} Above</Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="payout"
                                                                type="number"
                                                                min="1"
                                                                required
                                                                autoComplete="off"
                                                                value={row.payout}
                                                                onChange={(e) =>
                                                                    handleGPMMRInputChange(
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
                                )}

                                <br />
                            </>
                        )}
                        {selectedOptions.includes("Sell-In") && (
                            <>
                                <h4 className="text-l font-bold text-gray-900 dark:text-white">
                                    Sell-In
                                </h4>
                                <br />
                                <div className="flex justify-center gap-4">
                                    <div className="w-1/2">
                                        <div className="mb-2 block ">
                                            <Label htmlFor="password" value="Target Type" />
                                        </div>
                                        <Select
                                            id="targettype"
                                            name="targettype"
                                            value={GTarget.sellin}
                                            required
                                            onChange={(e) =>
                                                setGTarget({
                                                    ...GTarget,
                                                    sellin: e.target.value,
                                                })
                                            }
                                        >
                                            <option value="">Select an option</option>
                                            {filteredTargetData.map((item, index) => (
                                                <option key={index} value={item.target_list}>
                                                    {item.target_list}
                                                </option>
                                            ))}
                                        </Select>
                                    </div>
                                </div>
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
                                                            style={{
                                                                color:
                                                                    GSIrows.length === 1
                                                                        ? "grey"
                                                                        : "red",
                                                                cursor:
                                                                    GSIrows.length === 1
                                                                        ? "not-allowed"
                                                                        : "pointer",
                                                            }}
                                                            onClick={
                                                                GSIrows.length === 1
                                                                    ? null
                                                                    : () => handleDeleteGSIRow(index)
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
                                {GSIMRFlag && (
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
                                                        <Table.Cell>{row.max} Above</Table.Cell>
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
                                )}

                                <br />
                            </>
                        )}
                        {selectedOptions.includes("Sell-Out") && (
                            <>
                                <h4 className="text-l font-bold text-gray-900 dark:text-white">
                                    Sell-Out
                                </h4>
                                <br />
                                <div className="flex justify-center gap-4">
                                    <div className="w-1/2">
                                        <div className="mb-2 block ">
                                            <Label htmlFor="password" value="Target Type" />
                                        </div>
                                        <Select
                                            id="targettype"
                                            name="targettype"
                                            value={GTarget.sellout}
                                            required
                                            onChange={(e) =>
                                                setGTarget({
                                                    ...GTarget,
                                                    sellout: e.target.value,
                                                })
                                            }
                                        >
                                            <option value="">Select an option</option>
                                            {filteredTargetData.map((item, index) => (
                                                <option key={index} value={item.target_list}>
                                                    {item.target_list}
                                                </option>
                                            ))}
                                        </Select>
                                    </div>
                                </div>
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
                                                            style={{
                                                                color:
                                                                    GSOrows.length === 1
                                                                        ? "grey"
                                                                        : "red",
                                                                cursor:
                                                                    GSOrows.length === 1
                                                                        ? "not-allowed"
                                                                        : "pointer",
                                                            }}
                                                            onClick={
                                                                GSOrows.length === 1
                                                                    ? null
                                                                    : () => handleDeleteGSORow(index)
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
                                {GSOMRFlag && (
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
                                                        <Table.Cell>{row.max} Above</Table.Cell>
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
                                )}
                            </>
                        )}
                        {selectedOptions.includes("Focus Model - Primary") && (
                            <>
                                <h4 className="text-l font-bold text-gray-900 dark:text-white">
                                    Focus Model - Primary
                                </h4>
                                <br />
                                <div className="flex justify-center gap-4">
                                    <div className="w-1/2">
                                        <div className="mb-2 block ">
                                            <Label htmlFor="password" value="Target Type" />
                                        </div>
                                        <Select
                                            id="targettype"
                                            name="targettype"
                                            required
                                            value={GTarget.Fprimary}
                                            onChange={(e) =>
                                                setGTarget({
                                                    ...GTarget,
                                                    Fprimary: e.target.value,
                                                })
                                            }
                                        >
                                            <option value="">Select an option</option>
                                            {filteredTargetData.map((item, index) => (
                                                <option key={index} value={item.target_list}>
                                                    {item.target_list}
                                                </option>
                                            ))}
                                        </Select>
                                    </div>
                                </div>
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
                                            {FGPMrows.map((row, index) => (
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
                                                                handleFGPMInputChange(
                                                                    index,
                                                                    "tfrom",
                                                                    e.target.value
                                                                )
                                                            }
                                                            onBlur={() =>
                                                                handleFGPMInputBlur(index, "tfrom")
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
                                                                handleFGPMInputChange(
                                                                    index,
                                                                    "tto",
                                                                    e.target.value
                                                                )
                                                            }
                                                            onBlur={() =>
                                                                handleFGPMInputBlur(index, "tto")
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
                                                                handleFGPMInputChange(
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
                                                                    FGPMrows.length === 1 ? "grey" : "red",
                                                                cursor:
                                                                    FGPMrows.length === 1
                                                                        ? "not-allowed"
                                                                        : "pointer",
                                                            }}
                                                            onClick={
                                                                FGPMrows.length === 1
                                                                    ? null
                                                                    : () => handleDeleteFGPMRow(index)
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
                                        onClick={handleAddFGPMRow}
                                    >
                                        {"Add "}
                                    </Button>
                                    <Button
                                        style={{ backgroundColor: "#FF8A27" }}
                                        type="button"
                                        onClick={setFGPMmaximumrangepayout}
                                    >
                                        {"Get Maximum Range Payout"}
                                    </Button>
                                </div>
                                <br />
                                {FGPMMRFlag && (
                                    <div className="overflow-x-auto max-w-md mx-auto">
                                        <Table hoverable>
                                            <Table.Head>
                                                <Table.HeadCell>Maximum Range</Table.HeadCell>
                                                <Table.HeadCell>Payout</Table.HeadCell>
                                            </Table.Head>
                                            <Table.Body className="divide-y">
                                                {FGPMMRrows.map((row, index) => (
                                                    <Table.Row
                                                        key={index}
                                                        className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                                    >
                                                        <Table.Cell>{row.max} Above</Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="payout"
                                                                type="number"
                                                                min="1"
                                                                required
                                                                autoComplete="off"
                                                                value={row.payout}
                                                                onChange={(e) =>
                                                                    handleFGPMMRInputChange(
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
                                )}

                                <br />
                            </>
                        )}
                        {selectedOptions.includes("Focus Model - Sell-In") && (
                            <>
                                <h4 className="text-l font-bold text-gray-900 dark:text-white">
                                    Focus Model - Sell-In
                                </h4>
                                <br />
                                <div className="flex justify-center gap-4">
                                    <div className="w-1/2">
                                        <div className="mb-2 block ">
                                            <Label htmlFor="password" value="Target Type" />
                                        </div>
                                        <Select
                                            id="targettype"
                                            name="targettype"
                                            value={GTarget.fsellin}
                                            required
                                            onChange={(e) =>
                                                setGTarget({
                                                    ...GTarget,
                                                    fsellin: e.target.value,
                                                })
                                            }
                                        >
                                            <option value="">Select an option</option>
                                            {filteredTargetData.map((item, index) => (
                                                <option key={index} value={item.target_list}>
                                                    {item.target_list}
                                                </option>
                                            ))}
                                        </Select>
                                    </div>
                                </div>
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
                                                            style={{
                                                                color:
                                                                    GFSIrows.length === 1
                                                                        ? "grey"
                                                                        : "red",
                                                                cursor:
                                                                    GFSIrows.length === 1
                                                                        ? "not-allowed"
                                                                        : "pointer",
                                                            }}
                                                            onClick={
                                                                GFSIrows.length === 1
                                                                    ? null
                                                                    : () => handleDeleteGFSIRow(index)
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
                                {FGSIMRFlag && (
                                    <>
                                        <div className="overflow-x-auto max-w-md mx-auto">
                                            <Table hoverable>
                                                <Table.Head>
                                                    <Table.HeadCell>
                                                        Maximum Range
                                                    </Table.HeadCell>
                                                    <Table.HeadCell>Payout</Table.HeadCell>
                                                </Table.Head>
                                                <Table.Body className="divide-y">
                                                    {GFSIMRrows.map((row, index) => (
                                                        <Table.Row
                                                            key={index}
                                                            className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                                        >
                                                            <Table.Cell>{row.max} Above</Table.Cell>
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
                                )}
                            </>
                        )}
                        {selectedOptions.includes("Focus Model - Sell-Out") && (
                            <>
                                <h4 className="text-l font-bold text-gray-900 dark:text-white">
                                    Focus Model - Sell-Out
                                </h4>
                                <br />
                                <div className="flex justify-center gap-4">
                                    <div className="w-1/2">
                                        <div className="mb-2 block ">
                                            <Label htmlFor="password" value="Target Type" />
                                        </div>
                                        <Select
                                            id="targettype"
                                            name="targettype"
                                            required
                                            value={GTarget.fsellout}
                                            onChange={(e) =>
                                                setGTarget({
                                                    ...GTarget,
                                                    fsellout: e.target.value,
                                                })
                                            }
                                        //  value={FGSOmodel}
                                        >
                                            <option value="">Select an option</option>
                                            {filteredTargetData.map((item, index) => (
                                                <option key={index} value={item.target_list}>
                                                    {item.target_list}
                                                </option>
                                            ))}
                                        </Select>
                                    </div>
                                </div>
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
                                                            style={{
                                                                color:
                                                                    GFSOrows.length === 1
                                                                        ? "grey"
                                                                        : "red",
                                                                cursor:
                                                                    GFSOrows.length === 1
                                                                        ? "not-allowed"
                                                                        : "pointer",
                                                            }}
                                                            onClick={
                                                                GFSOrows.length === 1
                                                                    ? null
                                                                    : () => handleDeleteGFSORow(index)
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
                                {FGSOMRFlag && (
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
                                                        <Table.Cell>{row.max}</Table.Cell>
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
                                    </div>
                                )}

                                <br />
                            </>
                        )}
                        {selectedOptions.includes("OEC Productivity") && (
                            <>
                                <h4 className="text-l font-bold text-gray-900 dark:text-white">
                                    OEC Productivity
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
                                                            style={{
                                                                color:
                                                                    GOECrows.length === 1
                                                                        ? "grey"
                                                                        : "red",
                                                                cursor:
                                                                    GOECrows.length === 1
                                                                        ? "not-allowed"
                                                                        : "pointer",
                                                            }}
                                                            onClick={
                                                                GOECrows.length === 1
                                                                    ? null
                                                                    : () => handleDeleteGOECRow(index)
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
                                {FGOECMRFlag && (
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
                                                        <Table.Cell>{row.max} above</Table.Cell>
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
                                    </div>
                                )}
                                <br />
                            </>
                        )}
                         {selectedOptions.includes("100% Salary Achievement OEC Count") && (
                    <>
                     <h4 className="text-l font-bold text-gray-900 dark:text-white">
                     100% Salary Achievement OEC Count
                   </h4>
                   <br />
                   <div className="overflow-x-auto">
                     <Table hoverable>
                       <Table.Head>
                         <Table.HeadCell>Slab</Table.HeadCell>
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
                                 value={row.slab}
                                 onChange={(e) =>
                                   handleSOSMInputChange(
                                     index,
                                     "slab",
                                     e.target.value
                                   )
                                 }
                                 onBlur={() => handleSOSMBlur(index)}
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
                                 style={{
                                   color:
                                     SOSMrows.length === 1 ? "grey" : "red",
                                   cursor:
                                     SOSMrows.length === 1
                                       ? "not-allowed"
                                       : "pointer",
                                 }}
                                 onClick={
                                   SOSMrows.length === 1
                                     ? null
                                     : () => handleDeleteSOSMRow(index)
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
                       onClick={handleAddSOSMRow}
                     >
                       {"Add "}
                     </Button>
                   </div>
                   <br />
                  
                   </>
                  )}
                  {selectedOptions.includes("Low Productivity OEC Count% (Below 30 Qty)") && (
                    <>
                     <h4 className="text-l font-bold text-gray-900 dark:text-white">
                        Low Productivity OEC Count% (Below 30 Qty)
                      </h4>
                      <br />
                      <div className="overflow-x-auto">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Slab</Table.HeadCell>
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
                                    value={row.slab}
                                    onChange={(e) =>
                                      handlePOSMInputChange(
                                        index,
                                        "slab",
                                        e.target.value
                                      )
                                    }
                                    onBlur={() => handlePOSMBlur(index)}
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
                                    style={{
                                      color:
                                        POSMrows.length === 1 ? "grey" : "red",
                                      cursor:
                                        POSMrows.length === 1
                                          ? "not-allowed"
                                          : "pointer",
                                    }}
                                    onClick={
                                      POSMrows.length === 1
                                        ? null
                                        : () => handleDeletePOSMRow(index)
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
                          onClick={handleAddPOSMRow}
                        >
                          {"Add "}
                        </Button>
                      </div>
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
                                    onBlur={() =>
                                      handleMOPInputBlur(index, "mto")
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
                                    style={{
                                      color:
                                        MOProws.length === 1 ? "grey" : "red",
                                      cursor:
                                        MOProws.length === 1
                                          ? "not-allowed"
                                          : "pointer",
                                    }}
                                    onClick={
                                      MOProws.length === 1
                                        ? null
                                        : () => handleDeleteMOPRow(index)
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

                      <br />
                      {MOPMRFlag && (
                        <>
                          <div className="overflow-x-auto max-w-md mx-auto">
                            <Table hoverable>
                              <Table.Head>
                                <Table.HeadCell>Maximum Range</Table.HeadCell>
                                <Table.HeadCell>Payout</Table.HeadCell>
                              </Table.Head>
                              <Table.Body className="divide-y">
                                {MOPMRrows.map((row, index) => (
                                  <Table.Row
                                    key={index}
                                    className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                  >
                                    <Table.Cell>{row.max} above</Table.Cell>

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
                      )}
                      <br />
                    </>
                  ) : null}
                  {/* {Input.incentivetype === "Senior OSM Incentive" &&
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
                                        value={row.to}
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
                                        style={{
                                          color:
                                            SOSMrows.length === 1
                                              ? "grey"
                                              : "red",
                                          cursor:
                                            SOSMrows.length === 1
                                              ? "not-allowed"
                                              : "pointer",
                                        }}
                                        onClick={
                                          SOSMrows.length === 1
                                            ? null
                                            : () => handleDeleteSOSMRow(index)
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

                          {SOSMFlag && (
                            <>
                              <div className="overflow-x-auto border border-gray-300 rounded-lg mr-4">
                                <Table hoverable>
                                  <Table.Head>
                                    <Table.HeadCell>
                                      Maximum Range
                                    </Table.HeadCell>
                                    <Table.HeadCell>Payout</Table.HeadCell>
                                  </Table.Head>
                                  <Table.Body className="divide-y">
                                    {SOSMRrows.map((row, index) => (
                                      <Table.Row
                                        key={index}
                                        className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                      >
                                        <Table.Cell>{row.max} Above</Table.Cell>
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
                          )}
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
                                        value={row.to}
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
                                        style={{
                                          color:
                                            POSMrows.length === 1
                                              ? "grey"
                                              : "red",
                                          cursor:
                                            POSMrows.length === 1
                                              ? "not-allowed"
                                              : "pointer",
                                        }}
                                        onClick={
                                          POSMrows.length === 1
                                            ? null
                                            : () => handleDeletePOSMRow(index)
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
                          {POSMRFlag && (
                            <>
                              <div className="overflow-x-auto border border-gray-300 rounded-lg mr-4">
                                <Table hoverable>
                                  <Table.Head>
                                    <Table.HeadCell>
                                      Maximum Range
                                    </Table.HeadCell>
                                    <Table.HeadCell>Payout</Table.HeadCell>
                                  </Table.Head>
                                  <Table.Body className="divide-y">
                                    {POSMRrows.map((row, index) => (
                                      <Table.Row
                                        key={index}
                                        className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                      >
                                        <Table.Cell>{row.max} Above</Table.Cell>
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
                          )}
                        </div>
                      </div>
                    </>
                  ) : null} */}
                  {Input.incentivetype === "Slab based additional Incentive" &&
                    (Input.model === "Single" ||
                      Input.model === "Multiple" ||
                      Input.model === "All") && (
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
                                  value={SBAImodel}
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
                                  <Label
                                    htmlFor="password"
                                    value="Model Group"
                                  />
                                </div>
                                <Select
                                  id="model"
                                  name="model"
                                  required
                                  onChange={(e) => setSBAImodel(e.target.value)}
                                  className="w-full"
                                  value={SBAImodel}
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
                                      style={{
                                        color:
                                          SBAIrows.length === 1
                                            ? "grey"
                                            : "red",
                                        cursor:
                                          SBAIrows.length === 1
                                            ? "not-allowed"
                                            : "pointer",
                                      }}
                                      onClick={
                                        SBAIrows.length === 1
                                          ? null
                                          : () => handleDeleteSBAIRow(index)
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
                        {SBAIflag && (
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
                                      <Table.Cell>{row.max} above</Table.Cell>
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
                        )}
                      </>
                    )}

                  {Input.incentivetype === "Master OEC Reward" &&
                    Input.model === "All" && (
                      <>
                        <div className="overflow-x-auto flex justify-center  ">
                          <Table hoverable>
                            <Table.Head>
                              <Table.HeadCell>KPI</Table.HeadCell>
                              <Table.HeadCell>Payout</Table.HeadCell>
                            </Table.Head>
                            <Table.Body className="divide-y">
                              <Table.Row
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                colSpan={2}
                              >
                                <Table.Cell>Target Type</Table.Cell>
                                <Table.Cell>
                                  <Select
                                    id="targettype1"
                                    name="targettype1"
                                    required
                                    value={MOECmodel.target_type1}
                                    onChange={(e) =>
                                      setMOECmodel({
                                        ...MOECmodel,
                                        target_type1: e.target.value,
                                      })
                                    }
                                  >
                                    <option value="">Select an option</option>
                                    {filteredTargetData.map((item, index) => (
                                      <option
                                        key={index}
                                        value={item.target_list}
                                      >
                                        {item.target_list}
                                      </option>
                                    ))}
                                  </Select>
                                </Table.Cell>
                              </Table.Row>
                              <Table.Row className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer">
                                <Table.Cell>{MOECrows[0].kpi}</Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={MOECrows[0].payout}
                                    onChange={(e) =>
                                      handleMOECInputChange(
                                        0,
                                        "payout",
                                        e.target.value
                                      )
                                    }
                                  />
                                </Table.Cell>
                              </Table.Row>
                              <Table.Row
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                colSpan={2}
                              >
                                <Table.Cell>Target Type</Table.Cell>
                                <Table.Cell>
                                  <Select
                                    id="targettype2"
                                    name="targettype2"
                                    required
                                    value={MOECmodel.target_type2}
                                    onChange={(e) =>
                                      setMOECmodel({
                                        ...MOECmodel,
                                        target_type2: e.target.value,
                                      })
                                    }
                                  >
                                    <option value="">Select an option</option>
                                    {filteredTargetData.map((item, index) => (
                                      <option
                                        key={index}
                                        value={item.target_list}
                                      >
                                        {item.target_list}
                                      </option>
                                    ))}
                                  </Select>
                                </Table.Cell>
                              </Table.Row>
                              <Table.Row className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer">
                                <Table.Cell>{MOECrows[1].kpi}</Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={MOECrows[1].payout}
                                    onChange={(e) =>
                                      handleMOECInputChange(
                                        1,
                                        "payout",
                                        e.target.value
                                      )
                                    }
                                  />
                                </Table.Cell>
                              </Table.Row>

                              <Table.Row className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer">
                                <Table.Cell>{MOECrows[2].kpi}</Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={MOECrows[2].payout}
                                    onChange={(e) =>
                                      handleMOECInputChange(
                                        2,
                                        "payout",
                                        e.target.value
                                      )
                                    }
                                  />
                                </Table.Cell>
                              </Table.Row>
                              <Table.Row
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                colSpan={2}
                              >
                                <Table.Cell>Target Type</Table.Cell>
                                <Table.Cell>
                                  <Select
                                    id="targettype3"
                                    name="targettype3"
                                    required
                                    value={MOECmodel.target_type3}
                                    onChange={(e) =>
                                      setMOECmodel({
                                        ...MOECmodel,
                                        target_type3: e.target.value,
                                      })
                                    }
                                  >
                                    <option value="">Select an option</option>
                                    {filteredTargetData.map((item, index) => (
                                      <option
                                        key={index}
                                        value={item.target_list}
                                      >
                                        {item.target_list}
                                      </option>
                                    ))}
                                  </Select>
                                </Table.Cell>
                              </Table.Row>

                              <Table.Row className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer">
                                <Table.Cell>{MOECrows[3].kpi}</Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="number"
                                    min="1"
                                    required
                                    autoComplete="off"
                                    value={MOECrows[3].payout}
                                    onChange={(e) =>
                                      handleMOECInputChange(
                                        3,
                                        "payout",
                                        e.target.value
                                      )
                                    }
                                  />
                                </Table.Cell>
                              </Table.Row>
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
                      <div className="flex justify-center gap-4">
                        <div className="w-1/2">
                          <div className="mb-2 block ">
                            <Label htmlFor="password" value="Target Type" />
                          </div>
                          {/* Prebook offer */}
                          <Select
                            id="targettype"
                            name="targettype"
                            value={ptargettype}
                            required
                            onChange={(e) => setptargettype(e.target.value)}
                          >
                            <option value="">Select an option</option>
                            {filteredTargetData.map((item, index) => (
                              <option key={index} value={item.target_list}>
                                {item.target_list}
                              </option>
                            ))}
                          </Select>
                        </div>
                      </div>
                      <br />
                      {Input.incentivetype === "Pre-Book Offer" &&
                      Input.model === "Single" ? (
                        <>
                          <div className="overflow-x-auto">
                            <div className="row">
                              <div className="col-6">
                                <div className="mb-2 block">
                                  <Label
                                    htmlFor="pname"
                                    value="Select Models"
                                  />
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
                                  <Table.HeadCell>Target Ach </Table.HeadCell>
                                  <Table.HeadCell>Delete</Table.HeadCell>
                                </Table.Head>
                                <Table.Body className="divide-y">
                                  {PBSrows.map((row, index) => (
                                    <Table.Row
                                      key={index}
                                      className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                    >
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
                                  <Table.HeadCell>Target Ach </Table.HeadCell>
                                  <Table.HeadCell>Delete</Table.HeadCell>
                                </Table.Head>
                                <Table.Body className="divide-y">
                                  {cPBMrows.map((row, index) => (
                                    <Table.Row
                                      key={index}
                                      className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                    >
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
                                  <Table.HeadCell>
                                    Target Ach 100%
                                  </Table.HeadCell>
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
                                  {"Get Maximum Range Payout"}
                                </Button>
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
                                  <Table.HeadCell>
                                    Target Ach 100%
                                  </Table.HeadCell>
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
                                          onBlur={() =>
                                            handleInputPBMBlur(index, "slabto")
                                          }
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
                                  {"Get Maximum Range Payout"}
                                </Button>
                              </div>
                            </>
                          )}
                      </div>
                    </>
                  ) : null}

                  {Input.incentivetype === "Pre-Book Offer" &&
                  (Input.model == "Single" || Input.model == "Multiple") &&
                  showsPRMR &&
                  selectedCategory === "Slab & Target" ? (
                    <>
                      <div className="overflow-x-auto">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Maximum Range</Table.HeadCell>
                            {Input.model == "Single" &&
                              selectedModels.map((model, index) => (
                                <Table.HeadCell key={index}>
                                  {model.model_name}
                                </Table.HeadCell>
                              ))}
                            {Input.model == "Multiple" &&
                              selectedModels.map((model, index) => (
                                <Table.HeadCell key={index}>
                                  {model.model_group_name}
                                </Table.HeadCell>
                              ))}
                            <Table.HeadCell>Target Ach 100%</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {MRrows.map((row, index) => (
                              <Table.Row
                                key={index}
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                              >
                                <Table.Cell>{row.max} above</Table.Cell>
                                {Input.model == "Single" &&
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
                            value={Focus.targett1_type}
                          >
                            <option value="">Select an option</option>
                            {filteredTargetData
                              .filter((item) =>
                                item.target_list.toLowerCase().includes("t1")
                              )
                              .map((item, index) => (
                                <option key={index} value={item.target_list}>
                                  {item.target_list}
                                </option>
                              ))}
                            {/* <option value="opc_parent_overall_volume">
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
                                                            </option>*/}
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
                            value={Focus.targett2_type}
                          >
                            <option value="">Select an option</option>
                            {filteredTargetData
                              .filter((item) =>
                                item.target_list.toLowerCase().includes("t2")
                              )
                              .map((item, index) => (
                                <option key={index} value={item.target_list}>
                                  {item.target_list}
                                </option>
                              ))}
                            {/* <option value="opc_parent_overall_volume">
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
                                                            </option>*/}
                          </Select>
                        </div>
                      </div>
                      <br />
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
                            value={Focus.targett1}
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
                            value={Focus.targett2}
                          />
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
                                    style={{
                                      color:
                                        FMISrows.length === 1 ? "grey" : "red",
                                      cursor:
                                        FMISrows.length === 1
                                          ? "not-allowed"
                                          : "pointer",
                                    }}
                                    onClick={
                                      FMISrows.length === 1
                                        ? null
                                        : () => handleDeleteFMISRow(index)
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
                                    style={{
                                      color:
                                        FMIMrows.length === 1 ? "grey" : "red",
                                      cursor:
                                        FMIMrows.length === 1
                                          ? "not-allowed"
                                          : "pointer",
                                    }}
                                    onClick={
                                      FMIMrows.length === 1
                                        ? null
                                        : () => handleDeleteFMIMRow(index)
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
                                Add Unit Input
                              </Button>
                              <Button
                                style={{ backgroundColor: "#FF8A27" }}
                                type="button"
                                onClick={() => plsvalidation()}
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
                                          {SB.salary_band_name} (
                                          {SB.salary_from}-{SB.salary_to})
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
                                    style={{
                                      color:
                                        PLSrows.length === 1 ? "grey" : "red",
                                      cursor:
                                        PLSrows.length === 1
                                          ? "not-allowed"
                                          : "pointer",
                                    }}
                                    onClick={
                                      PLSrows.length === 1
                                        ? null
                                        : () => handleDeletePLSRow(index)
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
                    <div className="mb-2 block  ">
                      <Label htmlFor="password" value="Base Period" />
                    </div>
                    <Select
                      id="type"
                      name="incentiveperiod"
                      required
                      value={basePeriod}
                      onChange={(e)=>setbasePeriod(e.target.value)}
                   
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
                                <div key={unit.id} className="flex items-center space-x-2 mb-2">
                                    <TextInput
                                        type="number"
                                        value={unit.unitValue}
                                        onChange={(event) =>
                                            handleUnitPercentageChange(index, event, "unitValue")
                                        }
                                        onBlur={() => handleUnitPercentageBlur(index, "unitValue")}
                                        placeholder={`Unit ${index + 1}`}
                                        required={true}
                                        className="flex-1"
                                        min="0"
                                    />
                                    <TextInput
                                        type="number"
                                        value={unit.percentageValue}
                                        onChange={(event) =>
                                            handleUnitPercentageChange(index, event, "percentageValue")
                                        }
                                        onBlur={() => handleUnitPercentageBlur(index, "percentageValue")}
                                        placeholder={`Percentage ${index + 1}`}
                                        required={true}
                                        className="flex-1"
                                        min="0"
                                    />
                                    <IoMdClose
                                        size={24}
                                        style={{
                                            color: unitPercentage.length === 1 ? "grey" : "red",
                                            cursor: unitPercentage.length === 1 ? "not-allowed" : "pointer",
                                        }}
                                        onClick={
                                            unitPercentage.length === 1
                                                ? null
                                                : () => removeUnitPercentageField(index)
                                        }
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
                                        style={{
                                          color:
                                            GOBrows.length === 1
                                              ? "grey"
                                              : "red",
                                          cursor:
                                            GOBrows.length === 1
                                              ? "not-allowed"
                                              : "pointer",
                                        }}
                                        onClick={
                                          GOBrows.length === 1
                                            ? null
                                            : () => handleDeleteGOBRow(index)
                                        }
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
                                        style={{
                                          color:
                                            GOBrows.length === 1
                                              ? "grey"
                                              : "red",
                                          cursor:
                                            GOBrows.length === 1
                                              ? "not-allowed"
                                              : "pointer",
                                        }}
                                        onClick={
                                          GOBrows.length === 1
                                            ? null
                                            : () => handleDeleteGOBRow(index)
                                        }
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
                      onClick={updateincentive}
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

export default Incentiveupdate;
