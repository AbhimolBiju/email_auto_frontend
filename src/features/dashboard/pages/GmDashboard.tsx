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
    import StatCard from "../components/StatCard";
    import type { StatData } from "../types/type";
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

    const baseStats = useMemo<StatData[]>(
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

    const [stats, setStats] = useState<StatData[]>(baseStats);

    const daysForTab = (tab: string): number => {
        if (tab === "7 days") return 7;
        if (tab === "30 days") return 30;
        if (tab === "90 days") return 90;
        if (tab === "180 days") return 180;
        // For now, map "This Year" to 365 (backend expects days)
        if (tab === "This Year") return 365;
        return 180;
    };

    useEffect(() => {
        const days = daysForTab(activeTab);
        void (async () => {
        try {
            const { data } = await apiClient.get<
            ApiEnvelope<{
                cards: Array<{ id: string; title: string; value: string; trend: number; label: string }>;
                days: number;
            }>
            >(`/api/dashboard/stats/`, { params: { days } });

            if (!data.success) throw new Error(data.message);

            const cardMap = new Map(data.data.cards.map((c) => [c.id, c]));

            setStats(
            baseStats.map((s) => {
                const c = cardMap.get(s.id);
                if (!c) return s;
                return {
                ...s,
                title: c.title,
                value: c.value,
                trend: c.trend,
                label: c.label,
                };
            }),
            );
        } catch {
            // keep fallback static stats
            setStats(baseStats);
        }
        })();
    }, [activeTab, baseStats]);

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

    const salesTrendData = {
        labels: months,
        datasets: [
        {
            label: "Medical",
            data: [32, 45, 38, 54, 62, 70, 58, 66, 59, 72, 68, 75],
            backgroundColor: "#4f46e5",
            borderRadius: 12,
            maxBarThickness: 18,
        },
        {
            label: "Motor",
            data: [68, 72, 65, 80, 90, 104, 82, 94, 86, 97, 92, 100],
            backgroundColor: "#f6bc21",
            borderRadius: 12,
            maxBarThickness: 18,
        },
        {
            label: "Fleet",
            data: [16, 12, 18, 14, 20, 30, 24, 26, 22, 28, 26, 34],
            backgroundColor: "#a855f7",
            borderRadius: 12,
            maxBarThickness: 18,
        },
        ],
    };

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

    const conversionRateData = {
        labels: months,
        datasets: [
        {
            label: "Renewed",
            data: [31, 42, 53, 48, 52, 67, 60, 72, 64, 78, 70, 88],
            backgroundColor: "#10b981",
            borderRadius: 12,
            maxBarThickness: 14,
        },
        {
            label: "Dropped",
            data: [12, 14, 18, 16, 15, 22, 20, 26, 21, 30, 24, 32],
            backgroundColor: "#f59e0b",
            borderRadius: 12,
            maxBarThickness: 14,
        },
        ],
    };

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
        <div className="bg-[#F8FAFC] px-4 py-6 sm:px-6 lg:px-8 sm:py-8">
        <div className="mx-auto max-w-[1440px] space-y-8">
            <div className="rounded-[32px] bg-[#f7f8fa]">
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
                <button className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600">
                    By Product
                    <ChevronDown size={16} />
                </button>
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
                <button className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600">
                    By Product
                    <ChevronDown size={16} />
                </button>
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
                    180 days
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
                <button className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600">
                    By Department
                    <ChevronDown size={16} />
                </button>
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
