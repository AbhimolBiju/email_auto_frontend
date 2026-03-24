

export function  WorkflowHeader({ setFilter }) {
  return (
    <div className="flex gap-2 mb-4">
      {["7 days", "30 days", "90 days", "This Year"].map((item) => (
        <button
          key={item}
          onClick={() => setFilter(item)}
          className="px-3 py-1 border rounded hover:bg-blue-500 hover:text-white"
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export default WorkflowHeader;