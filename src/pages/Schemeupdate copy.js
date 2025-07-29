import { Button, Label, TextInput, Select, Table } from 'flowbite-react';
import React, { useState, useEffect } from "react";
import '../style/schemecreation.css';
import Multiselect from 'multiselect-react-dropdown';
import axios from "axios";
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.css';
import { IoMdClose } from "react-icons/io";

import { useNavigate, useSearchParams, } from "react-router-dom";

function Schemeupdate() {
    const [Input, setInput] = useState({});
    const [Model, setModel] = useState({});
    const [ModelGroup, setModelGroup] = useState({});
    const [Priceband, setPriceband] = useState({});

    const [searchParams] = useSearchParams();
    const Sid = searchParams.get('id');



    const navigate = useNavigate();
    const Schemetype = [{
        name: "Sell In Pc",
        category: ["Single", "Multiple"],
        value: "SellInPc",
    },
    {
        name: "Points",
        category: ["Single", "Multiple"],
        value: "Points",
    },
    {
        name: "Range Pcs",
        category: ["Single", "Multiple"],
        value: "RangePcs",
    },
    {
        name: "Range Volume",
        category: ["All"],
        value: "RangeVolume",

    },
    {
        name: "Range Pcs With Price Band",
        category: ["All"],
        value: "RangePcsWithPriceBand",

    },
    {
        name: "Addl OEC Outlet",
        category: ["All"],
        value: "AddlOECOutlet",

    },
    {
        name: "Target Based",
        category: ["Single", "Multiple"],
        value: "TargetBased",
    },
    {
        name: "MOP Flat",
        category: ["All"],
        value: "MOPFlat",

    },
    {
        name: "Target Range Based",
        category: ["All"],
        value: "TargetRangeBased",

    },
    {
        name: "OEC Productivity",
        category: ["All"],
        value: "OECProductivity",
    }

    ];

    const ApplicableTo = [{
        name: "All Dealer",
        type: "Scheme",
    },
    {
        name: "PO",
        type: "Scheme",
    },
    {
        name: "NPO",
        type: "Scheme",
    },
    {
        name: "OPC",
        type: "Scheme",
    },
    {
        name: "Promoter",
        type: "Incentive",

    },
    {
        name: "OSM",
        type: "Incentive",
    },
    {
        name: "BDM",
        type: "Incentive",
    },
    {
        name: "ZM",
        type: "Incentive",
    },

    ];
    
    const filteredApplicableToOptions = ApplicableTo.filter(item => item.type === Input.type);


    const onChangeValue = (e) => {
        setInput({ ...Input, [e.target.name]: e.target.value, });
        console.log(Input)
    };

    const onChangeCategory = (e) => {
        const selectedCategory = e.target.value;
        const filteredTypes = Schemetype.find(item => item.name === selectedCategory)?.category || [];
        setInput({ ...Input, category: selectedCategory });
    };

    useEffect(() => {
        fetchmodel();
        fetchmodelGroup();
        fetchPriceband();
        fetchScheme();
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
        } catch (error) {
            console.error("Error fetching Model data:", error);
        }
    };

    const fetchPriceband = async () => {
        try {
            const response = await axios.get("/priceband/");
            const PricebandData = response.data;
            setPriceband(PricebandData);
        } catch (error) {
            console.error("Error fetching Model data:", error);
        }
    };

    const fetchScheme = async () => {
        try {
            const response = await axios.get(`/scheme/${Sid}`);
            const SchemeData = response.data;
            const scheme = SchemeData.scheme;
            console.log(scheme)
            setInput({
                "schemename": scheme.SchemeName,
                "fromdate": scheme.period.FromDate,
                "todate": scheme.period.ToDate,
                "basedon": scheme.sales_data.BasedOn,
                "payouttype": scheme.sales_data.PayoutType,
                "category": scheme.sales_data.Category,
                "applicableto": scheme.sales_data.ApplicableTo,
                "Schemetype": scheme.sales_data.SchemeType,
                "type": scheme.sales_data.Type
            });
            if (scheme.sales_data.SchemeType == "SellInPc") {

                if (scheme.sales_data.Category == 'Single') {
                    const sellInPcsData = scheme.SellInPcs.flatMap(item =>
                        item.Model.map((model, index) => ({
                            model: model.toString(),
                            payout: item.Payout[index].toString()
                        }))
                    );
                    setSSRows(sellInPcsData);
                    // console.log(sellInPcsData)

                }
                else if (scheme.sales_data.Category == 'Multiple') {

                    const sellInPcsData = scheme.SellInPcs.flatMap(item =>
                        item.Model.map((model, index) => ({
                            model: model.toString(),
                            payout: item.Payout[index].toString()
                        }))
                    );
                    setSMRows(sellInPcsData);

                }
            }
            else if (scheme.sales_data.SchemeType == 'Points') {

                if (scheme.sales_data.Category == 'Single') {

                    const PointsData = scheme.Points.flatMap(item =>
                        item.Model.map((Model, index) => ({
                            model: Model.toString(),
                            points: item.Point[index].toString()
                        }))
                    );
                    setRows(PointsData);
                    setshowsPSpayout(true);
                    const CumulativePointsData = scheme.CumulativePoints.flatMap(item =>
                        item.CumulativePoints.map((CumulativePoints, index) => ({
                            cpoints: CumulativePoints.toString(),
                            payout: item.Payouts[index].toString()
                        }))
                    );
                    setcpsRows(CumulativePointsData)
                }
                else if (scheme.sales_data.Category == 'Multiple') {


                    const PointsData = scheme.Points.flatMap(item =>
                        item.Model.map((Model, index) => ({
                            model: Model.toString(),
                            points: item.Point[index].toString()
                        }))
                    );
                    setPMRows(PointsData);
                    setshowsPMpayout(true);

                    const CumulativePointsData = scheme.CumulativePoints.flatMap(item =>
                        item.CumulativePoints.map((CumulativePoints, index) => ({
                            cpoints: CumulativePoints.toString(),
                            payout: item.Payouts[index].toString()
                        }))
                    );
                    setcpmRows(CumulativePointsData)
                }
            }
            else if (scheme.sales_data.SchemeType == 'RangePcs') {

                if (scheme.sales_data.Category === "Single") {

                    const RangePcs = scheme.RangePcs.flatMap(item =>
                        item.Model.map((model, index) => ({
                            model: model.toString(),
                            rfrom: item.RangeFrom[index].toString(),
                            rto: item.RangeTo[index].toString(),
                            payout: item.Payout[index].toString()
                        }))
                    );
                    setRSRows(RangePcs);


                }
                else if (scheme.sales_data.Category === "Multiple") {
                    const RangePcs = scheme.RangePcs.flatMap(item =>
                        item.Model.map((model, index) => ({
                            model: model.toString(),
                            rfrom: item.RangeFrom[index].toString(),
                            rto: item.RangeTo[index].toString(),
                            payout: item.Payout[index].toString()
                        }))
                    );
                    setRMRows(RangePcs);

                }
            }
            else if (scheme.sales_data.SchemeType == 'TargetBased') {
                setTBT(scheme.TargetBased[0].TargetBasedType)
                if (scheme.sales_data.Category === "Single") {

                    const TargetBased = scheme.TargetBased.flatMap(item =>
                        item.Model.map((model, index) => ({
                            model: model.toString(),
                            tsystem: item.TargetSystem[index].toString(),
                            tsales: item.TargetSales[index].toString(),
                            
                        }))
                    );
                    setTBSRows(TargetBased);


                }
                else if (scheme.sales_data.Category === "Multiple") {
                    
                    const TargetBased = scheme.TargetBased.flatMap(item =>
                        item.Model.map((model, index) => ({
                            model: model.toString(),
                            tsystem: item.TargetSystem[index].toString(),
                            tsales: item.TargetSales[index].toString(),
                           
                        }))
                    );
                    setTBMRows(TargetBased);
                   

                }
            }
            else if (scheme.sales_data.SchemeType == 'RangeVolume') {

                if (scheme.sales_data.Category == 'All') {
                    const RangeVolumeData = scheme.RangeVolume.flatMap(item =>
                        item.RangeFrom.map((RangeFrom, index) => ({
                            rfrom: RangeFrom.toString(),
                            rto: item.RangeTo[index].toString(),
                            payout: item.Payout[index].toString()

                        }))
                    );
                    setRVARows(RangeVolumeData);

                }
            }
            else if (scheme.sales_data.SchemeType == 'RangePcsWithPriceBand') {

                if (scheme.sales_data.Category == 'All') {
                    const RangePcsWithPriceBandData = scheme.RangePcsWithPriceBand.flatMap(item =>
                        item.PriceBandID.map((PriceBandID, index) => ({
                            priceband: PriceBandID.toString(),
                            rfrom: item.RangeFrom[index].toString(),
                            rto: item.RangeTo[index].toString(),
                            payout: item.Payout[index].toString()


                        }))
                    );
                    setPBARows(RangePcsWithPriceBandData);

                }
            }
            else if (scheme.sales_data.SchemeType == 'AddlOECOutlet') {

                if (scheme.sales_data.Category == 'All') {
                    const AddlOECOutletData = scheme.RangeVolume.flatMap(item =>
                        item.Value.map((Value, index) => ({
                            value: Value.toString(),
                            payout: item.Payout[index].toString()
                        }))
                    );
                    setAOORows(AddlOECOutletData);

                }
            }
            else if (scheme.sales_data.SchemeType == 'MOPFlat') {

                if (scheme.sales_data.Category == 'All') {
                    const MOPFlatData = scheme.MOPFlat.flatMap(item =>
                        item.MOPFrom.map((MOPFrom, index) => ({
                            mfrom : MOPFrom.toString(),
                            mto : item.MOPTo[index].toString(),
                            payout: item.Payout[index].toString()
                        }))
                    );
                    setMOPFRows(MOPFlatData);
                }
            }
            else if (scheme.sales_data.SchemeType == 'TargetRangeBased') {

                if (scheme.sales_data.Category == 'All') {
                    const TargetRangeBasedData = scheme.TargetRangeBased.flatMap(item =>
                        item.TargetFrom.map((TargetFrom, index) => ({
                            trfrom : TargetFrom.toString(),
                            trto : item.TargetTo[index].toString(),
                            payout: item.Payout[index].toString()
                        }))
                    );
                    setTRBRows(TargetRangeBasedData);
                }
            }
            else if (scheme.sales_data.SchemeType == 'OECProductivity') {

                if (scheme.sales_data.Category == 'All') {
                    const OECProductivityData = scheme.OECProductivity.flatMap(item =>
                        item.ProdFrom.map((ProdFrom, index) => ({
                            Pfrom : ProdFrom.toString(),
                            Pto : item.ProdTo[index].toString(),
                            payout: item.Payout[index].toString()
                        }))
                    );
                    setOECRows(OECProductivityData );
                }
            }

        } catch (error) {
            console.error("Error fetching Model data:", error);
        }
    };

    const [selectedModelValue, setSelectedModelValue] = useState([]);
    const [showsPSpayout, setshowsPSpayout] = useState(false);
    const [showsPMpayout, setshowsPMpayout] = useState(false);

    const onSelect = (selectedList, selectedItem) => {
        setSelectedModelValue(selectedList);
        console.log(selectedModelValue);
    };

    const onRemove = (selectedList, removedItem) => {
        setSelectedModelValue(selectedList);
    };

    const [rows, setRows] = useState([{ model: '', points: '' }]); // for point single model point
    const [SSrows, setSSRows] = useState([{ model: '', payout: '' }]); // for sell in  single model 
    const [SMrows, setSMRows] = useState([{ model: '', payout: '' }]); // for sell in multiple
    const [cpsrows, setcpsRows] = useState([{ cpoints: '', payout: '' }]);  // for point single cumalative points
    const [PMrows, setPMRows] = useState([{ model: '', points: '' }]); // for point single model point
    const [cpmrows, setcpmRows] = useState([{ cpoints: '', payout: '' }]); // for point multiple cumalative points

    const [RSrows, setRSRows] = useState([{ model: '', rfrom: '', rto: '', payout: '' }]); // for range  single model 
    const [RMrows, setRMRows] = useState([{ model: '', rfrom: '', rto: '', payout: '' }]); // for range  multiple model 
    const [RVArows, setRVARows] = useState([{ rfrom: '', rto: '', payout: '' }]); // for range volume   ALL model 

    const [AOOrows, setAOORows] = useState([{ value: '', payout: '' }]); // for ADDL OEC OUTLET

    const [PBArows, setPBARows] = useState([{ priceband: '', rfrom: '', rto: '', payout: '' }]); // for range  single model 

    const [TBT, setTBT] = useState(); //Target BAsed type
    const [TBSrows, setTBSRows] = useState([{ model: '', tsystem: '', tsales: '', payout: '' }]); //targetbased single
    const [TBMrows, setTBMRows] = useState([{ model: '', tsystem: '', tsales: '', payout: '' }]); //targetbased single

    const [TRBrows, setTRBRows] = useState([{ trfrom: '', trto: '', payout: '' }]); //targetrangebased 

    const [MOPFrows, setMOPFRows] = useState([{ mfrom: '', mto: '', payout: '' }]); //mop flat

    const [OECrows, setOECRows] = useState([{ Pfrom: '', Pto: '', payout: '' }]); //OEC Productivity



    const [mallrows, setmallRows] = useState([{ range: '', payout: '' }]); //for mop all



    const handleAddMallRow = () => {
        setmallRows([...mallrows, { range: '', payout: '' }]);
    };

    // for point multiple
    const handlePMAddRow = () => {
        setPMRows([...PMrows, { model: '', points: '' }]);
    };

    // for cumalative  point single
    const handleCPMAddRow = () => {
        setcpmRows([...cpmrows, { cpoints: '', payout: '' }]);
    };

    // for point multiple
    const handleAddRow = () => {
        setRows([...rows, { points: '', model: '' }]);
    };

    // for sellin single
    const handleAddSSRow = () => {
        setSSRows([...SSrows, { model: '', payout: '' }]);
    };

    // for sellin multiple
    const handleAddSMRow = () => {
        setSMRows([...SMrows, { model: '', payout: '' }]);
    };

    // for cumalative  point multiple
    const handleCPSAddRow = () => {
        setcpsRows([...cpsrows, { cpoints: '', payout: '' }]);
    };

    // for range single
    const handleAddRSRow = () => {
        setRSRows([...RSrows, { model: '', rfrom: '', rto: '', payout: '' }]);
    };


    // for range multiple
    const handleAddRMRow = () => {
        setRMRows([...RMrows, { model: '', rfrom: '', rto: '', payout: '' }]);
    };

    // for range volume all
    const handleAddRVARow = () => {
        setRVARows([...RVArows, { rfrom: '', rto: '', payout: '' }]);
    };

    // for ADDL OEC OUTLET
    const handleAddAOORow = () => {
        setAOORows([...AOOrows, { value: '', payout: '' }]);
    };

    // for range multiple
    const handleAddPBARow = () => {
        setPBARows([...PBArows, { priceband: '', rfrom: '', rto: '', payout: '' }]);
    };

    // for range target based sinle
    const handleAddTBSRow = () => {
        setTBSRows([...TBSrows, { model: '', tsystem: '', tsales: '' }]);
    };

    // for  range target based multiple
    const handleAddTBMRow = () => {
        setTBMRows([...TBMrows, { model: '', tsystem: '', tsales: '' }]);
    };

    // for  target range base
    const handleAddTRBRow = () => {
        setTRBRows([...TRBrows, { trfrom: '', trto: '', payout: '' }]);
    };

    // for  mop flot
    const handleAddMOPFRow = () => {
        setMOPFRows([...MOPFrows, { mfrom: '', mto: '', payout: '' }]);
    };

    // for  OEC PRODUCTIVITY
    const handleAddOECRow = () => {
        setOECRows([...OECrows, { Pfrom: '', Pto: '', payout: '' }]);
    };


    // for  range single
    const handleRSInputChange = (index, field, value) => {
        const newRows = RSrows.map((row, i) => (
            i === index ? { ...row, [field]: value } : row
        ));
        setRSRows(newRows);
    };

    // for  range multiple
    const handleRMInputChange = (index, field, value) => {
        const newRows = RMrows.map((row, i) => (
            i === index ? { ...row, [field]: value } : row
        ));
        setRMRows(newRows);
    };

    // for  range volume All
    const handleRVAInputChange = (index, field, value) => {
        const newRows = RVArows.map((row, i) => (
            i === index ? { ...row, [field]: value } : row
        ));
        setRVARows(newRows);
    };

    // for  ADDL OEC OUTLET
    const handleAOOInputChange = (index, field, value) => {
        const newRows = AOOrows.map((row, i) => (
            i === index ? { ...row, [field]: value } : row
        ));
        setAOORows(newRows);
    };



    // for  sigle sellin
    const handleSSInputChange = (index, field, value) => {
        const newRows = SSrows.map((row, i) => (
            i === index ? { ...row, [field]: value } : row
        ));
        setSSRows(newRows);
    };

    // for  sigle sellin
    const handleSMInputChange = (index, field, value) => {
        const newRows = SMrows.map((row, i) => (
            i === index ? { ...row, [field]: value } : row
        ));
        setSMRows(newRows);
    };

    // for  point single
    const handleInputChange = (index, field, value) => {
        const newRows = rows.map((row, i) => (
            i === index ? { ...row, [field]: value } : row
        ));
        setRows(newRows);
    };

    // cumalative point single
    const handleCPSInputChange = (index, field, value) => {
        const newRows = cpsrows.map((row, i) => (
            i === index ? { ...row, [field]: value } : row
        ));
        setcpsRows(newRows);
    };

    // for  point multiple
    const handlePMInputChange = (index, field, value) => {
        const newRows = PMrows.map((row, i) => (
            i === index ? { ...row, [field]: value } : row
        ));
        setPMRows(newRows);
    };

    // cumalative point multiple
    const handleCPMInputChange = (index, field, value) => {
        const newRows = cpmrows.map((row, i) => (
            i === index ? { ...row, [field]: value } : row
        ));
        setcpmRows(newRows);
    };

    // Price band all
    const handlePBAInputChange = (index, field, value) => {
        const newRows = PBArows.map((row, i) => (
            i === index ? { ...row, [field]: value } : row
        ));
        setPBARows(newRows);
    };

    // Price Target based single
    const handleTBSInputChange = (index, field, value) => {
        const newRows = TBSrows.map((row, i) => (
            i === index ? { ...row, [field]: value } : row
        ));
        setTBSRows(newRows);
    };

    // Price Target based multiple
    const handleTBMInputChange = (index, field, value) => {
        const newRows = TBMrows.map((row, i) => (
            i === index ? { ...row, [field]: value } : row
        ));
        setTBMRows(newRows);
    };

    // mopflot
    const handleMOPFInputChange = (index, field, value) => {
        const newRows = MOPFrows.map((row, i) => (
            i === index ? { ...row, [field]: value } : row
        ));
        setMOPFRows(newRows);
    };

    // target range base
    const handleTRBInputChange = (index, field, value) => {
        const newRows = TRBrows.map((row, i) => (
            i === index ? { ...row, [field]: value } : row
        ));
        setTRBRows(newRows);
    };

    // OEC PRODUCTIVITY
    const handleOECInputChange = (index, field, value) => {
        const newRows = OECrows.map((row, i) => (
            i === index ? { ...row, [field]: value } : row
        ));
        setOECRows(newRows);
    };

    const handleMallInputChange = (index, field, value) => {
        const newRows = mallrows.map((row, i) => (
            i === index ? { ...row, [field]: value } : row
        ));
        setmallRows(newRows);

    };

    
    const handleDeleteSSRow = (index) => {
        const newRows = SSrows.filter((row, i) => i !== index);
        setSSRows(newRows);
    };

    const handleDeleteSMRow = (index) => {
        const newRows = SMrows.filter((row, i) => i !== index);
        setSMRows(newRows);
    };

    
    const handleDeleteRow = (index) => {
        const newRows = rows.filter((row, i) => i !== index);
        setRows(newRows);
    }; 

    const handleDeleteCPSRow = (index) => {
        const newRows = cpsrows.filter((row, i) => i !== index);
        setcpsRows(newRows);
    };

    const handleDeletePMRow= (index) => {
        const newRows =PMrows.filter((row, i) => i !== index);
        setPMRows(newRows);
    };

    const handleDeleteCPMRow= (index) => {
        const newRows =cpmrows.filter((row, i) => i !== index);
        setcpmRows(newRows);
    };

    const handleDeleteRSRow= (index) => {
        const newRows =RSrows.filter((row, i) => i !== index);
        setRSRows(newRows);
    };

    const handleDeleteRMRow= (index) => {
        const newRows =RMrows.filter((row, i) => i !== index);
        setRMRows(newRows);
    };

    const handleDeleteRVARow= (index) => {
        const newRows =RVArows.filter((row, i) => i !== index);
        setRVARows(newRows);
    }; 

    const handleDeletePBARow= (index) => {
        const newRows =PBArows.filter((row, i) => i !== index);
        setPBARows(newRows);
    };

    const handleDeleteTBSRow= (index) => {
        const newRows =TBSrows.filter((row, i) => i !== index);
        setTBSRows(newRows);
    };

    const handleDeleteTBMRow= (index) => {
        const newRows =TBMrows.filter((row, i) => i !== index);
        setTBMRows(newRows);
    };

    const handleDeleteTRBRow= (index) => {
        const newRows =TRBrows.filter((row, i) => i !== index);
        setTRBRows(newRows);
    };

    const handleDeleteOECRow= (index) => {
        const newRows =OECrows.filter((row, i) => i !== index);
        setOECRows(newRows);
    };

    const handleDeleteMOPFRow= (index) => {
        const newRows =MOPFrows.filter((row, i) => i !== index);
        setMOPFRows(newRows);
    };


    const addscheme = () => {




                if (Input.Schemetype === "SellInPc") {
                    let modelArray = [];
                    let payoutArray = [];


                    if (Input.category === "Single") {

                        SSrows.forEach(item => {
                            if (item.model != '' && item.payout != '') {
                                modelArray.push(parseInt(item.model, 10));
                                payoutArray.push(parseInt(item.payout, 10));
                            }

                        });

                    }
                    else if (Input.category === "Multiple") {

                        SMrows.forEach(item => {
                            if (item.model != '' && item.payout != '') {
                                modelArray.push(parseInt(item.model, 10));
                                payoutArray.push(parseInt(item.payout, 10));
                            }

                        });

                    }

                    try {
                        axios
                            .put(`/scheme/${Sid}`, {
                                SchemeName: Input.schemename,
                                FromDate: Input.fromdate,
                                ToDate: Input.todate,
                                BasedOn: Input.basedon,
                                PayoutType: Input.payouttype,
                                Category: Input.category,
                                ApplicableTo: Input.applicableto,
                                Type: Input.type,
                                SchemeType: Input.Schemetype,
                                Model: modelArray,
                                Payout: payoutArray,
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
                else if (Input.Schemetype === "Points") {

                    let modelArray = [];
                    let pointArray = [];
                    let cumpointArray = [];
                    let payoutArray = [];



                    if (Input.category === "Single") {

                        rows.forEach(item => {
                            if (item.model != '' && item.points != '') {
                                modelArray.push(parseInt(item.model, 10));
                                pointArray.push(parseInt(item.points, 10));
                            }

                        });

                        cpsrows.forEach(item => {
                            if (item.cpoints != '' && item.payout != '') {
                                cumpointArray.push(parseInt(item.cpoints, 10));
                                payoutArray.push(parseInt(item.payout, 10));
                            }

                        });

                    }
                    else if (Input.category === "Multiple") {



                        PMrows.forEach(item => {
                            if (item.model != '' && item.points != '') {
                                modelArray.push(parseInt(item.model, 10));
                                pointArray.push(parseInt(item.points, 10));
                            }

                        });

                        cpmrows.forEach(item => {
                            if (item.cpoints != '' && item.payout != '') {
                                cumpointArray.push(parseInt(item.cpoints, 10));
                                payoutArray.push(parseInt(item.payout, 10));
                            }

                        });




                    }

                    try {
                        axios
                        .put(`/scheme/${Sid}`, {
                                SchemeName: Input.schemename,
                                FromDate: Input.fromdate,
                                ToDate: Input.todate,
                                BasedOn: Input.basedon,
                                PayoutType: Input.payouttype,
                                Category: Input.category,
                                ApplicableTo: Input.applicableto,
                                Type: Input.type,
                                SchemeType: Input.Schemetype,
                                Model: modelArray,
                                Point: pointArray,
                                CumulativePoints: cumpointArray,
                                Payout: payoutArray,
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
                else if (Input.Schemetype === "RangePcs") {

                    let modelArray = [];
                    let rfromArray = [];
                    let rtoArray = [];
                    let payoutArray = [];

                    if (Input.category === "Single") {

                        RSrows.forEach(item => {
                            if (item.model != '' && item.rfrom != '' && item.rto != '' && item.payout != '') {
                                modelArray.push(parseInt(item.model, 10));
                                rfromArray.push(parseInt(item.rfrom, 10));
                                rtoArray.push(parseInt(item.rto, 10));
                                payoutArray.push(parseInt(item.payout, 10));
                            }

                        });

                    }
                    else if (Input.category === "Multiple") {

                        RMrows.forEach(item => {
                            if (item.model != '' && item.rfrom != '' && item.rto != '' && item.payout != '') {
                                modelArray.push(parseInt(item.model, 10));
                                rfromArray.push(parseInt(item.rfrom, 10));
                                rtoArray.push(parseInt(item.rto, 10));
                                payoutArray.push(parseInt(item.payout, 10));
                            }

                        });

                    }

                    try {
                        axios
                        .put(`/scheme/${Sid}`, {
                                SchemeName: Input.schemename,
                                FromDate: Input.fromdate,
                                ToDate: Input.todate,
                                BasedOn: Input.basedon,
                                PayoutType: Input.payouttype,
                                Category: Input.category,
                                ApplicableTo: Input.applicableto,
                                Type: Input.type,
                                SchemeType: Input.Schemetype,
                                Model: modelArray,
                                RangeFrom: rfromArray,
                                RangeTo: rtoArray,
                                Payout: payoutArray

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
                else if (Input.Schemetype === "RangeVolume") {
                    let rfromArray = [];
                    let rtoArray = [];
                    let payoutArray = [];

                    if (Input.category === "All") {

                        RVArows.forEach(item => {
                            if (item.rfrom != '' && item.rto != '' && item.payout != '') {

                                rfromArray.push(parseInt(item.rfrom, 10));
                                rtoArray.push(parseInt(item.rto, 10));
                                payoutArray.push(parseInt(item.payout, 10));
                            }

                        });
                        try {
                            axios
                            .put(`/scheme/${Sid}`, {
                                    SchemeName: Input.schemename,
                                    FromDate: Input.fromdate,
                                    ToDate: Input.todate,
                                    BasedOn: Input.basedon,
                                    PayoutType: Input.payouttype,
                                    Category: Input.category,
                                    ApplicableTo: Input.applicableto,
                                    Type: Input.type,
                                    SchemeType: Input.Schemetype,
                                    RangeFrom: rfromArray,
                                    RangeTo: rtoArray,
                                    Payout: payoutArray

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





                }
                else if (Input.Schemetype === "AddlOECOutlet") {

                    let valueArray = [];
                    let payoutArray = [];

                    if (Input.category === "All") {

                        AOOrows.forEach(item => {
                            if (item.value != '' && item.payout != '') {
                                valueArray.push(parseInt(item.value, 10));
                                payoutArray.push(parseInt(item.payout, 10));
                            }

                        });
                        try {
                            axios
                            .put(`/scheme/${Sid}`, {
                                    SchemeName: Input.schemename,
                                    FromDate: Input.fromdate,
                                    ToDate: Input.todate,
                                    BasedOn: Input.basedon,
                                    PayoutType: Input.payouttype,
                                    Category: Input.category,
                                    ApplicableTo: Input.applicableto,
                                    Type: Input.type,
                                    SchemeType: Input.Schemetype,
                                    Value: valueArray,
                                    Payout: payoutArray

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





                }
                else if (Input.Schemetype === "RangePcsWithPriceBand") {


                    let PricebandArray = [];
                    let RangefromArray = [];
                    let RangetoArray = [];
                    let payoutArray = [];

                    if (Input.category === "All") {

                        PBArows.forEach(item => {
                            if (item.priceband != '' && item.rfrom != '' && item.rto != '' && item.payout != '') {
                                PricebandArray.push(parseInt(item.priceband, 10));
                                RangefromArray.push(parseInt(item.rfrom, 10));
                                RangetoArray.push(parseInt(item.rto, 10));
                                payoutArray.push(parseInt(item.payout, 10));
                            }

                        });
                        try {
                            axios
                            .put(`/scheme/${Sid}`, {
                                    SchemeName: Input.schemename,
                                    FromDate: Input.fromdate,
                                    ToDate: Input.todate,
                                    BasedOn: Input.basedon,
                                    PayoutType: Input.payouttype,
                                    Category: Input.category,
                                    ApplicableTo: Input.applicableto,
                                    Type: Input.type,
                                    SchemeType: Input.Schemetype,
                                    PriceBandID: PricebandArray,
                                    RangeFrom: RangefromArray,
                                    RangeTo: RangetoArray,
                                    Payout: payoutArray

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

                }
                else if (Input.Schemetype === "TargetBased") {


                    let ModelArray = [];
                    let TargetSystemArray = [];
                    let TargetSalesArray = [];
                    // let payoutArray = [];

                    if (Input.category === "Single") {

                        TBSrows.forEach(item => {
                            if (item.model != '' && item.tsystem != '' && item.tsales != '') {
                                ModelArray.push(parseInt(item.model, 10));
                                TargetSystemArray.push(parseInt(item.tsystem, 10));
                                TargetSalesArray.push(parseInt(item.tsales, 10));
                                // payoutArray.push(parseInt(item.payout, 10));
                            }

                        });


                    }
                    else if (Input.category === "Multiple") {


                        TBMrows.forEach(item => {
                            if (item.model != '' && item.tsystem != '' && item.tsales != '') {
                                ModelArray.push(parseInt(item.model, 10));
                                TargetSystemArray.push(parseInt(item.tsystem, 10));
                                TargetSalesArray.push(parseInt(item.tsales, 10));
                                // payoutArray.push(parseInt(item.payout, 10));
                            }

                        });

                    }

                    try {
                        axios
                        .put(`/scheme/${Sid}`, {
                                SchemeName: Input.schemename,
                                FromDate: Input.fromdate,
                                ToDate: Input.todate,
                                BasedOn: Input.basedon,
                                PayoutType: Input.payouttype,
                                Category: Input.category,
                                ApplicableTo: Input.applicableto,
                                Type: Input.type,
                                SchemeType: Input.Schemetype,
                                TargetBasedType: TBT,
                                Model: ModelArray,
                                TargetSystem: TargetSystemArray,
                                TargetSales: TargetSalesArray,
                                // Payout: payoutArray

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
                else if (Input.Schemetype === "MOPFlat") {
                    let mopfArray = [];
                    let moptoArray = [];
                    let payoutArray = [];

                    if (Input.category === "All") {

                        MOPFrows.forEach(item => {
                            if (item.mfrom != '' && item.mto != '' && item.payout != '') {

                                mopfArray.push(parseInt(item.mfrom, 10));
                                moptoArray.push(parseInt(item.mto, 10));
                                payoutArray.push(parseInt(item.payout, 10));
                            }

                        });
                        try {
                            axios
                            .put(`/scheme/${Sid}`, {
                                    SchemeName: Input.schemename,
                                    FromDate: Input.fromdate,
                                    ToDate: Input.todate,
                                    BasedOn: Input.basedon,
                                    PayoutType: Input.payouttype,
                                    Category: Input.category,
                                    ApplicableTo: Input.applicableto,
                                    Type: Input.type,
                                    SchemeType: Input.Schemetype,
                                    MOPFrom: mopfArray,
                                    MOPTo: moptoArray,
                                    Payout: payoutArray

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





                }
                else if (Input.Schemetype === "TargetRangeBased") {

                    let trfromArray = [];
                    let trtoArray = [];
                    let payoutArray = [];

                    if (Input.category === "All") {

                        TRBrows.forEach(item => {
                            if (item.trfrom != '' && item.trto != '' && item.payout != '') {

                                trfromArray.push(parseInt(item.trfrom, 10));
                                trtoArray.push(parseInt(item.trto, 10));
                                payoutArray.push(parseInt(item.payout, 10));
                            }

                        });
                        try {
                            axios
                            .put(`/scheme/${Sid}`, {
                                    SchemeName: Input.schemename,
                                    FromDate: Input.fromdate,
                                    ToDate: Input.todate,
                                    BasedOn: Input.basedon,
                                    PayoutType: Input.payouttype,
                                    Category: Input.category,
                                    ApplicableTo: Input.applicableto,
                                    Type: Input.type,
                                    SchemeType: Input.Schemetype,
                                    TargetFrom: trfromArray,
                                    TargetTo: trtoArray,
                                    Payout: payoutArray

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





                }
                else if (Input.Schemetype === "OECProductivity") {

                    let PfromArray = [];
                    let PtoArray = [];
                    let payoutArray = [];

                    if (Input.category === "All") {

                        OECrows.forEach(item => {
                            if (item.Pfrom != '' && item.Pto != '' && item.payout != '') {

                                PfromArray.push(parseInt(item.Pfrom, 10));
                                PtoArray.push(parseInt(item.Pto, 10));
                                payoutArray.push(parseInt(item.payout, 10));
                            }

                        });
                        try {
                            axios
                            .put(`/scheme/${Sid}`, {
                                    SchemeName: Input.schemename,
                                    FromDate: Input.fromdate,
                                    ToDate: Input.todate,
                                    BasedOn: Input.basedon,
                                    PayoutType: Input.payouttype,
                                    Category: Input.category,
                                    ApplicableTo: Input.applicableto,
                                    Type: Input.type,
                                    SchemeType: Input.Schemetype,
                                    ProdFrom: PfromArray,
                                    ProdTo: PtoArray,
                                    Payout: payoutArray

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





                }

                     
                setTimeout(() => {
                    navigate('/scheme')
                  }, 2000); 

    };


    // sell in multiple
    const [SellmultiData, setSellmultiData] = useState([]);

    const handleSellMultiChange = (index, event) => {
        const { name, value } = event.target;
        const updatedFormData = [...SellmultiData];
        updatedFormData[index] = {
            model: selectedModelValue[index].label,
            [name]: value
        };
        setSellmultiData(updatedFormData);
    };




    return (
        <div className="p-4 ">
            <div className="p-4 rounded-lg dark:border-gray-700 overflow-x-auto b  mt-14">
                <div className="p-4 rounded-lg shadow bg-white">
                    <div className="space-y-6">
                        <h3 className="text-xl font-medium text-gray-900 dark:text-white">Update Scheme</h3>
                        <form method="post" >
                            <div className="flex gap-4">
                                <div className="w-1/2">
                                    <div className="mb-2 block  ">
                                        <Label htmlFor="password" value="Scheme Name" />
                                    </div>
                                    <TextInput name="schemename" type="text" value={Input.schemename} required onChange={(e) => onChangeValue(e)} />
                                </div>
                            </div>
                            <br />
                            <div className="flex gap-4">
                                <div className="w-1/2">
                                    <div className="mb-2 block ">
                                        <Label htmlFor="password" value="Type" />
                                    </div>
                                    <Select id="type" name="type" value={Input.type} required onChange={(e) => onChangeValue(e)} >
                                        <option>Select an option</option>
                                        <option>Scheme</option>
                                        <option>Incentive</option>
                                    </Select>
                                </div>

                                <div className="w-1/2">
                                    <div className="mb-2 block ">
                                        <Label htmlFor="password" value="Based On" />
                                    </div>
                                    <Select id="basedon" name="basedon" value={Input.basedon} required onChange={(e) => onChangeValue(e)} >
                                        <option>Select an option</option>
                                        <option>SellIn</option>
                                        <option>SellOut</option>
                                        <option>Both</option>
                                    </Select>
                                </div>
                            </div>
                            <br />
                            <div className="flex gap-4">

                                <div className="w-1/2">
                                    <div className="mb-2 block  ">
                                        <Label htmlFor="password" value="From Date" />
                                    </div>
                                    <TextInput name="fromdate" value={Input.fromdate} type="date" required onChange={(e) => onChangeValue(e)} />
                                </div>
                                <div className="w-1/2">
                                    <div className="mb-2 block">
                                        <Label htmlFor="file" value="To Date" />
                                    </div>
                                    <TextInput name="todate" value={Input.todate} type="date" min={Input.fromdate} required onChange={(e) => onChangeValue(e)} />
                                </div>


                            </div>
                            <br />
                            <div className="flex gap-4">

                                <div className="w-1/2">
                                    <div className="mb-2 block  ">
                                        <Label htmlFor="password" value="Payment Type" />
                                    </div>
                                    <Select id="payouttype" name="payouttype" value={Input.payouttype} required onChange={(e) => onChangeValue(e)} >
                                        <option>Select an option</option>
                                        <option>Amount</option>
                                        <option>Percentage</option>
                                    </Select>
                                </div>

                                <div className="w-1/2">
                                    <div className="mb-2 block ">
                                        <Label htmlFor="password" value="Category" />
                                    </div>
                                    <Select id="category" name="category" value={Input.category} required onChange={(e) => onChangeCategory(e)}  >
                                        <option>Select an option</option>
                                        <option>Single</option>
                                        <option>Multiple</option>
                                        {/* <option>MOP</option> */}
                                        <option>All</option>
                                    </Select>
                                </div>

                            </div>

                            <br />
                            <div className="flex gap-4">


                                <div className="w-1/2">
                                    <div className="mb-2 block  ">
                                        <Label htmlFor="password" value="Applicable To" />
                                    </div>
                                    <Select id="applicableto" name="applicableto" value={Input.applicableto} required onChange={(e) => onChangeValue(e)} >
                                        <option>Select an option</option>
                                        {filteredApplicableToOptions.map(item => (
                                            <option key={item.name} value={item.name}>{item.name}</option>
                                        ))}
                                    </Select>
                                </div>
                                <div className="w-1/2">
                                    <div className="mb-2 block">
                                        <Label htmlFor="countries" value="Scheme  Type" />
                                    </div>
                                    <Select id="Schemetype" name="Schemetype" value={Input.Schemetype} required onChange={(e) => onChangeValue(e)} >
                                        <option>Select an option</option>
                                        {Schemetype.map(item => (
                                            Input.category && item.category.includes(Input.category) &&
                                            <option key={item.name} value={item.value}>{item.name}</option>
                                        ))}
                                    </Select>
                                </div>
                            </div>
                            <br />
                            <br />
                            {Input.Schemetype === "SellInPc" && Input.category == "Single" ? (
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
                                                    <Table.Row key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer">
                                                        <Table.Cell>
                                                            <Select
                                                                id="model"
                                                                name="model"
                                                                required
                                                                value={row.model}
                                                                onChange={(e) => handleSSInputChange(index, 'model', e.target.value)}
                                                            >
                                                                <option>Select an option</option>
                                                                {Model.map((Model, index) => (
                                                                    <option key={Model.ModelID} value={Model.ModelID}>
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
                                                                onChange={(e) => handleSSInputChange(index, 'payout', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <IoMdClose
                                                                size={24}
                                                                style={{ color: 'red', cursor: 'pointer' }}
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
                                        <Button style={{ backgroundColor: '#FF8A27' }} type="button" onClick={handleAddSSRow}>
                                            {"Add "}
                                        </Button>
                                    </div>

                                    <br />
                                </>
                            ) : null}

                            {Input.Schemetype === "SellInPc" && Input.category == "Multiple" ? (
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
                                                    <Table.Row key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer">
                                                        <Table.Cell>
                                                            <Select id="model" name="model" required value={row.model} onChange={(e) => handleSMInputChange(index, 'model', e.target.value)}>
                                                                <option>Select an option</option>
                                                                {ModelGroup.map((Model, index) => (
                                                                    <option key={Model.ModelGroupID} value={Model.ModelGroupID}>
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
                                                                onChange={(e) => handleSMInputChange(index, 'payout', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <IoMdClose
                                                                size={24}
                                                                style={{ color: 'red', cursor: 'pointer' }}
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
                                        <Button style={{ backgroundColor: '#FF8A27' }} type="button" onClick={handleAddSMRow}>
                                            {"Add "}
                                        </Button>
                                    </div>

                                    <br />

                                </>

                            ) : null}


                            {(Input.Schemetype === "Points" && Input.category == "Single") ? (
                                <>
                                    <div className="overflow-x-auto">
                                        <Table hoverable>
                                            <Table.Head>
                                                <Table.HeadCell>Model</Table.HeadCell>
                                                <Table.HeadCell>Point</Table.HeadCell>
                                                <Table.HeadCell>Delete</Table.HeadCell>
                                            </Table.Head>
                                            <Table.Body className="divide-y">
                                                {rows.map((row, index) => (
                                                    <Table.Row key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer">
                                                        <Table.Cell>
                                                            <Select id="model" name="model" required value={row.model} onChange={(e) => handleInputChange(index, 'model', e.target.value)}>
                                                                <option>Select an option</option>
                                                                {Model.map((Model, index) => (
                                                                    <option key={Model.ModelID} value={Model.ModelID}>
                                                                        {Model.Name}
                                                                    </option>
                                                                ))}
                                                            </Select>
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="points"
                                                                type="text"
                                                                required
                                                                value={row.points}
                                                                onChange={(e) => handleInputChange(index, 'points', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <IoMdClose
                                                                size={24}
                                                                style={{ color: 'red', cursor: 'pointer' }}
                                                                onClick={() => handleDeleteRow(index)}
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
                                        <Button style={{ backgroundColor: '#FF8A27' }} type="button" onClick={() => setshowsPSpayout(true)}>
                                            {"Get Payout Input "}
                                        </Button>{"  "}
                                        <Button style={{ backgroundColor: '#FF8A27' }} type="button" onClick={handleAddRow}>
                                            {"Add "}
                                        </Button>
                                    </div>

                                    <br />
                                    {showsPSpayout && Input.Schemetype === "Points" && Input.category == "Single" &&
                                        <div className="overflow-x-auto">
                                            <Table hoverable>
                                                <Table.Head>
                                                    <Table.HeadCell>Points</Table.HeadCell>
                                                    <Table.HeadCell>Payout</Table.HeadCell>
                                                    <Table.HeadCell>Delete</Table.HeadCell>
                                                </Table.Head>
                                                <Table.Body className="divide-y">
                                                    {cpsrows.map((row, index) => (
                                                        <Table.Row key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer">
                                                            <Table.Cell>
                                                                <TextInput
                                                                    name="cpoints"
                                                                    type="text"
                                                                    required
                                                                    value={row.cpoints}
                                                                    onChange={(e) => handleCPSInputChange(index, 'cpoints', e.target.value)}
                                                                />
                                                            </Table.Cell>
                                                            <Table.Cell>
                                                                <TextInput
                                                                    name="payout"
                                                                    type="text"
                                                                    required
                                                                    value={row.payout}
                                                                    onChange={(e) => handleCPSInputChange(index, 'payout', e.target.value)}
                                                                />
                                                            </Table.Cell>
                                                            <Table.Cell>
                                                                <IoMdClose
                                                                    size={24}
                                                                    style={{ color: 'red', cursor: 'pointer' }}
                                                                    onClick={() => handleDeleteCPSRow(index)}
                                                                />
                                                            </Table.Cell>
                                                        </Table.Row>
                                                    ))}
                                                </Table.Body>
                                            </Table>
                                            <br />
                                            <div className="flex justify-center gap-4">
                                                <Button style={{ backgroundColor: '#FF8A27' }} type="button" onClick={handleCPSAddRow}>
                                                    {"Add "}
                                                </Button>
                                            </div>

                                            <br />
                                        </div>
                                    }
                                </>

                            ) : null}


                            {(Input.Schemetype === "Points" && Input.category == "Multiple") ? (
                                <>
                                    <div className="overflow-x-auto">
                                        <Table hoverable>
                                            <Table.Head>
                                                <Table.HeadCell>Model Group</Table.HeadCell>
                                                <Table.HeadCell>Point</Table.HeadCell>
                                                <Table.HeadCell>Delete</Table.HeadCell>
                                            </Table.Head>
                                            <Table.Body className="divide-y">
                                                {PMrows.map((row, index) => (
                                                    <Table.Row key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer">
                                                        <Table.Cell>
                                                            <Select id="model" name="model" required value={row.model} onChange={(e) => handlePMInputChange(index, 'model', e.target.value)}>
                                                                <option>Select an option</option>
                                                                {ModelGroup.map((Model, index) => (
                                                                    <option key={Model.ModelGroupID} value={Model.ModelGroupID}>
                                                                        {Model.ModelGroupName}
                                                                    </option>
                                                                ))}
                                                            </Select>
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="points"
                                                                type="text"
                                                                required
                                                                value={row.points}
                                                                onChange={(e) => handlePMInputChange(index, 'points', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <IoMdClose
                                                                size={24}
                                                                style={{ color: 'red', cursor: 'pointer' }}
                                                                onClick={() => handleDeletePMRow(index)}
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
                                        <Button style={{ backgroundColor: '#FF8A27' }} type="button" onClick={() => setshowsPMpayout(true)}>
                                            {"Get Payout Input "}
                                        </Button>{"  "}
                                        <Button style={{ backgroundColor: '#FF8A27' }} type="button" onClick={handlePMAddRow}>
                                            {"Add "}
                                        </Button>
                                    </div>

                                    <br />
                                    {showsPMpayout && Input.Schemetype === "Points" && Input.category == "Multiple" &&
                                        <div className="overflow-x-auto">
                                            <Table hoverable>
                                                <Table.Head>
                                                    <Table.HeadCell>Points</Table.HeadCell>
                                                    <Table.HeadCell>Payout</Table.HeadCell>
                                                    <Table.HeadCell>Delete</Table.HeadCell>
                                                </Table.Head>
                                                <Table.Body className="divide-y">
                                                    {cpmrows.map((row, index) => (
                                                        <Table.Row key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer">
                                                            <Table.Cell>
                                                                <TextInput
                                                                    name="cpoints"
                                                                    type="text"
                                                                    required
                                                                    value={row.cpoints}
                                                                    onChange={(e) => handleCPMInputChange(index, 'cpoints', e.target.value)}
                                                                />
                                                            </Table.Cell>
                                                            <Table.Cell>
                                                                <TextInput
                                                                    name="payout"
                                                                    type="text"
                                                                    required
                                                                    value={row.payout}
                                                                    onChange={(e) => handleCPMInputChange(index, 'payout', e.target.value)}
                                                                />
                                                            </Table.Cell>
                                                            <Table.Cell>
                                                            <IoMdClose
                                                                size={24}
                                                                style={{ color: 'red', cursor: 'pointer' }}
                                                                onClick={() => handleDeleteCPMRow(index)}
                                                            />

                                                        </Table.Cell>
                                                        </Table.Row>
                                                    ))}
                                                </Table.Body>
                                            </Table>
                                            <br />
                                            <div className="flex justify-center gap-4">
                                                <Button style={{ backgroundColor: '#FF8A27' }} type="button" onClick={handleCPMAddRow}>
                                                    {"Add "}
                                                </Button>
                                            </div>

                                            <br />
                                        </div>
                                    }
                                </>

                            ) : null}


                            {(Input.Schemetype === "RangePcs" && Input.category == "Single") ? (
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
                                                {RSrows.map((row, index) => (
                                                    <Table.Row key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer">
                                                        <Table.Cell>
                                                            <Select id="model" name="model" required value={row.model} onChange={(e) => handleRSInputChange(index, 'model', e.target.value)}>
                                                                <option>Select an option</option>
                                                                {Model.map((Model, index) => (
                                                                    <option key={Model.ModelID} value={Model.ModelID}>
                                                                        {Model.Name}
                                                                    </option>
                                                                ))}
                                                            </Select>
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="rfrom"
                                                                type="text"
                                                                required
                                                                value={row.rfrom}
                                                                onChange={(e) => handleRSInputChange(index, 'rfrom', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="rto"
                                                                type="text"
                                                                required
                                                                value={row.rto}
                                                                onChange={(e) => handleRSInputChange(index, 'rto', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="payout"
                                                                type="text"
                                                                required
                                                                value={row.payout}
                                                                onChange={(e) => handleRSInputChange(index, 'payout', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <IoMdClose
                                                                size={24}
                                                                style={{ color: 'red', cursor: 'pointer' }}
                                                                onClick={() => handleDeleteRSRow(index)}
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
                                        <Button style={{ backgroundColor: '#FF8A27' }} type="button" onClick={handleAddRSRow}>
                                            {"Add "}
                                        </Button>
                                    </div>

                                    <br />
                                </>
                            ) : null}

                            {(Input.Schemetype === "RangePcs" && Input.category == "Multiple") ? (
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
                                                {RMrows.map((row, index) => (
                                                    <Table.Row key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer">
                                                        <Table.Cell>
                                                            <Select id="model" name="model" required value={row.model} onChange={(e) => handleRMInputChange(index, 'model', e.target.value)}>
                                                                <option>Select an option</option>
                                                                {ModelGroup.map((Model, index) => (
                                                                    <option key={Model.ModelGroupID} value={Model.ModelGroupID}>
                                                                        {Model.ModelGroupName}
                                                                    </option>
                                                                ))}
                                                            </Select>
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="rfrom"
                                                                type="text"
                                                                required
                                                                value={row.rfrom}
                                                                onChange={(e) => handleRMInputChange(index, 'rfrom', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="rto"
                                                                type="text"
                                                                required
                                                                value={row.rto}
                                                                onChange={(e) => handleRMInputChange(index, 'rto', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="payout"
                                                                type="text"
                                                                required
                                                                value={row.payout}
                                                                onChange={(e) => handleRMInputChange(index, 'payout', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <IoMdClose
                                                                size={24}
                                                                style={{ color: 'red', cursor: 'pointer' }}
                                                                onClick={() => handleDeleteRMRow(index)}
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
                                        <Button style={{ backgroundColor: '#FF8A27' }} type="button" onClick={handleAddRMRow}>
                                            {"Add "}
                                        </Button>
                                    </div>

                                    <br />
                                </>
                            ) : null}

                            {(Input.Schemetype === "RangeVolume" && Input.category == "All") ? (
                                <>
                                    <div className="overflow-x-auto">
                                        <Table hoverable>
                                            <Table.Head>
                                                <Table.HeadCell>Range From</Table.HeadCell>
                                                <Table.HeadCell>Range To</Table.HeadCell>
                                                <Table.HeadCell>Payout</Table.HeadCell>
                                                <Table.HeadCell>Delete</Table.HeadCell>
                                            </Table.Head>
                                            <Table.Body className="divide-y">
                                                {RVArows.map((row, index) => (
                                                    <Table.Row key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer">
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="rfrom"
                                                                type="text"
                                                                required
                                                                value={row.rfrom}
                                                                onChange={(e) => handleRVAInputChange(index, 'rfrom', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="rto"
                                                                type="text"
                                                                required
                                                                value={row.rto}
                                                                onChange={(e) => handleRVAInputChange(index, 'rto', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="payout"
                                                                type="text"
                                                                required
                                                                value={row.payout}
                                                                onChange={(e) => handleRVAInputChange(index, 'payout', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <IoMdClose
                                                                size={24}
                                                                style={{ color: 'red', cursor: 'pointer' }}
                                                                onClick={() => handleDeleteRVARow(index)}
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
                                        <Button style={{ backgroundColor: '#FF8A27' }} type="button" onClick={handleAddRVARow}>
                                            {"Add "}
                                        </Button>
                                    </div>

                                    <br />
                                </>

                            ) : null}

                            {(Input.Schemetype === "AddlOECOutlet" && Input.category == "All") ? (
                                <>
                                    <div className="overflow-x-auto">
                                        <Table hoverable>
                                            <Table.Head>
                                                <Table.HeadCell>Value</Table.HeadCell>
                                                <Table.HeadCell>Payout</Table.HeadCell>
                                                
                                            </Table.Head>
                                            <Table.Body className="divide-y">
                                                {AOOrows.map((row, index) => (
                                                    <Table.Row key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer">
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="value"
                                                                type="text"
                                                                required
                                                                value={row.value}
                                                                onChange={(e) => handleAOOInputChange(index, 'value', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="payout"
                                                                type="text"
                                                                required
                                                                value={row.payout}
                                                                onChange={(e) => handleAOOInputChange(index, 'payout', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                      
                                                    </Table.Row>
                                                ))}
                                            </Table.Body>
                                        </Table>
                                        <br />

                                    </div>


                                    {/* <br /> */}
                                    {/* <div className="flex justify-center gap-4">
                                        <Button style={{ backgroundColor: '#FF8A27' }} type="button" onClick={handleAddAOORow}>
                                            {"Add "}
                                        </Button>
                                    </div> */}

                                    <br />
                                </>

                            ) : null}

                            {(Input.Schemetype === "RangePcsWithPriceBand" && Input.category == "All") ? (
                                <>
                                    <div className="overflow-x-auto">
                                        <Table hoverable>
                                            <Table.Head>
                                                <Table.HeadCell>Price Band</Table.HeadCell>
                                                <Table.HeadCell>Range From</Table.HeadCell>
                                                <Table.HeadCell>Range To</Table.HeadCell>
                                                <Table.HeadCell>Payout</Table.HeadCell>
                                                <Table.HeadCell>Delete</Table.HeadCell>
                                            </Table.Head>
                                            <Table.Body className="divide-y">
                                                {PBArows.map((row, index) => (
                                                    <Table.Row key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer">
                                                        <Table.Cell>
                                                            <Select id="priceband" name="priceband" required value={row.priceband} onChange={(e) => handlePBAInputChange(index, 'priceband', e.target.value)}>
                                                                <option>Select an option</option>
                                                                {Priceband.map((PB, index) => (
                                                                    <option key={PB.PriceBandID} value={PB.PriceBandID}>
                                                                        {PB.PriceBandName} ({PB.PriceFrom}-{PB.PriceTo})
                                                                    </option>
                                                                ))}
                                                            </Select>
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="rfrom"
                                                                type="text"
                                                                required
                                                                value={row.rfrom}
                                                                onChange={(e) => handlePBAInputChange(index, 'rfrom', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="rto"
                                                                type="text"
                                                                required
                                                                value={row.rto}
                                                                onChange={(e) => handlePBAInputChange(index, 'rto', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="payout"
                                                                type="text"
                                                                required
                                                                value={row.payout}
                                                                onChange={(e) => handlePBAInputChange(index, 'payout', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <IoMdClose
                                                                size={24}
                                                                style={{ color: 'red', cursor: 'pointer' }}
                                                                onClick={() => handleDeletePBARow(index)}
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
                                        <Button style={{ backgroundColor: '#FF8A27' }} type="button" onClick={handleAddPBARow}>
                                            {"Add "}
                                        </Button>
                                    </div>

                                    <br />
                                </>

                            ) : null}

                            {(Input.Schemetype === "TargetBased" && Input.category == "Single") ? (
                                <>
                                    <div className="overflow-x-auto">
                                        <div className="flex  gap-4">
                                            <div className="w-1/4">
                                                {/* <div className="mb-2 block  ">
                                                    <Label htmlFor="password" value="Target Based Type" />
                                                </div> */}
                                                <Select id="payouttype" name="payouttype" value={TBT} required onChange={(e) => setTBT(e.target.value)} >
                                                    <option>Select an option</option>
                                                    <option value="WithEMI">With EMI</option>
                                                    <option value="WithoutEMI">With out EMI</option>
                                                    <option value="All">All</option>
                                                </Select>
                                            </div>
                                        </div>
                                        <br />
                                        <Table hoverable>
                                            <Table.Head>
                                                <Table.HeadCell>Model</Table.HeadCell>
                                                <Table.HeadCell>Target System</Table.HeadCell>
                                                <Table.HeadCell>Target Sales</Table.HeadCell>
                                                {/* <Table.HeadCell>Payout</Table.HeadCell> */}
                                                <Table.HeadCell>Delete</Table.HeadCell>
                                            </Table.Head>
                                            <Table.Body className="divide-y">
                                                {TBSrows.map((row, index) => (
                                                    <Table.Row key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer">
                                                        <Table.Cell>
                                                            <Select id="model" name="model" required value={row.model} onChange={(e) => handleTBSInputChange(index, 'model', e.target.value)}>
                                                                <option>Select an option</option>
                                                                {Model.map((Model, index) => (
                                                                    <option key={Model.ModelID} value={Model.ModelID}>
                                                                        {Model.Name}
                                                                    </option>
                                                                ))}
                                                            </Select>
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="TargetSystem"
                                                                type="text"
                                                                required
                                                                value={row.tsystem}
                                                                onChange={(e) => handleTBSInputChange(index, 'tsystem', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="TargetSales"
                                                                type="text"
                                                                required
                                                                value={row.tsales}
                                                                onChange={(e) => handleTBSInputChange(index, 'tsales', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        {/* <Table.Cell>
                                                            <TextInput
                                                                name="payout"
                                                                type="text"
                                                                required
                                                                value={row.payout}
                                                                onChange={(e) => handleTBSInputChange(index, 'payout', e.target.value)}
                                                            />
                                                        </Table.Cell> */}
                                                         <Table.Cell>
                                                            <IoMdClose
                                                                size={24}
                                                                style={{ color: 'red', cursor: 'pointer' }}
                                                                onClick={() => handleDeleteTBSRow(index)}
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
                                        <Button style={{ backgroundColor: '#FF8A27' }} type="button" onClick={handleAddTBSRow}>
                                            {"Add "}
                                        </Button>
                                    </div>

                                    <br />
                                </>

                            ) : null}

                            {(Input.Schemetype === "TargetBased" && Input.category == "Multiple") ? (
                                <>
                                    <div className="overflow-x-auto">
                                        <div className="flex  gap-4">
                                            <div className="w-1/4">
                                                {/* <div className="mb-2 block  ">
                                                    <Label htmlFor="password" value="Target Based Type" />
                                                </div> */}
                                                <Select id="payouttype" name="payouttype" value={TBT} required onChange={(e) => setTBT(e.target.value)} >
                                                    <option>Select an option</option>
                                                   
                                                    <option value="WithEMI">With EMI</option>
                                                    <option value="WithoutEMI">With out EMI</option>
                                                    <option value="All">All</option>
                                                </Select>
                                            </div>
                                        </div>
                                        <br />
                                        <Table hoverable>
                                            <Table.Head>
                                                <Table.HeadCell>Model Group</Table.HeadCell>
                                                <Table.HeadCell>Target System</Table.HeadCell>
                                                <Table.HeadCell>Target Sales</Table.HeadCell>
                                                {/* <Table.HeadCell>Payout</Table.HeadCell> */}
                                                <Table.HeadCell>Delete</Table.HeadCell>
                                            </Table.Head>
                                            <Table.Body className="divide-y">
                                                {TBMrows.map((row, index) => (
                                                    <Table.Row key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer">
                                                        <Table.Cell>
                                                            <Select id="model" name="model" required value={row.model} onChange={(e) => handleTBMInputChange(index, 'model', e.target.value)}>
                                                                <option>Select an option</option>
                                                                {ModelGroup.map((Model, index) => (
                                                                    <option key={Model.ModelGroupID} value={Model.ModelGroupID}>
                                                                        {Model.ModelGroupName}
                                                                    </option>
                                                                ))}
                                                            </Select>
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="TargetSystem"
                                                                type="text"
                                                                required
                                                                value={row.tsystem}
                                                                onChange={(e) => handleTBMInputChange(index, 'tsystem', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="TargetSales"
                                                                type="text"
                                                                required
                                                                value={row.tsales}
                                                                onChange={(e) => handleTBMInputChange(index, 'tsales', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        {/* <Table.Cell>
                                                            <TextInput
                                                                name="payout"
                                                                type="text"
                                                                required
                                                                value={row.payout}
                                                                onChange={(e) => handleTBMInputChange(index, 'payout', e.target.value)}
                                                            />
                                                        </Table.Cell> */}
                                                         <Table.Cell>
                                                            <IoMdClose
                                                                size={24}
                                                                style={{ color: 'red', cursor: 'pointer' }}
                                                                onClick={() => handleDeleteTBMRow(index)}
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
                                        <Button style={{ backgroundColor: '#FF8A27' }} type="button" onClick={handleAddTBMRow}>
                                            {"Add "}
                                        </Button>
                                    </div>

                                    <br />
                                </>

                            ) : null}

                            {(Input.Schemetype === "TargetRangeBased" && Input.category == "All") ? (
                                <>
                                    <div className="overflow-x-auto">
                                        <Table hoverable>
                                            <Table.Head>
                                                <Table.HeadCell>Target From</Table.HeadCell>
                                                <Table.HeadCell>Target To</Table.HeadCell>
                                                <Table.HeadCell>Payout</Table.HeadCell>
                                                <Table.HeadCell>Delete</Table.HeadCell>
                                            </Table.Head>
                                            <Table.Body className="divide-y">
                                                {TRBrows.map((row, index) => (
                                                    <Table.Row key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer">
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="trfrom"
                                                                type="text"
                                                                required
                                                                value={row.trfrom}
                                                                onChange={(e) => handleTRBInputChange(index, 'trfrom', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="trto"
                                                                type="text"
                                                                required
                                                                value={row.trto}
                                                                onChange={(e) => handleTRBInputChange(index, 'trto', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="payout"
                                                                type="text"
                                                                required
                                                                value={row.payout}
                                                                onChange={(e) => handleTRBInputChange(index, 'payout', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <IoMdClose
                                                                size={24}
                                                                style={{ color: 'red', cursor: 'pointer' }}
                                                                onClick={() => handleDeleteTRBRow(index)}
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
                                        <Button style={{ backgroundColor: '#FF8A27' }} type="button" onClick={handleAddTRBRow}>
                                            {"Add "}
                                        </Button>
                                    </div>

                                    <br />
                                </>

                            ) : null}

                            {(Input.Schemetype === "OECProductivity" && Input.category == "All") ? (
                                <>
                                    <div className="overflow-x-auto">
                                        <Table hoverable>
                                            <Table.Head>
                                                <Table.HeadCell>Prod From</Table.HeadCell>
                                                <Table.HeadCell>Prod To</Table.HeadCell>
                                                <Table.HeadCell>Payout</Table.HeadCell>
                                                <Table.HeadCell>Delete</Table.HeadCell>
                                            </Table.Head>
                                            <Table.Body className="divide-y">
                                                {OECrows.map((row, index) => (
                                                    <Table.Row key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer">
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="Pfrom"
                                                                type="text"
                                                                required
                                                                value={row.Pfrom}
                                                                onChange={(e) => handleOECInputChange(index, 'Pfrom', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="Pto"
                                                                type="text"
                                                                required
                                                                value={row.Pto}
                                                                onChange={(e) => handleOECInputChange(index, 'Pto', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="payout"
                                                                type="text"
                                                                required
                                                                value={row.payout}
                                                                onChange={(e) => handleOECInputChange(index, 'payout', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <IoMdClose
                                                                size={24}
                                                                style={{ color: 'red', cursor: 'pointer' }}
                                                                onClick={() => handleDeleteOECRow(index)}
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
                                        <Button style={{ backgroundColor: '#FF8A27' }} type="button" onClick={handleAddOECRow}>
                                            {"Add "}
                                        </Button>
                                    </div>

                                    <br />
                                </>

                            ) : null}

                            {(Input.Schemetype === "MOPFlat" && Input.category == "All") ? (
                                <>
                                    <div className="overflow-x-auto">
                                        <Table hoverable>
                                            <Table.Head>
                                                <Table.HeadCell>MOP From</Table.HeadCell>
                                                <Table.HeadCell>MOP To </Table.HeadCell>
                                                <Table.HeadCell>Payout</Table.HeadCell>
                                                <Table.HeadCell>Delete</Table.HeadCell>
                                            </Table.Head>
                                            <Table.Body className="divide-y">
                                                {MOPFrows.map((row, index) => (
                                                    <Table.Row key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800 cursor-pointer">

                                                        <Table.Cell>
                                                            <TextInput
                                                                name="mfrom"
                                                                type="text"
                                                                required
                                                                value={row.mfrom}
                                                                onChange={(e) => handleMOPFInputChange(index, 'mfrom', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="mto"
                                                                type="text"
                                                                required
                                                                value={row.mto}
                                                                onChange={(e) => handleMOPFInputChange(index, 'mto', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <TextInput
                                                                name="payout"
                                                                type="text"
                                                                required
                                                                value={row.payout}
                                                                onChange={(e) => handleMOPFInputChange(index, 'payout', e.target.value)}
                                                            />
                                                        </Table.Cell>
                                                        <Table.Cell>
                                                            <IoMdClose
                                                                size={24}
                                                                style={{ color: 'red', cursor: 'pointer' }}
                                                                onClick={() => handleDeleteMOPFRow(index)}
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
                                        <Button style={{ backgroundColor: '#FF8A27' }} type="button" onClick={handleAddMOPFRow}>
                                            {"Add "}
                                        </Button>
                                    </div>

                                    <br />
                                </>

                            ) : null}




                            <div className="flex justify-center gap-4">
                                <Button style={{ backgroundColor: '#FF8A27' }} type="button" onClick={() => addscheme()}>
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

export default Schemeupdate;
