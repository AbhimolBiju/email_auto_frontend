import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout";
import PageNotFound from "./pages/PageNotFound";
// import { Workflow } from "./features/workflow/pages/Workflow";

import LeadEnquiry from "./features/leadEnquiry/pages/LeadEnquiry";
import LeadDashboard from "./features/dashboard/pages/LeadDashboard";
import GmDashboard from "./features/dashboard/pages/GmDashboard";
import Deals from "./features/deals/pages/Deals";
import DocumentReview from "./features/documentReview/pages/DocumentReview";

import DealsProgress from "./features/deals/pages/DealsProgress";
// import GridCard from "./features/workflow/components/GridCard";

import Billing from "./features/billing/pages/billing";
import PolicyIssue from "./features/policy/pages/PolicyIssue";
import Quotation from "./features/quotation/pages/quotation";
import { ComparisonTablePage } from "./features/quotation/pages/ComparisonTablePage";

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
          <Route path="projects" element={<DocumentReview />} />
          <Route path="gm-dashboard" element={<GmDashboard />} />

          <Route path="employees" element={<PageNotFound />} />
          <Route path="attendance" element={<PageNotFound />} />
          <Route path="billing" element={<Billing />} />
          <Route path="reports" element={<PageNotFound />} />
          <Route path="analytics" element={<PageNotFound />} />
          {/* <Route path="workflow" element={<Workflow/>} /> */}
          <Route path="logout" element={<PageNotFound />} />
          {/* Lead Management submenu */}
          <Route path="leads" element={<LeadEnquiry />} />
          <Route path="deals" element={<Deals />} />
          <Route path="document-review" element={<DocumentReview />} />
          <Route path="renewal" element={<PageNotFound />} />
          <Route path="sales-reports" element={<PageNotFound />} />
          <Route path="calendar" element={<PageNotFound />} />
          {/* <Route path="GridCard" element={<GridCard />} /> */}

          <Route path="deals-progress" element={<DealsProgress />} />
          <Route path="quotations" element={<Quotation />} />
          <Route path="policy" element={<PolicyIssue />} />
          <Route path="tasks" element={<ComparisonTablePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
