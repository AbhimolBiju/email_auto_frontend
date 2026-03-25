// import { DocumentType } from "./DocumentReview";
import type { DocumentType } from "./DocumentReview";

type Props = {
  data: DocumentType;
  onClose: () => void;
};

export default function ViewModal({ data, onClose }: Props) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center">
      <div className="bg-white rounded-lg w-96 p-5 shadow-lg">
        <h2 className="text-lg font-semibold mb-3">Document Details</h2>

        <p><b>ID:</b> {data.id}</p>
        <p><b>Name:</b> {data.name}</p>
        <p><b>Type:</b> {data.type}</p>
        <p><b>Product:</b> {data.product}</p>
        <p><b>Confidence:</b> {data.confidence}%</p>
        <p><b>Status:</b> {data.status}</p>

        <button
          onClick={onClose}
          className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded"
        >
          Close
        </button>
      </div>
    </div>
  );
}