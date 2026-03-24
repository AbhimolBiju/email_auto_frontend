import { MetricCard } from "../components/Compo";
import { METRICS, LEADS } from "../components/Compo";

const LeadDashboard = () => {
  return (
    <div>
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
