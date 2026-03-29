import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

interface Dataset {
  label: string;
  data: Record<string, number>;
  color: string;
  fillOpacity: number;
}

interface Props {
  dataSets: Dataset[];
}

export default function LifeWheelChart({ dataSets }: Props) {
  const categories = Array.from(
    new Set(dataSets.flatMap((ds) => Object.keys(ds.data)))
  );

  const formattedData = categories.map((cat) => {
    const row: any = { category: cat.length > 12 ? cat.substring(0, 10) + "..." : cat };
    dataSets.forEach((ds) => {
      row[ds.label] = ds.data[cat] || 0;
    });
    return row;
  });

  return (
    <div className="w-full h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={formattedData}>
          <PolarGrid stroke="#e2e8f0" />
          <PolarAngleAxis 
            dataKey="category" 
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} 
          />
          <PolarRadiusAxis 
            angle={30} 
            domain={[0, 10]} 
            tick={{ fill: "hsl(var(--muted-foreground))" }} 
            tickCount={6}
          />
          <Tooltip 
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 20px -2px rgba(0,0,0,0.1)' }}
          />
          {dataSets.map((ds) => (
            <Radar
              key={ds.label}
              name={ds.label}
              dataKey={ds.label}
              stroke={ds.color}
              strokeWidth={2}
              fill={ds.color}
              fillOpacity={ds.fillOpacity}
            />
          ))}
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
