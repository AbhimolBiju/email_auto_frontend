import React from "react";
import type { FieldError, RefCallBack } from "react-hook-form";

export interface PolicyStat {
  id: string;
  title: string;
  value: number;
  icon: React.ElementType;
}

export interface PolicyRecord {
  id: string;
  policyId: string;
  customer: string;
  productType: string;
  insurer: string;
  premium: string;
  issueDate: string;
  paymentStatus: string;
  status: string;
  method: string;
}

  error?: any;   // or better: import { FieldError } from 'react-hook-form';

