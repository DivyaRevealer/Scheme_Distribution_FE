import { Routes, Route, HashRouter } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import IncentiveDashboard from "./pages/IncentiveDashboard";
import Sidebar from "./layout/Sidebar";
import Login from "./pages/Login";
import Createadmin from "./pages/Createadmin";
import Schemecreation from "./pages/Schemecreation";
import Modelgroup from "./pages/Modelgroup";
import Scheme from "./pages/Scheme";
import PriceBand from "./pages/PriceBand";
import Salaryband from "./pages/Salaryband";
import Schemeupdate from "./pages/Schemeupdate";
import Schemeclosure from "./pages/SchemeClosure";
import PayoutDetails from "./pages/PayoutDetails";
import DetailedSummary from "./pages/DetailedSummary";
import SchemePeriod from "./pages/SchemePeriod";
import Datebifurcation from "./pages/Datebifurcation";
import axios from "axios";
import Termsandconditions from "./pages/Termsandconditions";
import LogicalOperationForm from "./pages/evalution";
import Incentive from "./pages/Incentive";
import IncentiveClosure from "./pages/IncentiveClosure";
import Incentivecreation from "./pages/Incentivecreation";
import Incentivetermscondition from "./pages/Incentivetermsconditon";
import Payoutcalculation from "./pages/Payoutcalculation";
import PayoutView from "./pages/PayoutView";
import Payoutcaldisplay from "./pages/Payoutcaldisplay";
import Incentiveupdate from "./pages/Incentiveupdate";
import Payoutdetaildisplay from "./pages/Payoutdetaildisplay";
import IncentivePayoutcalculation from "./pages/IncentivePayoutcalculation";
import PayoutdetaildisplayIncentive from "./pages/PayoutdetaildisplayIncentive";
import Mapping from "./pages/Mapping";
function App() {
  return (
    <HashRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              {" "}
              <Login />{" "}
            </>
          }
        />
        <Route
          path="/dashboard"
          element={
            <>
              {" "}
              <Sidebar /> <Dashboard />{" "}
            </>
          }
        />
        <Route
          path="/mapping"
          element={
            <>
              {" "}
              <Sidebar /> <Mapping />{" "}
            </>
          }
        />
        <Route
          path="/incentivedashboard"
          element={
            <>
              {" "}
              <Sidebar /> <IncentiveDashboard />{" "}
            </>
          }
        />
        <Route
          path="/mapping"
          element={
            <>
              {" "}
              <Sidebar /> <Mapping />{" "}
            </>
          }
        />
        <Route
          path="/createadmin"
          element={
            <>
              {" "}
              <Sidebar /> <Createadmin />{" "}
            </>
          }
        />
        <Route
          path="/schemecreation"
          element={
            <>
              {" "}
              <Sidebar /> <Schemecreation />{" "}
            </>
          }
        />
        <Route
          path="/schemeclosure"
          element={
            <>
              <Sidebar /> <Schemeclosure />{" "}
            </>
          }
        />
        <Route
          path="/schemeupdate"
          element={
            <>
              {" "}
              <Sidebar /> <Schemeupdate />{" "}
            </>
          }
        />
        <Route
          path="/scheme"
          element={
            <>
              {" "}
              <Sidebar /> <Scheme />{" "}
            </>
          }
        />
        <Route
          path="/modelgroup"
          element={
            <>
              {" "}
              <Sidebar /> <Modelgroup />{" "}
            </>
          }
        />
        <Route
          path="/priceBand"
          element={
            <>
              {" "}
              <Sidebar /> <PriceBand />{" "}
            </>
          }
        />
        <Route
          path="/payoutdetails"
          element={
            <>
              {" "}
              <Sidebar /> <PayoutDetails />{" "}
            </>
          }
        />
        <Route
          path="/payoutcalculation"
          element={
            <>
              {" "}
              <Sidebar /> <Payoutcalculation />{" "}
            </>
          }
        />
        <Route
          path="/payoutcaldisplay"
          element={
            <>
              {" "}
              <Sidebar /> <Payoutcaldisplay />{" "}
            </>
          }
        />
        <Route
          path="/payoutdetaildisplay"
          element={
            <>
              {" "}
              <Sidebar /> <Payoutdetaildisplay />{" "}
            </>
          }
        />
         <Route
          path="/PayoutdetaildisplayIncentive"
          element={
            <>
              {" "}
              <Sidebar /> < PayoutdetaildisplayIncentive />{" "}
            </>
          }
        />
        <Route
          path="/detailedsummary"
          element={
            <>
              {" "}
              <Sidebar /> <DetailedSummary />{" "}
            </>
          }
        />
        <Route
          path="/SchemePeriod"
          element={
            <>
              {" "}
              <Sidebar /> <SchemePeriod />{" "}
            </>
          }
        />
        <Route
          path="/Datebifurcation"
          element={
            <>
              {" "}
              <Sidebar /> <Datebifurcation />{" "}
            </>
          }
        />
        <Route
          path="/termsandconditions"
          element={
            <>
              {" "}
              <Sidebar /> <Termsandconditions />{" "}
            </>
          }
        />
        <Route
          path="/Incentive"
          element={
            <>
              {" "}
              <Sidebar /> <Incentive />{" "}
            </>
          }
        />
        <Route
          path="/IncentiveClosure"
          element={
            <>
              {" "}
              <Sidebar /> <IncentiveClosure />{" "}
            </>
          }
        />
         <Route
          path="/IncentivePayoutcalculation"
          element={
            <>
              {" "}
              <Sidebar /> <IncentivePayoutcalculation />{" "}
            </>
          }
        />
        <Route
          path="/Incentivecreation"
          element={
            <>
              {" "}
              <Sidebar /> <Incentivecreation />{" "}
            </>
          }
        />
        <Route
          path="/IncentiveTermscondition"
          element={
            <>
              {" "}
              <Sidebar /> <Incentivetermscondition />{" "}
            </>
          }
        />
        <Route
          path="/Incentiveupdate"
          element={
            <>
              {" "}
              <Sidebar /> <Incentiveupdate />{" "}
            </>
          }
        />
        <Route
          path="/Salaryband"
          element={
            <>
              {" "}
              <Sidebar /> <Salaryband />{" "}
            </>
          }
        />
        <Route
          path="/PayoutView"
          element={
            <>
              {" "}
              <Sidebar /> <PayoutView />{" "}
            </>
          }
        />
        {/* <Route path="/evalution" element={<> <LogicalOperationForm />   </>} /> */}
      </Routes>
    </HashRouter>
  );
}

// axios.defaults.baseURL = "http://192.168.2.180:5000";
// axios.defaults.baseURL = "http://27.54.165.90:5000"; //deployment
axios.defaults.baseURL = "http://127.0.0.1:5000";
//axios.defaults.baseURL = "http://127.0.0.1:5004";
// axios.defaults.baseURL = "https://dceconnect.in/oppo_crm_api_prod";
// axios.defaults.baseURL = "https://dceconnect.in/oppo_crm_api";

export default App;
