import { useState } from "react";
import DocumentCards from "./DocumentCards";
import ViewModal from "./ViewModal";
import AccordionContent from "./AccordionContent";

export type DocumentType = {
  id: string;
  name: string;
  type: string;
  product: string;
  confidence: number;
  status: "verified" | "pending" | "rejected" | "low";
};

export default function DocumentReview() {
  const [activeTab, setActiveTab] = useState<string>("All Documents");
  const [selectedDoc, setSelectedDoc] = useState<DocumentType | null>(null);

  const tabs: string[] = [
    "All Documents",
    "Pending Review",
    "Low-Confidence",
    "Verified",
    "Rejected",
  ];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Header */}
      {/* <h2 className="text-xl font-semibold">
        Document Review & OCR Validation
      </h2>
      <p className="text-gray-500 text-sm mb-4">
        Automated document extraction and validation with manual review queue
      </p> */}

      {/* Cards */}
      <DocumentCards />

      {/* Queue Section */}
      <div className="bg-white rounded-xl p-4 mt-6 shadow-sm">
        <h3 className="mb-3 font-medium">Document Queue</h3>

        {/* Tabs */}
        <div className="flex gap-2 mb-4 bg-indigo-100 p-1 rounded-lg w-fit">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1 text-sm rounded-md transition-all ${
                activeTab === tab
                  ? "bg-indigo-600 text-white shadow"
                  : "text-indigo-600 hover:bg-indigo-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <AccordionContent
          activeTab={activeTab}
          onView={setSelectedDoc}
        />
      </div>

      {/* Modal */}
      {selectedDoc && (
        <ViewModal
          data={selectedDoc}
          onClose={() => setSelectedDoc(null)}
        />
      )}
    </div>
  );
}