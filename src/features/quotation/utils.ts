import type {
  ComparisonSection,
  QuoteBatchDetail,
  QuoteResultItem,
} from "./types";

const VEHICLE_DETAIL_DEFAULTS = [
  { key: "excess", label: "Excess" },
  { key: "ancillary_excess", label: "Ancillary Excess" },
  { key: "vehicle_value", label: "Vehicle Value" },
];

const BENEFIT_DEFAULTS = [
  { key: "third_party_liability", label: "Third Party Liability" },
  { key: "blood_money", label: "Blood Money" },
  { key: "fire_theft", label: "Fire & Theft" },
  { key: "repairs", label: "Repairs" },
  { key: "ambulance_cover", label: "Ambulance Cover" },
  { key: "breakdown_recovery", label: "24 Hour Accident & Breakdown Recovery" },
  { key: "off_road_cover", label: "Off-road Cover" },
  { key: "windscreen_damage", label: "Excess for Windscreen Damage" },
];

const OPTIONAL_COVER_DEFAULTS = [
  { key: "driver_cover", label: "Driver Cover" },
  { key: "passenger_cover", label: "Passengers Cover" },
  { key: "roadside_assistance", label: "Roadside Assistance" },
];

export function formatCurrency(value: number | null | undefined): string {
  if (value == null) return "TBA";
  return new Intl.NumberFormat("en-AE", {
    maximumFractionDigits: value % 1 === 0 ? 0 : 2,
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
  }).format(value);
}

export function formatDateTime(value: string): string {
  const date = new Date(value);
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function formatStatusLabel(status: string): string {
  return status
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function humanizeKey(key: string): string {
  return key
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function collectKeys(
  results: QuoteResultItem[],
  section: "vehicle_details" | "benefits" | "optional_covers",
  defaults: Array<{ key: string; label: string }>,
): Array<{ key: string; label: string }> {
  const seen = new Set(defaults.map((item) => item.key));
  const items = [...defaults];
  results.forEach((result) => {
    const values = result.normalized_response?.[section];
    if (!values) return;
    Object.keys(values).forEach((key) => {
      if (!seen.has(key)) {
        seen.add(key);
        items.push({ key, label: humanizeKey(key) });
      }
    });
  });
  return items;
}

export function buildComparisonSections(
  batch: QuoteBatchDetail,
): ComparisonSection[] {
  const results = batch.results;
  const vehicleKeys = collectKeys(results, "vehicle_details", VEHICLE_DETAIL_DEFAULTS);
  const benefitKeys = collectKeys(results, "benefits", BENEFIT_DEFAULTS);
  const optionalKeys = collectKeys(
    results,
    "optional_covers",
    OPTIONAL_COVER_DEFAULTS,
  );

  return [
    {
      title: "Vehicle Detail",
      rows: vehicleKeys.map((item) => ({
        key: item.key,
        label: item.label,
        values: results.map(
          (result) => result.normalized_response?.vehicle_details?.[item.key] ?? "TBA",
        ),
      })),
    },
    {
      title: "Benefits",
      rows: benefitKeys.map((item) => ({
        key: item.key,
        label: item.label,
        values: results.map(
          (result) => result.normalized_response?.benefits?.[item.key] ?? "TBA",
        ),
      })),
    },
    {
      title: "Optional Covers",
      rows: optionalKeys.map((item) => ({
        key: item.key,
        label: item.label,
        values: results.map(
          (result) => result.normalized_response?.optional_covers?.[item.key] ?? "TBA",
        ),
      })),
    },
  ];
}

export function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
