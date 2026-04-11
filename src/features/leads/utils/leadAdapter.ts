// import type { Lead, LeadRecord } from "../types/types";
// import { getStageIndex, STAGE_LABELS, formatRelativeTime } from "./stageUtils";

// export const adaptLeadToRecord = (lead: Lead): LeadRecord => ({
//   id: lead.id,
//   firstName: lead.name,
//   phone: lead.mobile,
//   responsible: lead.responsible,
//   stage: STAGE_LABELS[lead.stage],
//   stageIndex: getStageIndex(lead.stage),
//   startDate: formatRelativeTime(lead.created_at),
//   modified: formatRelativeTime(lead.modified_at),
//   leadSource: `${lead.product_type} · ${lead.delivery_channel}`,
//   sourceUrl: lead.email,
//   progress: undefined,
//   // keep raw lead for detail page
//   raw: lead,
// });
