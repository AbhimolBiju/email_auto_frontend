import React from "react";

const LeadSource = () => {
  return (
    <div>
      <div className="bg-white rounded-lg shadow p-4">
        <div
          className="bg-deal-2 text-white h-[40px] px-6 rounded-2xl pr-10 flex items-center text-sm font-medium"
          style={{
            clipPath:
              "polygon(0 0, calc(100% - 20px) 0, 100% 50%, calc(100% - 20px) 100%, 0 100%)",
            borderRadius: "12px 0 0 12px",
          }}
        >
          Potential Customer (49)
        </div>

        <h2 className="text-center">0</h2>
        <div className="mb-3">
          <button className="w-full bg-[var(--color-primary-blue-2)] text-white py-2 rounded-lg font-medium shadow-sm hover:opacity-90 transition">
            + Quick Deal
          </button>
        </div>

        <div className="mb-3">
          <div className="bg-gray-100 rounded-xl shadow-md border-l-4 border-red-700 p-4 relative">
            {/* Top Right Count */}
            <div className="absolute top-3 right-3 bg-gray-300 text-gray-600 text-sm px-2 py-0.5 rounded-full">
              0
            </div>

            {/* Title */}
            <h3 className="text-[var(--color-primary-blue-2)] font-semibold text-lg leading-snug">
              Website Enquiry <br />
              "Quick Enquiry Form - Health Insurance"
            </h3>

            {/* Sub Info */}
            <p className="text-gray-500 mt-2 text-sm">0</p>
            <p className="text-gray-700 font-semibold">Binoy</p>
            <p className="text-gray-400 text-sm">yesterday, 2:33 pm</p>

            {/* ID */}
            <div className="mt-3">
              <p className="text-gray-400 text-sm">ID</p>
              <p className="font-semibold text-gray-800">83706</p>
            </div>

            {/* Responsible Person */}
            <div className="mt-3">
              <p className="text-gray-400 text-sm">Responsible Person</p>
              <div className="flex items-center gap-2 mt-1">
                <img
                  src="https://i.pravatar.cc/40"
                  alt="avatar"
                  className="w-8 h-8 rounded-full"
                />
                <span className="text-[var(--color-deal-2)] font-semibold">
                  Jibin Joseph
                </span>
              </div>
            </div>

            {/* Source */}
            <div className="mt-3">
              <p className="text-gray-400 text-sm">Source</p>
              <p className="font-semibold text-gray-800">Website Enquiry New</p>
            </div>

            {/* Modified */}
            <div className="mt-3">
              <p className="text-gray-400 text-sm">Modified on</p>
              <p className="font-semibold text-gray-800">
                01/03/2026 10:30:57 am
              </p>
            </div>

            {/* Activity */}
            <div className="mt-3 text-gray-500 font-medium">+ Activity</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadSource;
