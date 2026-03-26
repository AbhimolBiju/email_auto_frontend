
type Props = {
  filter: string;
  setFilter: (filter: string) => void;
};



export default function WorkflowHeader({ filter, setFilter }: Props) {
  const filters = ["7 days", "30 days", "90 days", "This Year"];

  return (
    <div className="mb-4">
      {/* Breadcrumb */}
      <p className="text-sm text-gray-500 mb-3">
        Home &gt; <span className="text-black font-medium">Workflow Tasks</span>
      </p>


      <h2 className="text-xl font-semibold">
        Document Review & OCR Validation
      </h2>
      <p className="text-gray-500 text-sm mb-4">
        Automated document extraction and validation with manual review queue
      </p>
      

      {/* Filter Buttons */}
      <div className="flex gap-3">
        {filters.map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`w-20 h-8 text-sm rounded-md border transition
              ${
                filter === item
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white text-indigo-600 border-indigo-300 hover:bg-indigo-50"
              }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
