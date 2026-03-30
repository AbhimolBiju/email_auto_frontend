import { useState } from "react";
import type { DocumentRecord } from "../types/types";
import { ReviewDetailView } from "../components/ReviewDetailView";
import { DocumentListView } from "../components/DocumentListView";

export default function DocumenttReview() {
  const [currentPage, setCurrentPage] = useState<"list" | "review">("list");
  const [selectedDoc, setSelectedDoc] = useState<DocumentRecord | null>(null);

  const handleActionClick = (doc: DocumentRecord) => {
    setSelectedDoc(doc);
    setCurrentPage("review");
  };

  const handleBack = () => {
    setCurrentPage("list");
    setSelectedDoc(null);
  };

  return (
    <>
      {currentPage === "review" ? (
        <ReviewDetailView selectedDoc={selectedDoc} onBack={handleBack} />
      ) : (
        <DocumentListView onActionClick={handleActionClick} />
      )}
    </>
  );
}
