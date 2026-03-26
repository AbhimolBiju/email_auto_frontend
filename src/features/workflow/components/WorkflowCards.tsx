


import {
  ClipboardList,
  Clock,
  User,
  CheckCircle,
} from "lucide-react";

export default function WorkflowCards() {
  const cards = [
    {
      title: "Total Documents",
      count: 6,
      icon: <ClipboardList className="text-indigo-500" />,
    },
    {
      title: "Verified",
      count: 4,
      icon: <User className="text-orange-500" />,
    },
    {
      title: "Pending Review",
      count: 2,
      icon: <Clock className="text-orange-500" />,
    },
    {
      title: "Rejected",
      count: 6,
      icon: <CheckCircle className="text-green-500" />,
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-4 mb-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow-sm border p-4 flex items-center gap-4"
        >
          <div className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-lg">
            {card.icon}
          </div>

          <div>
            <p className="text-gray-500 text-sm">{card.title}</p>
            <h2 className="text-xl font-semibold">{card.count}</h2>
          </div>
        </div>
      ))}
    </div>
  );
}