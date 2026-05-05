import "./App.css";
import { Routes, Route } from "react-router-dom";
import { Suspense } from "react";

import AdminLayout from "./layouts/AdminLayout";
import PageNotFound from "./pages/PageNotFound";

import Deals from "./features/deals/pages/Deals";
import DocumentReview from "./features/documentReview/pages/DocumentReview";
import DealsProgress from "./features/deals/pages/DealsProgress";
import Billing from "./features/billing/pages/billing";
import Quotation from "./features/quotation/pages/quotation";

import InvoicePage from "./features/billing/pages/InvoicePage";
import CorporateInvoicePage from "./features/billing/pages/CorporateInvoicePage";
import LeadsPage from "./features/leads/pages/LeadsPage";
import LeadDetails from "./features/leads/pages/LeadDetails";
import { ErrorBoundary } from "react-error-boundary";
import GlobalErrorPage from "./pages/errors/GlobalErrorPage";
import GlobalLoader from "./pages/GlobalLoader";
import LoginPage from "./features/auth/LoginPage";
import ProtectedRoute from "./features/auth/ProtectedRoute";
import CreateLead from "./features/leads/pages/CreateLead";
import GmDashboard from "./features/dashboard/pages/GmDashboard";
import Workflow from "./features/workflow/pages/Workflow";
import PolicyIssue from "./features/policy/pages/PolicyIssue";
import { DealForm } from "./features/deals/pages/DealForm";
import { PolicyOrchestratorContent } from "./features/policy/pages/PolicyOrchestratorContent";
import { ComparisonTablePage } from "./features/quotation/pages/ComparisonTablePage";
import CreateRole from "./features/users/pages/CreateRole";

import { UserManagementPage } from "./features/users/pages/UserManagementPage";
import ListUsers from "./features/users/pages/ListUsers";

function App() {
  return (
    <ErrorBoundary fallback={<GlobalErrorPage />}>
      <Suspense fallback={<GlobalLoader />}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route index element={<GmDashboard />} />
              <Route path="clients" element={<PageNotFound />} />
              <Route path="sales" element={<PageNotFound />} />
              <Route path="invoices" element={<PageNotFound />} />
              <Route path="payments" element={<PageNotFound />} />
              <Route path="projects" element={<DocumentReview />} />

              <Route path="employees" element={<InvoicePage />} />
              <Route path="attendance" element={<PageNotFound />} />
              <Route path="billing" element={<Billing />} />
              <Route path="reports" element={<PageNotFound />} />
              <Route path="analytics" element={<PageNotFound />} />
              <Route path="workflow" element={<Workflow />} />
              <Route path="logout" element={<PageNotFound />} />

              {/* Lead Management submenu */}
              <Route path="leads" element={<LeadsPage />} />
              <Route path="deals" element={<Deals />} />
              <Route path="deal-form" element={<DealForm />} />
              <Route path="document-review" element={<DocumentReview />} />
              <Route path="renewal" element={<PageNotFound />} />
              <Route path="sales-reports" element={<PageNotFound />} />
              <Route path="calendar" element={<PageNotFound />} />

              {/* Lead Management submenu */}
              <Route path="leads" element={<LeadsPage />} />
              <Route path="create-lead" element={<CreateLead />} />
              <Route path="/leads/:id" element={<LeadDetails />} />

              <Route path="/policy" element={<PolicyIssue />} />
              <Route
                path="policy-info"
                element={<PolicyOrchestratorContent />}
              />
              <Route path="deals" element={<Deals />} />
              <Route path="document-review" element={<DocumentReview />} />
              <Route path="renewal" element={<PageNotFound />} />
              <Route path="sales-reports" element={<PageNotFound />} />
              <Route path="calendar" element={<PageNotFound />} />
              <Route
                path="deals-progress/:dealId"
                element={<DealsProgress />}
              />
              <Route path="quotations" element={<Quotation />} />
              <Route path="tasks" element={<ComparisonTablePage />} />

              <Route path="invoice-page" element={<InvoicePage />} />
              <Route
                path="invoice-page/corporate"
                element={<CorporateInvoicePage />}
              />
              <Route path="create-role" element={<CreateRole />} />
              <Route path="user-management" element={<UserManagementPage />} />
              <Route path="list-users" element={<ListUsers />} />

            </Route>

            {/* <Route path="create-role" element={<CreateRole />} /> */}
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}

export default App;
