import type { QuotationStat, QuoteRequest } from "../types";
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
    leadId: "LD-0001",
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
