import DocumentTable from "./DocumentTable";
import type { DocumentType } from "./DocumentReview";

type Props = {
  activeTab: string;
  onView: (doc: DocumentType) => void;
};

export default function AccordionContent({ activeTab, onView }: Props) {
  const getFilter = (): "all" | "pending" | "verified" | "rejected" | "low" => {
    switch (activeTab) {
      case "Pending Review":
        return "pending";
      case "Low-Confidence":
        return "low";
      case "Verified":
        return "verified";
      case "Rejected":
        return "rejected";
      default:
        return "all";
    }
  };

  return (
    <div className="border rounded-lg p-3 bg-gray-50">
      <DocumentTable onView={onView} filter={getFilter()} />
    </div>
  );
}