import type { DocumentType } from "./DocumentReview";

type Props = {
  onView: (doc: DocumentType) => void;
  filter: "all" | "pending" | "verified" | "rejected" | "low";
};

export default function DocumentTable({ onView, filter }: Props) {
  const data: DocumentType[] = [
    { id: "DOC-0001", name: "Saud", type: "Trade License", product: "Medical", confidence: 98, status: "verified" },
    { id: "DOC-0002", name: "Imran", type: "MOL", product: "Medical", confidence: 72, status: "low" },
    { id: "DOC-0003", name: "Mustafa", type: "ID", product: "Medical", confidence: 95, status: "verified" },
    { id: "DOC-0004", name: "Manish", type: "Fleet", product: "Motor", confidence: 88, status: "pending" },
    { id: "DOC-0005", name: "Imran", type: "MOL", product: "Medical", confidence: 65, status: "rejected" },
  ];

  const filteredData =
    filter === "all"
      ? data
      : data.filter((item) => item.status === filter);

  return (
    <table className="w-full text-sm">
      <thead className="bg-indigo-900 text-white">
        <tr>
          <th className="p-2">Document ID</th>
          <th>Name</th>
          <th>Type</th>
          <th>Product</th>
          <th>Confidence</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {filteredData.map((row, i) => (
          <tr key={i} className="border-b hover:bg-gray-50">
            <td className="p-2">{row.id}</td>
            <td>{row.name}</td>
            <td>{row.type}</td>
            <td>{row.product}</td>
            <td>{row.confidence}%</td>
            <td className="capitalize">{row.status}</td>
            <td>
              <button onClick={() => onView(row)}>👁</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}