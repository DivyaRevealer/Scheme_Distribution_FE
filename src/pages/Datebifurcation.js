import { Button, Label, TextInput, Select, Table } from "flowbite-react";
import React, { useState, useEffect } from "react";
import "../style/schemecreation.css";
import Multiselect from "multiselect-react-dropdown";
import axios from "axios";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.css";

import { IoMdClose } from "react-icons/io";
import { useNavigate, useSearchParams } from "react-router-dom";
function Datebifurcation() {
  const [Input, setInput] = useState({});
  const [Model, setModel] = useState({});
  const [Datebifurcation, setDatebifurcation] = useState({});
  const [DBModel, setDBModel] = useState({});
  const [DBModelArray, setDBModelArray] = useState({});
  const [applicableto, setapplicableto] = useState({});
  const [productcategory, setproductcategory] = useState({});
  const [schemetype, setschemetype] = useState({});
  const [ModelGroup, setModelGroup] = useState({});
  const [Priceband, setPriceband] = useState({});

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
  const [selectedModels, setSelectedModels] = useState([]);

  const [searchParams] = useSearchParams();
  const Sid = searchParams.get("id");
  const Stype = searchParams.get("type");

  // Handle change event
 
  const navigate = useNavigate();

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
    if (Object.values(Model).length === 0) {
      fetchmodel();
    }

    if (Object.values(ModelGroup).length === 0) {
      fetchmodelGroup();
    }
    if (Object.values(Priceband).length === 0) {
      fetchPriceband();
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

    // if (Object.values(DBModel).length === 0) {
      fetchdbmodel();
      fetchDatebifurcation();
    // }

     
    fetchScheme();
    if (Object.values(SchemePeriod).length === 0) {
      fetchSchemePeriod();
    }

    setTimeout(() => setFinalload(false), 3000);
  }, [Model, ModelGroup, ModelLoad]);

  const fetchScheme = async () => {
    try {
      if (Stype === "Sell-In on Invoice") {
        const response = await axios.get(`/sellinoninvoice/${Sid}`);
        const SchemeData = response.data;
        const scheme = SchemeData.scheme_master;
        setInput({
          schemename: scheme.scheme_name,
          schemeperoid: scheme.period_id,
          schemetype: scheme.scheme_type_id,
          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payoutsettlement: scheme.payout_settlement,
        });

        const sellinoninvoice = SchemeData.sell_in_on_invoice;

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

        if (sellinoninvoice.eligibilty_flag === "Yes") {
          const sellInPcsData = sellinoninvoice.payout_from.map(
            (from, index) => ({
              from: from.toString(),
              to: sellinoninvoice.payout_to[index]?.toString() || "0",
              payout:
                sellinoninvoice.payout_percentage[index]?.toString() || "0",
            })
          );
          setSIYes(sellInPcsData);
        }
      } else if (Stype === "Sell-out Bonanza") {
        const response = await axios.get(`/sell_out_bonanza/${Sid}`);
        const SchemeData = response.data;
        const scheme = SchemeData.scheme_master;
        setInput({
          schemename: scheme.scheme_name,
          schemeperoid: scheme.period_id,
          schemetype: scheme.scheme_type_id,

          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payoutsettlement: scheme.payout_settlement,
        });

        const selloutbonanza = SchemeData.sell_out_bonanza;
        if (scheme.model_type === "Single") {
          const selloutbonanzaPcsData = selloutbonanza.model.map(
            (model, index) => ({
              model: model.toString(),
              rfrom: selloutbonanza.from_range[index]?.toString() || "0",
              rto: selloutbonanza.to_range[index]?.toString() || "0",
              payout: selloutbonanza.payout[index]?.toString() || "0",
            })
          );

          setSOBSrows(selloutbonanzaPcsData);
        } else if (scheme.model_type === "Multiple") {
          const selloutbonanzaPcsData = selloutbonanza.model.map(
            (model, index) => ({
              model: model.toString(),
              rfrom: selloutbonanza.from_range[index]?.toString() || "0",
              rto: selloutbonanza.to_range[index]?.toString() || "0",
              payout: selloutbonanza.payout[index]?.toString() || "0",
            })
          );
          setSOBMrows(selloutbonanzaPcsData);
        }
      } else if (Stype === "Sell-in Bonanza") {
        const response = await axios.get(`/sell_in_bonanza/${Sid}`);
        const SchemeData = response.data;
        const scheme = SchemeData.scheme_master;
        setInput({
          schemename: scheme.scheme_name,
          schemeperoid: scheme.period_id,
          schemetype: scheme.scheme_type_id,
          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payoutsettlement: scheme.payout_settlement,
        });
        setshowsSBSpayout(true);
        const sellinbonanza = SchemeData.sell_in_bonanza;
        if (scheme.model_type === "Single") {
          const sellInPcsData = sellinbonanza.model.map((model, index) => ({
            model: model.toString(),
            points: sellinbonanza.model_point[index]?.toString() || "0",
          }));
          setSBSRows(sellInPcsData);
          console.log(sellInPcsData);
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
      } else if (Stype === "NPO Addl Sell-Out") {
        const response = await axios.get(`/npoadditionalsellout/${Sid}`);
        const SchemeData = response.data;
        const scheme = SchemeData.scheme_master;
        setInput({
          schemename: scheme.scheme_name,
          schemeperoid: scheme.period_id,
          schemetype: scheme.scheme_type_id,

          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payoutsettlement: scheme.payout_settlement,
        });

        const npoaddlsellout = SchemeData.sell_out_bonanza;

        // setSelectednpoaddlsellout(npoaddlsellout.eligibilty_flag);
        // console.log(Input.modelcategory);
        if (scheme.model_type === "All") {
          const npoaddlselloutPcsData = npoaddlsellout.price_band.map(
            (model, index) => ({
              priceband: npoaddlsellout.price_band[index]?.toString() || "0",
              rfrom: npoaddlsellout.from_range[index]?.toString() || "0",
              rto: npoaddlsellout.to_range[index]?.toString() || "0",
              payout: npoaddlsellout.payout[index]?.toString() || "0",
            })
          );
          console.log("NPO test");
          setNPOrows(npoaddlselloutPcsData);
        }
      } else if (Stype === "Retailer Booster") {
        const response = await axios.get(`/retailer_booster/${Sid}`);
        const SchemeData = response.data;
        const scheme = SchemeData.scheme_master;
        setInput({
          schemename: scheme.scheme_name,
          schemeperoid: scheme.period_id,
          schemetype: scheme.scheme_type_id,
          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payoutsettlement: scheme.payout_settlement,
        });

        const retailerbooster = SchemeData.retailer_booster;

        if (scheme.model_type === "All") {
          const retailerboosterPcsData = retailerbooster.sell_in_slab.map(
            (model, index) => ({
              sellin: retailerbooster.sell_in_slab[index]?.toString() || "0",
              sellinpayout:
                retailerbooster.sell_in_slab_payout[index]?.toString() || "0",
              sellout: retailerbooster.sell_out_slab[index]?.toString() || "0",
              selloutpayout:
                retailerbooster.sell_out_slab_payout[index]?.toString() || "0",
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
          schemeperoid: scheme.period_id,
          schemetype: scheme.scheme_type_id,

          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payoutsettlement: scheme.payout_settlement,
          payouttype: scheme.payout_type,
        });

        const iot_sell_in_slab = SchemeData.iot_sell_in_slab_scheme;

        console.log(iot_sell_in_slab.payout_type);
        setISImodel(SchemeData.iot_sell_in_slab_scheme.payout_type);

        if (scheme.model_type === "All") {
          const iot_sell_in_slabPcsData = iot_sell_in_slab.slab.map(
            (model, index) => ({
              slab: iot_sell_in_slab.slab[index]?.toString() || "0",
              payout: iot_sell_in_slab.payout[index]?.toString() || "0",
            })
          );

          setISIRow(iot_sell_in_slabPcsData);
        }
      } else if (Stype === "Addl Payout for OEC Outlets") {
        const response = await axios.get(`/addlpayoutforoecoutlets/${Sid}`);
        const SchemeData = response.data;
        const scheme = SchemeData.scheme_master;
        setInput({
          schemename: scheme.scheme_name,
          schemeperoid: scheme.period_id,
          schemetype: scheme.scheme_type_id,

          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payoutsettlement: scheme.payout_settlement,
          payout_type: scheme.payout_type,
        });

        const addlpayout = SchemeData.addl_payout_for_oec_outlets;
        setADPmodel(SchemeData.addl_payout_for_oec_outlets.payout_type);

        // setSelectedaddlpayout(addlpayout.eligibilty_flag);
        // console.log(Input.modelcategory);
        if (scheme.model_type === "Single") {
          const addlpayoutPcsData = addlpayout.model.map((model, index) => ({
            model: addlpayout.model[index]?.toString() || "0",
            value: addlpayout.value[index]?.toString() || "0",
            payout: addlpayout.payout[index]?.toString() || "0",
          }));

          setADPSRow(addlpayoutPcsData);
        }
        if (scheme.model_type === "Multiple") {
          const addlpayoutPcsData = addlpayout.model.map((model, index) => ({
            model: addlpayout.model[index]?.toString() || "0",
            value: addlpayout.value[index]?.toString() || "0",
            payout: addlpayout.payout[index]?.toString() || "0",
          }));

          setADPMRow(addlpayoutPcsData);
        }
        if (scheme.model_type === "All") {
          const addlpayoutPcsData = addlpayout.value.map((model, index) => ({
            value: addlpayout.value[index]?.toString() || "0",
            payout: addlpayout.payout[index]?.toString() || "0",
          }));

          setADPARow(addlpayoutPcsData);
        }
      } else if (Stype === "Special Sell-Out") {
        const response = await axios.get(`/specialsellout/${Sid}`);
        const SchemeData = response.data;
        const scheme = SchemeData.scheme_master;
        setInput({
          schemename: scheme.scheme_name,
          schemeperoid: scheme.period_id,
          schemetype: scheme.scheme_type_id,

          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payoutsettlement: scheme.payout_settlement,
        });

        const specialsellout = SchemeData.addl_payout_for_oec_outlets;
        setSSOmodel(SchemeData.addl_payout_for_oec_outlets.payout_type);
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
          schemeperoid: scheme.period_id,
          schemetype: scheme.scheme_type_id,

          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payoutsettlement: scheme.payout_settlement,
        });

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
          schemeperoid: scheme.period_id,
          schemetype: scheme.scheme_type_id,
          basedon: scheme.based_on,
          model: scheme.model_type,
          productcategory: scheme.product_category_id,
          applicableto: scheme.applicable_to_id,
          payoutsettlement: scheme.payout_settlement,
        });

        const prebook_offer = SchemeData.prebook_offer;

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
          setShowsPBSmodelPayout(true);

          const prebook_offerData = prebook_offer.slab_from.map(
            (model, index) => ({
              slabfrom: prebook_offer.slab_from[index]?.toString() || "0",
              slabto: prebook_offer.slab_out[index]?.toString() || "0",
            })
          );

          const input = prebook_offer.payout;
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

          // Combine the two arrays
          const combinedData = prebook_offerData.map((item, index) => ({
            ...item,
            ...result[index],
          }));

          // Store the combined data in PBSrows
          setPBSrows(combinedData);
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

          const prebook_offerData = prebook_offer.slab_from.map(
            (model, index) => ({
              slabfrom: prebook_offer.slab_from[index]?.toString() || "0",
              slabto: prebook_offer.slab_out[index]?.toString() || "0",
            })
          );

          const input = prebook_offer.payout;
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

          // Combine the two arrays
          const combinedData = prebook_offerData.map((item, index) => ({
            ...item,
            ...result[index],
          }));
          setcPBMrows(combinedData);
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

  const fetchDatebifurcation = async () => {
    try {
      const response = await axios.get(`/databifurcation/?scheme_master_id=${Sid}`);
      const DatebifurcationData = response.data;
      setDatebifurcation(DatebifurcationData);
      
    } catch (error) {
      console.error("Error fetching Datebifurcation data:", error);
    }
  };

  const fetchdbmodel = async () => {
    try {
      const response = await axios.get(`/databifurcation/lastrecord/${Sid}`);

      setDBModel(response.data);

      let modelArray = [];
      response.data.forEach((item) => {
        modelArray.push(parseInt(item.Model, 10));
      });
      setDBModelArray(modelArray);
    //  console.log(modelArray)

  } catch (error) {
      console.error('Error fetching model data:', error);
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
      const response = await axios.get("/applicable_to/");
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

  const fetchPriceband = async () => {
    try {
      const response = await axios.get("/priceband/");
      const PricebandData = response.data;
      setPriceband(PricebandData);
      // console.log(PricebandData);
    } catch (error) {
      console.error("Error fetching Model data:", error);
    }
  };

  const adddatebifurrcation= () => {

    let modelArray = [];
    let dateArray = [];
    let currentArray = [];
    let RevisedArray = [];
 
    SBSDFrows.forEach((item) => {
            if (item.model != "" && item.date != "" && item.currentpoint != '' && item.Revisedpoint!='' ) {
                modelArray.push(parseInt(item.model, 10));
                dateArray.push(item.date);
                currentArray.push(parseInt(item.currentpoint, 10));
                RevisedArray.push(parseInt(item.Revisedpoint, 10));
            }
        });
    

    try {
      axios
          .post(`/databifurcation/`, {
            "scheme_type" : Stype,
            "scheme_master_id" :Sid,
            "model" :modelArray,
            "modelpoint" :currentArray,
            "point":RevisedArray,
            "date" :dateArray 
          })
          .then((res) => {
              if (res.data.success === 1) {
                  Swal.fire({
                      icon: "success",
                      text: "Date bifurcation Created",
                      type: "success",
                      timer: 2000,
                      showConfirmButton: false,
                  });
                  setTimeout(() => {
                      navigate("/scheme");
                  }, 2000);
              } 
              else {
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


  // for Sell-In on Invoice  single model

  const [SSrows, setSSRows] = useState([{ model: "", payout: "" }]); // for Sell-In on Invoice  single model

  const handleSSInputChange = (index, field, value) => {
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
    const newRows = SIYes.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setSIYes(newRows);
  };
  const handleDeleteSIYesRow = (index) => {
    const newRows = SIYes.filter((row, i) => i !== index);
    setSIYes(newRows);
  };
  const handleAddSIYesRow = () => {
    setSIYes([...SIYes, { from: "", to: "", payout: "" }]);
  };

  const [SBSrows, setSBSRows] = useState([{ model: "", points: "" }]);
  const [SBSDFrows, setSBSDFRows] = useState([
    { model: "", date: "", currentpoint: "", Revisedpoint: "" },
  ]);

  const getPointsForModel = (modelId) => {
    const modelData = DBModel && DBModel.find((item) => item.Model === parseInt(modelId));
    return modelData ? modelData.Point : '';
  };

  const handleInputSBSDFChange = (index, field, value) => {
    const newRows = SBSDFrows.map((row, i) => {
      if (i === index) {
        if (field === "model") {
          // Update currentpoint based on selected model
          return {
            ...row,
            [field]: value,
            currentpoint: getPointsForModel(value),
          };
        } else {
          return { ...row, [field]: value };
        }
      }
      return row;
    });
    setSBSDFRows(newRows);
  };

  const handleDeleteSBSRow = (index) => {
    const newRows = SBSDFrows.filter((row, i) => i !== index);
    setSBSDFRows(newRows);
  };
  const handleSBSDFAddRow = () => {
    setSBSDFRows([
      ...SBSDFrows,
      { model: "", date: "", currentpoint: "", Revisedpoint: "" },
    ]);
  };

  const [showsSBSpayout, setshowsSBSpayout] = useState(false); // for cumalitive enable

  //Sell-in Bonanza cumalitive single
  const [csbsrows, setcsbsrows] = useState([{ cpoints: "", payout: "" }]);
  const handleCPSInputChange = (index, field, value) => {
    const newRows = csbsrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setcsbsrows(newRows);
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
    const newRows = SOBSrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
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
    const newRows = SOBMrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setSOBMrows(newRows);
  };
  const handleDeleteSOBMRow = (index) => {
    const newRows = SOBMrows.filter((row, i) => i !== index);
    setSOBMrows(newRows);
  };
  const handleAddSOBMRow = () => {
    setSOBMrows([...SOBMrows, { model: "", rfrom: "", rto: "", payout: "" }]);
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
  const handleDeleteOPCPBRow = (index) => {
    const newRows = OPCPBrows.filter((row, i) => i !== index);
    setOPCPBrows(newRows);
  };
  const handleAddOPCPBRow = () => {
    setOPCPBrows([...OPCPBrows, { slab: "", ltcf: "", gtcf: "" }]);
  };

  // NPO Addl Sell-Out
  const [NPOrows, setNPOrows] = useState([
    { priceband: "", rfrom: "", rto: "", payout: "" },
  ]);
  const handleNPOInputChange = (index, field, value) => {
    const newRows = NPOrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setNPOrows(newRows);
  };
  const handleDeleteNPORow = (index) => {
    const newRows = NPOrows.filter((row, i) => i !== index);
    setNPOrows(newRows);
  };
  const handleAddNPORow = () => {
    setNPOrows([...NPOrows, { priceband: "", rfrom: "", rto: "", payout: "" }]);
  };

  // Retailer Booster

  const [RBrows, setRBrows] = useState([
    { sellin: "", sellinpayout: "", sellout: "", selloutpayout: "" },
  ]);
  const handleRBInputChange = (index, field, value) => {
    const newRows = RBrows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setRBrows(newRows);
  };
  const handleDeleteRBRow = (index) => {
    const newRows = RBrows.filter((row, i) => i !== index);
    setRBrows(newRows);
  };
  const handleAddRBRow = () => {
    setRBrows([
      ...RBrows,
      { sellin: "", sellinpayout: "", sellout: "", selloutpayout: "" },
    ]);
  };

  //IOT Sell-In Slab Scheme
  const [ISImodel, setISImodel] = useState("");
  const [ISIRow, setISIRow] = useState([{ slab: "", payout: "" }]);
  const [incentive, setIncentive] = useState("Incentive / Unit");
  const [amount, setAmount] = useState("%Payout / Unit");

  const handleISIInputChange = (index, field, value) => {
    const newRows = ISIRow.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setISIRow(newRows);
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
    console.log("addclicked");
    setSSOSRow([...SSOSRow, { model: "", payout: "" }]);
  };

  // for Special Sell-Out  multiple

  const [SSOMrows, setSSOMrows] = useState([{ model: "", payout: "" }]);
  const handleSSOMInputChange = (index, field, value) => {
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

  // for Addtional Payout for OEC Outlets  single model
  const [percentage, setpercentage] = useState("% Percentage");
  const [fixedamount, setFixedAmount] = useState("Fixed Amount");
  const [ADPmodel, setADPmodel] = useState("");
  const [ADPSRow, setADPSRow] = useState([
    { model: "", value: "", payout: "" },
  ]); // for Addtional Payout for OEC Outlets  single model
  const handlADPSInputChange = (index, field, value) => {
    const newRows = ADPSRow.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setADPSRow(newRows);
  };
  const handleDeleteADPSRow = (index) => {
    const newRows = ADPSRow.filter((row, i) => i !== index);
    setADPSRow(newRows);
  };
  const handleAddADPSRow = () => {
    console.log("addclicked");
    setADPSRow([...ADPSRow, { model: "", value: "", payout: "" }]);
  };

  // for Addtional Payout for OEC Outlets  multiple

  const [ADPMRow, setADPMRow] = useState([
    { model: "", value: "", payout: "" },
  ]);
  const handlADPMInputChange = (index, field, value) => {
    const newRows = ADPMRow.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setADPMRow(newRows);
  };
  const handleDeleteADPMRow = (index) => {
    const newRows = ADPMRow.filter((row, i) => i !== index);
    setADPMRow(newRows);
  };
  const handleAddADPMRow = () => {
    setADPMRow([...ADPMRow, { model: "", value: "", payout: "" }]);
  };
  // for Addtional Payout for OEC Outlets  All

  const [ADPARow, setADPARow] = useState([{ value: "", payout: "" }]);
  const handlADPAInputChange = (index, field, value) => {
    const newRows = ADPARow.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setADPARow(newRows);
  };
  const handleDeleteADPARow = (index) => {
    const newRows = ADPARow.filter((row, i) => i !== index);
    setADPARow(newRows);
  };
  const handleAddADPARow = () => {
    setADPARow([...ADPARow, { value: "", payout: "" }]);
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
  };

  const handleDeletePBSRow = (index) => {
    const newRows = PBSrows.filter((row, i) => i !== index);
    setPBSrows(newRows);
  };
  const handlePBSAddRow = () => {
    setPBSrows([...PBSrows, { slabfrom: "", slabto: "" }]);
  };
  const [showsPBSpayout, setshowsPREModel] = useState(true); // for cumalitive enable
  const [showsPBSmodelPayout, setShowsPBSmodelPayout] = useState(false); //for cumalative payout model enable

  const onSelect = (selectedList, selectedItem) => {
    setSelectedValue(selectedList);
    setSelectedModels(selectedList);
    console.log(selectedValue);
  };

  const onRemove = (selectedList, removedItem) => {
    setSelectedValue(selectedList);
    setSelectedModels(selectedList);
  };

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

  const [showsPBMmodelPayout, setshowsPBMmodelPayout] = useState(false); //for cumalative payout model enable

  const handleDeletecPBMRow = (index) => {
    const newRows = cPBMrows.filter((row, i) => i !== index);
    setcPBMrows(newRows);
  };
  const handlecPBMAddRow = () => {
    setcPBMrows([...cPBMrows, { slabfrom: "", slabto: "" }]);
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
                  Date bifurcation{" "}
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
                      <div className="w-1/2">
                        <div className="mb-2 block  ">
                          <Label htmlFor="password" value="Scheme Period" />
                        </div>
                        <Select
                          id="type"
                          name="schemeperoid"
                          style={{ pointerEvents: 'none', backgroundColor: '#e9ecef' }}
                          readOnly
                          value={Input.schemeperoid}
                          onChange={(e) => onChangeValue(e)}
                        >
                          <option>Select an option</option>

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
                          <Label htmlFor="password" value="Scheme Type" />
                        </div>
                        <Select
                          id="schemetype"
                          name="schemetype"
                          value={Input.schemetype}
                          style={{ pointerEvents: 'none', backgroundColor: '#e9ecef' }}
                          readOnly
                          onChange={(e) => onChangeValue(e)}
                        >
                          <option>Select an option</option>
                          {Array.isArray(schemetype) &&
                            schemetype.map((item, index) => (
                              <option key={item.id} value={item.scheme_type_name}>
                                {item.scheme_type_name}
                              </option>
                            ))}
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
                          style={{ pointerEvents: 'none', backgroundColor: '#e9ecef' }}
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
                          style={{ pointerEvents: 'none', backgroundColor: '#e9ecef' }}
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
                          style={{ pointerEvents: 'none', backgroundColor: '#e9ecef' }}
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
                          style={{ pointerEvents: 'none', backgroundColor: '#e9ecef' }}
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
                          style={{ pointerEvents: 'none', backgroundColor: '#e9ecef' }}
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
                  <hr />
                  <br />
                  {Input.schemetype === "SellInonInvoice" &&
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
                                      Model.map((Model, index) => (
                                        <option
                                          key={Model.ModelID}
                                          value={Model.ModelID}
                                        >
                                          {Model.Name}
                                        </option>
                                      ))}
                                  </Select>
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="text"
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
                                    style={{ color: "red", cursor: "pointer" }}
                                    onClick={() => handleDeleteSSRow(index)}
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
                  {Input.schemetype === "SellInonInvoice" &&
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
                                    {ModelGroup.map((Model, index) => (
                                      <option
                                        key={Model.ModelGroupID}
                                        value={Model.ModelGroupID}
                                      >
                                        {Model.ModelGroupName}
                                      </option>
                                    ))}
                                  </Select>
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="payout"
                                    type="text"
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
                                    style={{ color: "red", cursor: "pointer" }}
                                    onClick={() => handleDeleteSMRow(index)}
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

                  {Input.schemetype === "Sell-in Bonanza" &&
                  Input.model == "Single" ? (
                    <>
                      <div className="flex justify-between">
                        <div className="flex-1 overflow-x-auto border border-gray-300 rounded-lg mr-4">
                          <Table hoverable>
                            <Table.Head>
                              <Table.HeadCell>Model</Table.HeadCell>
                              <Table.HeadCell>Point</Table.HeadCell>
                            </Table.Head>
                            <Table.Body className="divide-y">
                              {SBSrows.map((row, index) => (
                                <Table.Row
                                  key={index}
                                  className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                >
                                  <Table.Cell>
                                    {Model &&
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
                                  </Table.Cell>
                                  <Table.Cell>{row.points}</Table.Cell>
                                </Table.Row>
                              ))}
                            </Table.Body>
                          </Table>
                          <br />
                        </div>

                        {showsSBSpayout &&
                          Input.schemetype === "Sell-in Bonanza" &&
                          Input.model === "Single" && (
                            <div className="flex-1 overflow-x-auto border border-gray-300 rounded-lg ml-4">
                              <Table hoverable>
                                <Table.Head>
                                  <Table.HeadCell>Points</Table.HeadCell>
                                  <Table.HeadCell>Payout</Table.HeadCell>
                                </Table.Head>
                                <Table.Body className="divide-y">
                                  {csbsrows.map((row, index) => (
                                    <Table.Row
                                      key={index}
                                      className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                    >
                                      <Table.Cell>{row.cpoints}</Table.Cell>
                                      <Table.Cell>{row.payout}</Table.Cell>
                                    </Table.Row>
                                  ))}
                                </Table.Body>
                              </Table>
                              <br />
                            </div>
                          )}
                      </div>

                     <br/>

                      <div className="overflow-x-auto  rounded-lg border border-gray-300">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Model</Table.HeadCell>
                            <Table.HeadCell>Drop down Date</Table.HeadCell>
                            <Table.HeadCell>Current Point</Table.HeadCell>
                            <Table.HeadCell>Revised Point </Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {Datebifurcation.map((row, index) => (
                              <Table.Row
                                key={index}
                                className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                              >
                                <Table.Cell> 
                                  {row.model_name }
                                </Table.Cell>
                                <Table.Cell>
                                   {row.date}
                                </Table.Cell>
                                <Table.Cell>
                                    {row.current_point}   
                                </Table.Cell>
                                <Table.Cell>
                                  { row.previous_point }
                                </Table.Cell>
                                
                              </Table.Row>
                            ))}
                          </Table.Body>
                        </Table>
                        
                      </div>
                      <br />
                      <div className="overflow-x-auto">
                        <Table hoverable>
                          <Table.Head>
                            <Table.HeadCell>Model</Table.HeadCell>
                            <Table.HeadCell>Drop down Date</Table.HeadCell>
                            <Table.HeadCell>Current Point</Table.HeadCell>
                            <Table.HeadCell>Revised Point Point</Table.HeadCell>
                            <Table.HeadCell>Delete</Table.HeadCell>
                          </Table.Head>
                          <Table.Body className="divide-y">
                            {SBSDFrows.map((row, index) => (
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
                                      handleInputSBSDFChange(
                                        index,
                                        "model",
                                        e.target.value
                                      )
                                    }
                                  >
                                    <option value="">Select an option</option>
                                    {Model &&
                                      Model.filter((item) => DBModelArray.includes(item.model_id))
                                        .map((filteredModel) => (
                                          <option
                                            key={filteredModel.model_id}
                                            value={filteredModel.model_id}
                                          >
                                            {filteredModel.model_name}
                                          </option>
                                        ))}
                                  </Select>
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="sellout"
                                    type="date"
                                    required
                                    value={row.date}
                                    onChange={(e) =>
                                      handleInputSBSDFChange(
                                        index,
                                        "date",
                                        e.target.value
                                      )
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="sellout"
                                    type="text"
                                    required
                                    value={row.currentpoint}
                                    readOnly
                                    onChange={(e) =>
                                      handleInputSBSDFChange(
                                        index,
                                        "currentpoint",
                                        e.target.value
                                      )
                                    }
                                  />
                                </Table.Cell>
                                <Table.Cell>
                                  <TextInput
                                    name="sellout"
                                    type="text"
                                    required
                                    value={row.Revisedpoint}
                                    onChange={(e) =>
                                      handleInputSBSDFChange(
                                        index,
                                        "Revisedpoint",
                                        e.target.value
                                      )
                                    }
                                  />
                                </Table.Cell>

                                <Table.Cell>
                                  <IoMdClose
                                    size={24}
                                    style={{ color: "red", cursor: "pointer" }}
                                    onClick={() => handleDeleteSBSRow(index)}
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
                            onClick={handleSBSDFAddRow}
                          >
                            {"Add "}
                          </Button>
                        </div>
                      </div>

                      <br />
                    </>
                  ) : null}

                    {Input.schemetype === "Sell-in Bonanza" &&
                      Input.model == "Multiple" ? (
                      <>
                        <div className="flex justify-between">
                          <div className="flex-1 overflow-x-auto border border-gray-300 rounded-lg mr-4">
                            <Table hoverable>
                              <Table.Head>
                                <Table.HeadCell>Model</Table.HeadCell>
                                <Table.HeadCell>Point</Table.HeadCell>
                              </Table.Head>
                              <Table.Body className="divide-y">
                                {SBMrows.map((row, index) => (
                                  <Table.Row
                                    key={index}
                                    className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                  >
                                    <Table.Cell>


                                      {ModelGroup &&

                                        ModelGroup
                                          .filter((item) => item.model_group_id == row.model)
                                          .map((Model, index) => (
                                            <option
                                              key={Model.model_group_id}
                                              value={Model.model_group_id}
                                            >
                                              {Model.model_group_name}
                                            </option>
                                          ))}

                                    </Table.Cell>
                                    <Table.Cell>{row.points}</Table.Cell>
                                  </Table.Row>
                                ))}
                              </Table.Body>
                            </Table>
                            <br />
                          </div>

                          {showsSBSpayout &&
                            Input.schemetype === "Sell-in Bonanza" &&
                            Input.model === "Multiple" && (

                              <div className="flex-1 overflow-x-auto border border-gray-300 rounded-lg ml-4">
                                <Table hoverable>
                                  <Table.Head>
                                    <Table.HeadCell>Points</Table.HeadCell>
                                    <Table.HeadCell>Payout</Table.HeadCell>
                                  </Table.Head>
                                  <Table.Body className="divide-y">
                                    {cSBMrows.map((row, index) => (
                                      <Table.Row
                                        key={index}
                                        className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                      >
                                        <Table.Cell>{row.cpoints}</Table.Cell>
                                        <Table.Cell>{row.payout}</Table.Cell>
                                      </Table.Row>
                                    ))}
                                  </Table.Body>
                                </Table>
                                <br />
                              </div>
                            )}
                        </div>

                        <br />
                        <br />

                        <div className="overflow-x-auto rounded-lg border border-gray-300">
                          <Table hoverable>
                            <Table.Head>
                              <Table.HeadCell>Model</Table.HeadCell>
                              <Table.HeadCell>Drop down Date</Table.HeadCell>
                              <Table.HeadCell>Current Point</Table.HeadCell>
                              <Table.HeadCell>Revised Point </Table.HeadCell>
                            </Table.Head>
                            <Table.Body className="divide-y">
                              {Datebifurcation.map((row, index) => (
                                <Table.Row
                                  key={index}
                                  className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
                                >
                                  <Table.Cell>
                                    {row.model_name}
                                  </Table.Cell>
                                  <Table.Cell>
                                    {row.date}
                                  </Table.Cell>
                                 
                                  <Table.Cell>
                                   {row.current_point}
                                  </Table.Cell>
                                   <Table.Cell>
                                    {row.previous_point}
                                  </Table.Cell>
                                </Table.Row>
                              ))}
                            </Table.Body>
                          </Table>

                        </div>
                        <br />
                        <div className="overflow-x-auto">
                          <Table hoverable>
                            <Table.Head>
                              <Table.HeadCell>Model</Table.HeadCell>
                              <Table.HeadCell>Drop down Date</Table.HeadCell>
                              <Table.HeadCell>Current Point</Table.HeadCell>
                              <Table.HeadCell>Revised Point </Table.HeadCell>
                              <Table.HeadCell>Delete</Table.HeadCell>
                            </Table.Head>
                            <Table.Body className="divide-y">
                              {SBSDFrows.map((row, index) => (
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
                                        handleInputSBSDFChange(
                                          index,
                                          "model",
                                          e.target.value
                                        )
                                      }
                                    >
                                      <option value="">Select an option</option>
                                      {ModelGroup &&
                                        ModelGroup
                                          .filter((item) => DBModelArray.includes(item.model_group_id))
                                          .map((Model) => (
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
                                      name="sellout"
                                      type="date"
                                      required
                                      value={row.date}
                                      onChange={(e) =>
                                        handleInputSBSDFChange(
                                          index,
                                          "date",
                                          e.target.value
                                        )
                                      }
                                    />
                                  </Table.Cell>
                                  <Table.Cell>
                                    <TextInput
                                      name="sellout"
                                      type="text"
                                      required
                                      value={row.currentpoint}
                                      readOnly
                                      onChange={(e) =>
                                        handleInputSBSDFChange(
                                          index,
                                          "currentpoint",
                                          e.target.value
                                        )
                                      }
                                    />
                                  </Table.Cell>
                                  <Table.Cell>
                                    <TextInput
                                      name="sellout"
                                      type="text"
                                      required
                                      value={row.Revisedpoint}
                                      onChange={(e) =>
                                        handleInputSBSDFChange(
                                          index,
                                          "Revisedpoint",
                                          e.target.value
                                        )
                                      }
                                    />
                                  </Table.Cell>

                                  <Table.Cell>
                                    <IoMdClose
                                      size={24}
                                      style={{ color: "red", cursor: "pointer" }}
                                      onClick={() => handleDeleteSBSRow(index)}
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
                              onClick={handleSBSDFAddRow}
                            >
                              {"Add "}
                            </Button>
                          </div>
                        </div>

                        <br />
                      </>
                    ) : null}

                 
                     
                  <hr />
                  <br />
                  <div className="flex justify-center gap-4">
                    <Button
                      style={{ backgroundColor: "#FF8A27" }}
                      type="button"
                      onClick={() =>adddatebifurrcation()}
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

export default Datebifurcation;
