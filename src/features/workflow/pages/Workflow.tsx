
import { useState } from "react";
import WorkflowHeader from "../components/WorkflowHeader";
import WorkflowCards from "../components/WorkflowCards";
import DocumentReview from "../components/DocumentReview";


export default function Workflow() {
  const [filter, setFilter] = useState("7 days");

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <WorkflowHeader filter={filter} setFilter={setFilter} />
      <WorkflowCards />
      <DocumentReview />
    </div>
  );
}