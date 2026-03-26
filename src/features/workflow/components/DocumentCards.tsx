export default function DocumentCards() {
  const cards = [
    { title: "Total Documents", count: 6 },
    { title: "Verified", count: 6 },
    { title: "Pending Review", count: 4 },
    { title: "Rejected", count: 2 },
  ];

  return (
    <div className="grid grid-cols-4 gap-4">
      {/* {cards.map((card, i) => (
        <div key={i} className="bg-white p-4 rounded-xl shadow-sm text-center">
          <p className="text-gray-500 text-sm">{card.title}</p>
          <h2 className="text-xl font-semibold">{card.count}</h2>
        </div>
      ))} */}
    </div>
  );
}