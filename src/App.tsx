import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout";
import PageNotFound from "./pages/PageNotFound";
import { Workflow } from "./features/workflow/pages/Workflow";

import LeadEnquiry from "./features/leadEnquiry/pages/LeadEnquiry";
import LeadDashboard from "./features/dashboard/pages/LeadDashboard";
import Deals from "./features/deals/pages/Deals";
import DealsProgress from "./features/deals/pages/DealsProgress";
// import GridCard from "./features/workflow/components/GridCard";
 
import Billing from "./features/billing/pages/billing";
import Report from "./features/billing/pages/Report";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AdminLayout />}>
          <Route index element={<LeadDashboard />} />
          <Route path="clients" element={<PageNotFound />} />
          <Route path="sales" element={<PageNotFound />} />
          <Route path="invoices" element={<PageNotFound />} />
          <Route path="payments" element={<PageNotFound />} />
          <Route path="projects" element={<PageNotFound />} />
          <Route path="tasks" element={<PageNotFound />} />
          <Route path="employees" element={<PageNotFound />} />
          <Route path="attendance" element={<PageNotFound />} />
          <Route path="reports" element={<Report />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
