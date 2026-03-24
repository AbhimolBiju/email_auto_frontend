
import WorkflowRow from "./WorkflowRow";

function WorkflowTable({ data, onSelect }) {
  return (
    <table className="w-full border bg-white rounded shadow">
      <thead className="bg-gray-200">
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Source</th>
          <th>Responsible</th>
          <th>Phone</th>
          <th>Stage</th>
        </tr>
      </thead>

      <tbody>
        {data.map((item) => (
          <WorkflowRow
            key={item.id}
            item={item}
            onSelect={onSelect}
          />
        ))}
      </tbody>
    </table>
  );
}

export default WorkflowTable;