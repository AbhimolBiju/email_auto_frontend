import { MetricCard } from "../components/Metric";
import { METRICS } from "../constants/data";

const LeadDashboard = () => {
  return (
    <div className="flex gap-x-2">
      {METRICS.map((value) => {
        return (
          <MetricCard
            change={value.change}
            label={value.label}
            up={value.up}
            value={value.value}
          />
        );
      })}
    </div>
  );
};

export default LeadDashboard;
