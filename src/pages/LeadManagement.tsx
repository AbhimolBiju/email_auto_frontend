import { Outlet } from "react-router-dom";

export default function LeadManagement() {
  return (
    <div className="page-container">
      <h1>Lead Management</h1>
      <Outlet />
    </div>
  );
}
