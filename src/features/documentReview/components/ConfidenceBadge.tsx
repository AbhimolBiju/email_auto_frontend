import { Badge } from "@/components/ui/badge";

const ConfidenceBadge: React.FC<{ score: number }> = ({ score }) => {
  const getBadgeStyles = (val: number) => {
    if (val >= 90) return "bg-[#5EBF61] hover:bg-[#5EBF61]"; // Green
    if (val >= 80) return "bg-[#EAB13F] hover:bg-[#EAB13F]"; // Orange/Yellow
    return "bg-[#E55F54] hover:bg-[#E55F54]"; // Red
  };

  return (
    <Badge
      className={`
        ${getBadgeStyles(score)} text-white text-[12px] font-medium rounded-full px-3 py-1 border-none min-w-[54px] justify-center
      `}
    >
      {score}%
    </Badge>
  );
};

export default ConfidenceBadge;
