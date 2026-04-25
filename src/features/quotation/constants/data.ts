import type { InsuranceCompany, QuotationStat, QuoteRequest, Section } from "../types";
import { FileText, Clock, Send, CheckCircle } from "lucide-react";

export const quotationStats: QuotationStat[] = [
  {
    id: "1",
    title: "Total Quotes",
    value: 3,
    icon: FileText,
  },
  {
    id: "2",
    title: "Pending",
    value: 1,
    icon: Clock,
  },
  {
    id: "3",
    title: "Sent",
    value: 2,
    icon: Send,
  },
  {
    id: "4",
    title: "Accepted",
    value: 4,
    icon: CheckCircle,
  },
];

export const quoteRequests: QuoteRequest[] = [
  {
    id: "1",
    quoteId: "QT-0001",
    leadId: "LD-0002",
    firstName: "Saud Ismail",
    productType: "Group Medical",
    insurers: [
      { name: "Al Wathba NIC", badgeColor: "bg-blue-100 text-blue-700" },
      { name: "GIG Gulf", badgeColor: "bg-blue-100 text-blue-700" },
      { name: "Sukoon", badgeColor: "bg-blue-100 text-blue-700" },
      { name: "Tokio Marine", badgeColor: "bg-blue-100 text-blue-700" },
      { name: "NAK", badgeColor: "bg-orange-100 text-orange-700" },
    ],
    bestPremium: "AED 118,000",
    status: "Approved",
  },
  {
    id: "2",
    quoteId: "QT-0002",
    leadId: "LD-0002",
    firstName: "Mohd. Imran",
    productType: "Individual Medical",
    insurers: [
      { name: "Al Wathba NIC", badgeColor: "bg-blue-100 text-blue-700" },
      { name: "GIG Gulf", badgeColor: "bg-blue-100 text-blue-700" },
      { name: "Sukoon", badgeColor: "bg-blue-100 text-blue-700" },
      { name: "Tokio Marine", badgeColor: "bg-blue-100 text-blue-700" },
      { name: "NAK", badgeColor: "bg-orange-100 text-orange-700" },
    ],
    bestPremium: "AED 3,800",
    status: "Pending",
  },
  {
    id: "3",
    quoteId: "QT-0002",
    leadId: "LD-0002",
    firstName: "Ahmad Mohammed",
    productType: "Group Medical",
    insurers: [
      { name: "Al Wathba NIC", badgeColor: "bg-blue-100 text-blue-700" },
      { name: "GIG Gulf", badgeColor: "bg-blue-100 text-blue-700" },
      { name: "Sukoon", badgeColor: "bg-blue-100 text-blue-700" },
      { name: "Tokio Marine", badgeColor: "bg-blue-100 text-blue-700" },
      { name: "NAK", badgeColor: "bg-orange-100 text-orange-700" },
    ],
    bestPremium: "AED 125,000",
    status: "Sent",
  },
];

export const BRAND_COLOR = "#2E2E71";
export const CONTENT_COLOR = "#3D388D"; 
export const HEADER_BG_COLOR = "#3D388D"; // Updated to match user request
export const GOLD_COLOR = "#C79834";


export const COMPANIES: InsuranceCompany[] = [
  { id: '1', name: 'Al Wathba national insurance company', logoUrl: 'https://www.awnic.com/wp-content/uploads/2021/01/awnic-logo.png', planName: 'AWNIC - Third party only', grossPrice: 1000, vat: 50, total: 1050 },
  { id: '2', name: 'Gig Insurance (gulf) bsc(c)', logoUrl: 'https://www.gig-gulf.com/themes/custom/gig/logo.svg', planName: 'GIG - Third party only', grossPrice: 800, vat: 40, total: 840 },
  { id: '3', name: 'Sukoon (Oman insurance)', logoUrl: 'https://www.sukoon.com/assets/images/logo.svg', planName: 'Sukoon - Third party only', grossPrice: 790, vat: 39.5, total: 829.50 },
  { id: '4', name: 'Rak Insurance', logoUrl: 'https://www.rakinsurance.com/Content/images/logo.png', planName: 'RAK - Third party only', grossPrice: 780, vat: 39, total: 819 },
  { id: '5', name: 'Tokio Marine & nichido fire insurance co', logoUrl: 'https://www.tokiomarinehd.com/en/common/img/header_logo.png', planName: 'Tokio marine - Third party only', grossPrice: 959, vat: 47.95, total: 1006.95 },
];

export const COMPARISON_SECTIONS: Section[] = [
  {
    title: 'Vehicle Detail',
    rows: [
      { label: 'Excess', values: ['TBA', 'TBA', 'TBA', 'TBA', 'TBA'] },
      { label: 'Ancillary Excess', values: ['TBA', 'TBA', 'TBA', 'TBA', 'TBA'] },
      { label: 'Vehicle Value', values: ['N/A', 'N/A', 'N/A', 'N/A', 'N/A'] },
    ]
  },
  {
    title: 'Benefits',
    rows: [
      { label: 'Loss or Damage to the Insured Vehicle', values: ['Excluded', 'Excluded', 'Excluded', 'Excluded', 'Excluded'] },
      { label: 'Third Party Property Liability', values: ['Up to 2 Million', 'Up to 3.5 Million', 'Up to 2 Million', 'Up to 2 Million', 'Up to 2 Million'] },
      { label: 'Blood Money', values: ['Unlimited', 'Unlimited', 'Unlimited', 'Unlimited', 'Unlimited'] },
      { label: 'Fire and Theft Cover', values: ['Excluded', 'Excluded', 'Excluded', 'Excluded', 'Excluded'] },
      { label: 'Storm, Flood', values: ['Excluded', 'Excluded', 'Excluded', 'Excluded', 'Excluded'] },
      { label: 'Natural Perils Riot and Strike', values: ['Excluded', 'Excluded', 'Excluded', 'Excluded', 'Excluded'] },
      { label: 'Repairs', values: ['TPL', 'TPL', 'TPL', 'TPL', 'TPL'] },
      { label: 'Emergency Medical Expenses', values: ['Excluded', 'Excluded', 'Excluded', 'Excluded', 'Excluded'] },
      { label: 'Personal belongings', values: ['Excluded', 'Excluded', 'Excluded', 'Excluded', 'Excluded'] },
      { label: 'Oman Cover (Orange card not Included)', values: ['Excluded', 'Excluded', 'Excluded', 'Excluded', 'Excluded'] },
      { label: 'Off-road Cover', values: ['Excluded', 'Excluded', 'Excluded', 'Included (4WD only)', 'Excluded'] },
      { label: 'Guaranteed Repairs', values: ['Excluded', 'Excluded', 'Excluded', 'Excluded', 'Excluded'] },
      { label: '24 Hour Accident and Breakdown Recovery', values: ['Excluded', 'Excluded', 'Excluded', 'Excluded', 'Excluded'] },
      { label: 'Ambulance Cover', values: ['Up to 6,770', 'Up to 6,770', 'Up to 6,770', 'Up to 6,770', 'Up to 6,770'] },
      { label: 'Excess for Windscreen Damage', values: ['Excluded', 'Excluded', 'Excluded', 'Excluded', 'Excluded'] },
    ]
  },
  {
    title: 'Optional Covers',
    rows: [
      { label: 'Driver Cover', values: ['Excluded', 'Excluded', 'Excluded', 'Excluded', 'Excluded'] },
      { label: 'Passengers Cover', values: ['Excluded', 'Excluded', 'Excluded', 'Excluded', 'Excluded'] },
      { label: 'Hire car Benefit', values: ['Excluded', 'Excluded', 'Excluded', 'Excluded', 'Excluded'] },
    ]
  }
];