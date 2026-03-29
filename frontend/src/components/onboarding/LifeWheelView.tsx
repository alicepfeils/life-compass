import { useEffect } from "react";
import LifeWheelChart from "../charts/LifeWheelChart";
import { LifeCategory } from "@/types/planner";

interface Props {
  categories: LifeCategory[];
  ratings: Record<string, number>;
  setCanProceed: (can: boolean) => void;
}

export default function LifeWheelView({ categories, ratings, setCanProceed }: Props) {
  useEffect(() => {
    setCanProceed(true);
  }, [setCanProceed]);

  // Transform data for the chart
  const dataMap: Record<string, number> = {};
  categories.forEach(c => {
    dataMap[c.name] = ratings[c.id] || 0;
  });

  const dataset = {
    label: "Current Balance",
    data: dataMap,
    color: "hsl(var(--primary))",
    fillOpacity: 0.3
  };

  return (
    <div className="card-soft p-6 w-full animate-scale-in">
      <LifeWheelChart dataSets={[dataset]} />
      <div className="mt-6 text-center text-sm text-muted-foreground px-4">
        <p>This polygon visually maps your satisfaction across selected areas.</p>
        <p className="mt-1">You can track how this shape grows over time in "My Journey".</p>
      </div>
    </div>
  );
}
