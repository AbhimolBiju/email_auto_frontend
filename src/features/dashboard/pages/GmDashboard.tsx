import { useEffect, useMemo, useState, type FC } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import {
  ChevronDown,
  DollarSign,
  FileText,
  RefreshCcw,
  Shuffle,
  Users,
  Briefcase,
  Clock,
  ClipboardList,
} from "lucide-react";
import { apiClient } from "@/lib/apiClient";
import type { ApiEnvelope } from "@/lib/apiEnvelope";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
);

// --- Mock Components for StatCard ---
type StatCardData = {
  id: string;
  title: string;
  value: string;
  trend: number;
  label: string;
  icon: React.ElementType;
};

const StatCard = ({ data }: { data: StatCardData }) => {
  const Icon = data.icon;
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:shadow-md">
      <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-[#6C66D2]">
        <Icon size={20} />
      </div>
      <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
        {data.title}
      </h3>
      <div className="mt-1 flex items-baseline gap-2">
        <span className="text-xl font-bold text-slate-900">{data.value}</span>
        <span
          className={`text-[10px] font-bold ${
            data.trend > 0 ? "text-emerald-500" : "text-rose-500"
          }`}
        >
          {data.trend > 0 ? "+" : ""}
          {data.trend}%
        </span>
      </div>
    </div>
  );
};

const timeTabs = ["7 days", "30 days", "90 days", "180 days", "This Year"];

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const funnelStages = ["Leads", "Documents", "Quotes", "Accepted", "Issued"];

const GmDashboard: FC = () => {
  const [activeTab, setActiveTab] = useState("180 days");

  // State for Dropdowns
  const [selectedSalesProduct, setSelectedSalesProduct] = useState(
    "Property & Casuality",
  );
  const [selectedDept, setSelectedDept] = useState("Property & Casuality");
  const [showSalesProductDropdown, setShowSalesProductDropdown] =
    useState(false);
  const [showDeptDropdown, setShowDeptDropdown] = useState(false);

  const baseStats = useMemo(
    () => [
      {
        id: "1",
        title: "Active Leads",
        value: "3.2k",
        trend: 12,
        label: "vs last week",
        icon: Users,
      },
      {
        id: "2",
        title: "Active Deals",
        value: "845",
        trend: 6,
        label: "vs last week",
        icon: Briefcase,
      },
      {
        id: "3",
        title: "Pending Quotations",
        value: "425",
        trend: -2,
        label: "vs last week",
        icon: ClipboardList,
      },
      {
        id: "4",
        title: "Pending Tasks",
        value: "221",
        trend: -3,
        label: "vs last week",
        icon: Clock,
      },
      {
        id: "5",
        title: "Policies Issued",
        value: "23k",
        trend: 8,
        label: "vs last week",
        icon: FileText,
      },
      {
        id: "6",
        title: "Conversion Ratio",
        value: "4:1",
        trend: 2,
        label: "vs last week",
        icon: Shuffle,
      },
      {
        id: "7",
        title: "Revenue",
        value: "AED 3.2k",
        trend: 9,
        label: "vs last week",
        icon: DollarSign,
      },
      {
        id: "8",
        title: "Pending Renewals",
        value: "0.5k",
        trend: 1,
        label: "vs last week",
        icon: RefreshCcw,
      },
    ],
    [],
  );

  const [stats, setStats] = useState(baseStats);

  useEffect(() => {
    const days =
      activeTab === "7 days"
        ? 7
        : activeTab === "30 days"
          ? 30
          : activeTab === "90 days"
            ? 90
            : activeTab === "180 days"
              ? 180
              : 365;

    const iconById = {
      "1": Users,
      "2": Briefcase,
      "3": ClipboardList,
      "4": Clock,
      "5": FileText,
      "6": Shuffle,
      "7": DollarSign,
      "8": RefreshCcw,
    } as const;

    let cancelled = false;
    (async () => {
      try {
        const { data } = await apiClient.get<
          ApiEnvelope<{ cards: Array<Record<string, unknown>>; days: number }>
        >("/api/dashboard/stats/", { params: { days } });

        if (!data.success) {
          console.warn("Dashboard stats API returned success=false");
          return;
        }
        const cards = data.data?.cards ?? [];
        console.log("Dashboard stats loaded:", cards);

        const next = cards
          .map((c) => {
            const id = String(c.id ?? "");
            const title = String(c.title ?? "");
            const value = String(c.value ?? "");
            const trendRaw = c.trend;
            const trend =
              typeof trendRaw === "number"
                ? trendRaw
                : Number.isFinite(Number(trendRaw))
                  ? Number(trendRaw)
                  : 0;
            const label = String(c.label ?? "");
            const icon = iconById[id as keyof typeof iconById] ?? Users;
            return { id, title, value, trend, label, icon };
          })
          .filter((c) => c.id);

        if (!cancelled && next.length) setStats(next);
      } catch (error) {
        console.error("Dashboard stats fetch failed:", error);
        // Keep base stats on API error
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [activeTab]);

  // --- Product Mix Logic (Static as per original code) ---
  const productMixData = {
    labels: [
      "Fleet Motor",
      "Group Medical",
      "Individual Motor",
      "Individual Medical",
    ],
    datasets: [
      {
        data: [12, 28, 25, 35],
        backgroundColor: ["#fabb05", "#584FF7", "#4f46e5", "#10b981"],
        hoverBackgroundColor: ["#fabb05", "#584FF7", "#4f46e5", "#10b981"],
        borderWidth: 0,
      },
    ],
  };

  const productMixOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "75%",
    plugins: {
      legend: { display: false },
      tooltip: {
        enabled: true,
        backgroundColor: "rgba(15,23,42,0.95)",
        titleColor: "#fff",
        bodyColor: "#f8fafc",
      },
    },
  } as const;

  // --- Sales Trend Logic (Dynamic based on selectedSalesProduct) ---
  const salesTrendData = useMemo(() => {
    // Variations based on selection
    const dataMap = {
      "Property & Casuality": {
        medical: [32, 45, 38, 54, 62, 70, 58, 66, 59, 72, 68, 75],
        motor: [68, 72, 65, 80, 90, 104, 82, 94, 86, 97, 92, 100],
        fleet: [16, 12, 18, 14, 20, 30, 24, 26, 22, 28, 26, 34],
      },
      Motor: {
        medical: [12, 15, 22, 18, 25, 20, 30, 28, 35, 30, 38, 35],
        motor: [45, 40, 55, 48, 60, 55, 70, 65, 80, 75, 85, 80],
        fleet: [5, 8, 4, 10, 12, 8, 15, 12, 18, 14, 20, 16],
      },
      Medical: {
        medical: [50, 45, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100],
        motor: [30, 35, 32, 40, 38, 45, 42, 50, 48, 55, 52, 60],
        fleet: [10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32],
      },
    };

    const key = (
      selectedSalesProduct in dataMap
        ? selectedSalesProduct
        : "Property & Casuality"
    ) as keyof typeof dataMap;
    const current = dataMap[key];

    return {
      labels: months,
      datasets: [
        {
          label: "Medical",
          data: current.medical,
          backgroundColor: "#4f46e5",
          borderRadius: 12,
          maxBarThickness: 18,
        },
        {
          label: "Motor",
          data: current.motor,
          backgroundColor: "#f6bc21",
          borderRadius: 12,
          maxBarThickness: 18,
        },
        {
          label: "Fleet",
          data: current.fleet,
          backgroundColor: "#a855f7",
          borderRadius: 12,
          maxBarThickness: 18,
        },
      ],
    };
  }, [selectedSalesProduct]);

  const salesTrendOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: { boxWidth: 10, boxHeight: 10, padding: 16, color: "#475569" },
      },
      tooltip: {
        enabled: true,
        backgroundColor: "rgba(15,23,42,0.95)",
        titleColor: "#fff",
        bodyColor: "#f8fafc",
      },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: "#94a3b8" } },
      y: {
        grid: { color: "rgba(148,163,184,0.18)", borderDash: [4, 4] },
        ticks: { color: "#94a3b8", stepSize: 30 },
      },
    },
  } as const;

  // --- Funnel Logic (Static) ---
  const funnelData = {
    labels: funnelStages,
    datasets: [
      {
        label: "Conversion",
        data: [220, 160, 110, 70, 40],
        borderColor: "#584FF7",
        backgroundColor: "rgba(88,79,247,0.12)",
        tension: 0.4,
        pointRadius: 6,
        pointBackgroundColor: "#584FF7",
        fill: true,
      },
    ],
  };

  const funnelOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        enabled: true,
        backgroundColor: "rgba(15,23,42,0.95)",
        titleColor: "#fff",
        bodyColor: "#f8fafc",
      },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: "#94a3b8" } },
      y: {
        grid: { color: "rgba(148,163,184,0.18)", borderDash: [4, 4] },
        ticks: { color: "#94a3b8" },
      },
    },
  } as const;

  // --- Conversion Rate Logic (Dynamic based on selectedDept) ---
  const conversionRateData = useMemo(() => {
    const dataMap = {
      "Property & Casuality": {
        renewed: [31, 42, 53, 48, 52, 67, 60, 72, 64, 78, 70, 88],
        dropped: [12, 14, 18, 16, 15, 22, 20, 26, 21, 30, 24, 32],
      },
      "Motor": {
        renewed: [20, 30, 25, 45, 50, 40, 55, 60, 58, 65, 62, 70],
        dropped: [10, 12, 15, 10, 14, 18, 12, 16, 20, 15, 18, 22],
      },
      "Medical": {
        renewed: [45, 50, 60, 55, 70, 65, 80, 85, 82, 90, 88, 95],
        dropped: [5, 4, 6, 8, 5, 7, 8, 6, 10, 9, 7, 11],
      },
    };

    const key = (
      selectedDept in dataMap ? selectedDept : "Property & Casuality"
    ) as keyof typeof dataMap;
    const current = dataMap[key];

    return {
      labels: months,
      datasets: [
        {
          label: "Renewed",
          data: current.renewed,
          backgroundColor: "#10b981",
          borderRadius: 12,
          maxBarThickness: 14,
        },
        {
          label: "Dropped",
          data: current.dropped,
          backgroundColor: "#f59e0b",
          borderRadius: 12,
          maxBarThickness: 14,
        },
      ],
    };
  }, [selectedDept]);

  const conversionRateOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        enabled: true,
        backgroundColor: "rgba(15,23,42,0.95)",
        titleColor: "#fff",
        bodyColor: "#f8fafc",
      },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: "#94a3b8" } },
      y: {
        grid: { color: "rgba(148,163,184,0.18)", borderDash: [4, 4] },
        ticks: { color: "#94a3b8" },
      },
    },
  } as const;

  return (
    <div className="min-h-screen bg-[#F8FAFC] px-4 py-6 sm:px-6 lg:px-8 sm:py-8">
      <div className="mx-auto max-w-[1440px] space-y-8">
        <div className="rounded-[32px] bg-transparent">
          <div className="flex flex-col gap-3">
            <div className="flex items-center">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <span>Home</span>
                <span className="text-slate-300">/</span>
                <span className="font-semibold text-slate-900">Dashboard</span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {timeTabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`w-[70px] h-[28px] rounded-[6px] border border-[#6C66D2] text-xs font-semibold transition-colors ${
                    activeTab === tab
                      ? "bg-[#6C66D2] text-white shadow-sm"
                      : "bg-white text-slate-500 hover:bg-[#6C66D2] hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-4 grid-cols-2 md:grid-cols-4 xl:grid-cols-8">
          {stats.map((stat) => (
            <StatCard key={stat.id} data={stat} />
          ))}
        </div>

        <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
          {/* Product Mix Section */}
          <section className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Product Mix
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Breakdown of product sales for the selected time period.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-[minmax(0,1fr)_260px]">
              <div className="rounded-[28px] border border-slate-100 bg-[#f8fafc] p-6">
                <div className="relative h-[240px] sm:h-[320px] w-full">
                  <Doughnut data={productMixData} options={productMixOptions} />
                </div>
              </div>

              <div className="grid gap-3">
                {[
                  { color: "bg-[#fabb05]", label: "Fleet Motor", value: "12%" },
                  {
                    color: "bg-[#584FF7]",
                    label: "Group Medical",
                    value: "28%",
                  },
                  {
                    color: "bg-[#4f46e5]",
                    label: "Individual Motor",
                    value: "25%",
                  },
                  {
                    color: "bg-[#10b981]",
                    label: "Individual Medical",
                    value: "35%",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-3xl bg-slate-50 px-4 py-4"
                  >
                    <span
                      className={`${item.color} h-3.5 w-3.5 rounded-full`}
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {item.label}
                      </p>
                      <p className="text-xs text-slate-500">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Sales Trend Section */}
          <section className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Sales Trend
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Monthly sales by product category.
                </p>
              </div>
              <div className="relative">
                <button
                  onClick={() =>
                    setShowSalesProductDropdown(!showSalesProductDropdown)
                  }
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600"
                >
                  {selectedSalesProduct}
                  <ChevronDown size={16} />
                </button>

                {showSalesProductDropdown && (
                  <div className="absolute right-0 mt-2 w-40 rounded-xl border bg-white shadow-lg z-10 overflow-hidden">
                    {["Property & Casuality", "Motor", "Medical"].map(
                      (item) => (
                        <div
                          key={item}
                          onClick={() => {
                            setSelectedSalesProduct(item);
                            setShowSalesProductDropdown(false);
                          }}
                          className={`px-4 py-2 text-sm cursor-pointer transition-colors ${
                            selectedSalesProduct === item
                              ? "bg-indigo-50 text-indigo-600 font-semibold"
                              : "text-slate-600 hover:bg-slate-100"
                          }`}
                        >
                          {item}
                        </div>
                      ),
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8 rounded-[28px] border border-slate-100 bg-[#F8FAFC] p-5">
              <div className="relative h-[260px] sm:h-[360px] w-full">
                <Bar data={salesTrendData} options={salesTrendOptions} />
              </div>
              <div className="mt-4 text-center text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">
                Avg. Turnover Rate: 75%
              </div>
            </div>
          </section>

          {/* Conversion Funnel Section */}
          <section className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Conversion Funnel
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Track conversion across key stages.
                </p>
              </div>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600">
                {activeTab}
              </span>
            </div>

            <div className="mt-8 rounded-[28px] border border-slate-100 bg-[#F8FAFC] p-5">
              <div className="h-[220px] rounded-[28px] bg-white p-5 shadow-sm md:h-64">
                <Line data={funnelData} options={funnelOptions} />
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2 text-center text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500 sm:grid-cols-5">
                {funnelStages.map((item) => (
                  <div
                    key={item}
                    className="rounded-3xl bg-slate-50 px-2 py-2 sm:px-3 sm:py-3"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Conversion Rate Section */}
          <section className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Conversion Rate
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Monthly renewal vs dropped conversion.
                </p>
              </div>
              <div className="relative">
                <button
                  onClick={() => setShowDeptDropdown(!showDeptDropdown)}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600"
                >
                  {selectedDept}
                  <ChevronDown size={16} />
                </button>

                {showDeptDropdown && (
                  <div className="absolute right-0 mt-2 w-40 rounded-xl border bg-white shadow-lg z-10 overflow-hidden">
                    {["Property & Casuality", "Motor", "Medical"].map((item) => (
                      <div
                        key={item}
                        onClick={() => {
                          setSelectedDept(item);
                          setShowDeptDropdown(false);
                        }}
                        className={`px-4 py-2 text-sm cursor-pointer transition-colors ${
                          selectedDept === item
                            ? "bg-indigo-50 text-indigo-600 font-semibold"
                            : "text-slate-600 hover:bg-slate-100"
                        }`}
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8">
              <div className="rounded-[28px] border border-slate-100 bg-[#F8FAFC] p-5">
                <div className="mb-4 text-sm font-semibold text-slate-500">
                  Avg. Conversion Rate: 52%
                </div>
                <div className="h-[220px] sm:h-[300px] w-full">
                  <Bar
                    data={conversionRateData}
                    options={conversionRateOptions}
                  />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default GmDashboard;
