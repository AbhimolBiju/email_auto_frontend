import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout";
import Dashboard from "./pages/Dashboard";
import Clients from "./pages/Clients";
import Sales from "./pages/Sales";
import PageNotFound from "./pages/PageNotFound";
import { Workflow } from "./features/workflow/pages/Workflow";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="clients" element={<Clients />} />
          <Route path="sales" element={<Sales />} />
          <Route path="invoices" element={<PageNotFound />} />
          <Route path="payments" element={<PageNotFound />} />
          <Route path="projects" element={<PageNotFound />} />
          <Route path="tasks" element={<PageNotFound />} />
          <Route path="employees" element={<PageNotFound />} />
          <Route path="attendance" element={<PageNotFound />} />
          <Route path="reports" element={<PageNotFound />} />
          <Route path="analytics" element={<PageNotFound />} />
          <Route path="workflow" element={<Workflow/>} />
          <Route path="logout" element={<PageNotFound />} />
          {/* Lead Management submenu */}
          <Route path="leads" element={<PageNotFound />} />
          <Route path="deals" element={<PageNotFound />} />
          <Route path="renewal" element={<PageNotFound />} />
          <Route path="sales-reports" element={<PageNotFound />} />
          <Route path="calendar" element={<PageNotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
