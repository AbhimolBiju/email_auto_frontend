import type { Card } from "../types";

const LeadSource = ({ card }: { card: Card }) => {
  return (
    <div className="w-full h-full p-2">
      <div className="bg-slate-50 rounded-xl shadow-sm border border-gray-200 p-3 h-full flex flex-col">
        {/* Header Ribbon */}
        <div
          className={`${card.colorClass} text-white h-[40px] px-4 flex items-center text-sm font-bold mb-4`}
          style={{
            clipPath:
              "polygon(0 0, calc(100% - 15px) 0, 100% 50%, calc(100% - 15px) 100%, 0 100%)",
            borderRadius: "8px 0 0 8px",
          }}
        >
          {card.category} ({card.count})
        </div>

        <h2 className="text-center text-3xl font-light text-gray-600 mb-2 truncate">
          {card.value}
        </h2>

        <button className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium mb-4 hover:bg-indigo-700 transition">
          + Quick Deal
        </button>

        {/* Inner Content Card */}
        <div className="bg-white rounded-xl shadow-md border-l-4 border-red-600 p-4 relative flex-1 overflow-y-auto">
          <div className="absolute top-3 right-3 bg-gray-200 text-gray-500 text-xs px-2 py-0.5 rounded-full">
            0
          </div>

          <h3 className="text-indigo-800 font-bold text-sm leading-tight mb-2 line-clamp-2">
            {card.title}
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <p className="text-gray-400">Customer</p>
              <p className="font-semibold text-gray-800 truncate">Binoy</p>
              <p className="text-gray-400 italic">yesterday, 2:33 pm</p>
            </div>

            <div>
              <p className="text-gray-400">ID</p>
              <p className="font-semibold text-gray-800">{card.id}</p>
            </div>

            <div>
              <p className="text-gray-400">Responsible Person</p>
              <div className="flex items-center gap-2 mt-1">
                <img
                  src={card.responsiblePerson?.avatar}
                  alt="avatar"
                  className="w-6 h-6 rounded-full"
                />
                <span className="text-indigo-600 font-bold truncate">
                  {card.responsiblePerson?.name}
                </span>
              </div>
            </div>

            <div>
              <p className="text-gray-400">Source</p>
              <p className="font-semibold text-gray-800 truncate">
                {card.source}
              </p>
            </div>

            <div>
              <p className="text-gray-400">Modified on</p>
              <p className="font-semibold text-gray-800 truncate">
                {card.modifiedDate}
              </p>
            </div>

            <div className="pt-2 text-gray-400 font-bold cursor-pointer hover:text-gray-600">
              + Activity
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadSource;
