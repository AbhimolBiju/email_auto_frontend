import React from "react";

function WorkflowRow({ item, onSelect }) {
  return (
    <tr
      className="border-b hover:bg-gray-100 cursor-pointer"
      onClick={() => onSelect(item)}
    >
      {/* ID */}
      <td className="p-2">{item.id}</td>

      {/* Name */}
      <td className="p-2 font-medium">{item.name}</td>

      {/* Source */}
      <td className="p-2 text-blue-600">
        {item.source}
      </td>

      {/* Responsible */}
      <td className="p-2">
        {item.responsible}
      </td>

      {/* Phone */}
      <td className="p-2">
        {item.phone}
      </td>

      {/* Stage */}
      <td className="p-2">
        <span className="px-2 py-1 rounded bg-gray-200 text-sm">
          {item.stage}
        </span>
      </td>
    </tr>
  );
}

export default WorkflowRow;