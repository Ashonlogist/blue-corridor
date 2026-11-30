import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from 'recharts';

const gridStroke = 'rgb(var(--line))';
const axisColor = 'rgb(var(--muted))';

interface RangeDatum {
  name: string;
  base: number;
  span: number;
  label: string;
}

interface ValueDatum {
  name: string;
  value: number;
  label: string;
}

export function TurbidityChart() {
  const data: RangeDatum[] = [
    { name: 'Ankobra', base: 114, span: 886, label: '114 to over 1,000' },
    { name: 'Birim peak', base: 0, span: 6000, label: 'about 6,000 peak' },
  ];

  return (
    <div
      className="h-64 text-teal"
      role="img"
      aria-label="Turbidity ranges in NTU for Ankobra and Birim"
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 24, right: 12, bottom: 8, left: 8 }}>
          <CartesianGrid stroke={gridStroke} vertical={false} />
          <XAxis dataKey="name" stroke={axisColor} fontSize={11} />
          <YAxis
            stroke={axisColor}
            fontSize={11}
            label={{ value: 'NTU', angle: -90, position: 'insideLeft', fill: axisColor }}
          />
          <Bar dataKey="base" stackId="range" fill="transparent" isAnimationActive={false} />
          <Bar
            dataKey="span"
            stackId="range"
            fill="currentColor"
            isAnimationActive={false}
            radius={[4, 4, 0, 0]}
          >
            <LabelList dataKey="label" position="top" fill={axisColor} fontSize={11} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function LandLossChart() {
  const data: ValueDatum[] = [
    { name: 'Cocoa farms', value: 19000, label: '>19,000 ha' },
    { name: 'Forest reserves', value: 9000, label: 'nearly 9,000 ha' },
  ];

  return (
    <div
      className="h-64 text-teal"
      role="img"
      aria-label="Cocoa farm loss versus forest reserve loss in hectares"
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 24, right: 12, bottom: 8, left: 8 }}>
          <CartesianGrid stroke={gridStroke} vertical={false} />
          <XAxis dataKey="name" stroke={axisColor} fontSize={11} />
          <YAxis
            stroke={axisColor}
            fontSize={11}
            label={{ value: 'hectares', angle: -90, position: 'insideLeft', fill: axisColor }}
          />
          <Bar dataKey="value" fill="currentColor" isAnimationActive={false} radius={[4, 4, 0, 0]}>
            <LabelList dataKey="label" position="top" fill={axisColor} fontSize={11} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ExcavatorsChart() {
  const data: RangeDatum[] = [
    { name: 'Tracked excavators', base: 1300, span: 700, label: '~1,300 to over 2,000' },
  ];

  return (
    <div
      className="h-64 text-accent"
      role="img"
      aria-label="Range of excavator counts across reports"
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 24, right: 12, bottom: 8, left: 8 }}>
          <CartesianGrid stroke={gridStroke} vertical={false} />
          <XAxis dataKey="name" stroke={axisColor} fontSize={11} />
          <YAxis
            stroke={axisColor}
            fontSize={11}
            label={{ value: 'excavators', angle: -90, position: 'insideLeft', fill: axisColor }}
          />
          <Bar dataKey="base" stackId="range" fill="transparent" isAnimationActive={false} />
          <Bar
            dataKey="span"
            stackId="range"
            fill="currentColor"
            isAnimationActive={false}
            radius={[4, 4, 0, 0]}
          >
            <LabelList dataKey="label" position="top" fill={axisColor} fontSize={11} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
