import { useState, useEffect } from "react";
import { InfoCard } from "../../components/info-card";
import { InfoBubble } from "../../components/info-bubble";
import { Activity, Moon, Smile, Circle, Info } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

type TimePeriod = "24H" | "7D" | "30D";

const tremorData24H = [
  { time: "6AM", severity: 2, context: "Normal baseline", hasContext: true },
  { time: "9AM", severity: 1, context: "Normal baseline", hasContext: true },
  { time: "12PM", severity: 2, context: "Normal baseline", hasContext: true },
  { time: "3PM", severity: 3, context: "Elevated due to missed medication", hasContext: true },
  { time: "6PM", severity: 2, context: "Normal baseline", hasContext: true },
  { time: "9PM", severity: 1, context: "Normal baseline", hasContext: true },
];

const tremorData7D = [
  { time: "Mon", severity: 2, context: "Normal baseline", hasContext: true },
  { time: "Tue", severity: 1.5, context: "Normal baseline", hasContext: true },
  { time: "Wed", severity: 2.5, context: "Elevated due to stress and fatigue", hasContext: true },
  { time: "Thu", severity: 2, context: "Normal baseline", hasContext: true },
  { time: "Fri", severity: 1.8, context: "Normal baseline", hasContext: true },
  { time: "Sat", severity: 1.5, context: "Normal baseline", hasContext: true },
  { time: "Sun", severity: 1.7, context: "Normal baseline", hasContext: true },
];

const tremorData30D = [
  { time: "Wk 1", severity: 2.2, context: "Normal baseline", hasContext: true },
  { time: "Wk 2", severity: 1.8, context: "Normal baseline", hasContext: true },
  { time: "Wk 3", severity: 2.5, context: "Elevated due to poor sleep quality", hasContext: true },
  { time: "Wk 4", severity: 2.0, context: "Normal baseline", hasContext: true },
];

const movementData = [
  { name: "Mon", movement: 2.1, activity: 65, rest: 72 },
  { name: "Tue", movement: 1.8, activity: 58, rest: 78 },
  { name: "Wed", movement: 2.3, activity: 72, rest: 65 },
  { name: "Thu", movement: 2.0, activity: 68, rest: 75 },
  { name: "Fri", movement: 1.9, activity: 70, rest: 80 },
  { name: "Sat", movement: 1.6, activity: 55, rest: 82 },
  { name: "Sun", movement: 1.7, activity: 60, rest: 78 },
];

const movementData24H = [
  { name: "6AM", movement: 45, activity: 30, rest: 65 },
  { name: "9AM", movement: 68, activity: 72, rest: 58 },
  { name: "12PM", movement: 75, activity: 80, rest: 52 },
  { name: "3PM", movement: 70, activity: 75, rest: 55 },
  { name: "6PM", movement: 62, activity: 65, rest: 60 },
  { name: "9PM", movement: 48, activity: 40, rest: 75 },
];

const movementData7D = [
  { name: "Mon", movement: 65, activity: 68, rest: 72 },
  { name: "Tue", movement: 58, activity: 62, rest: 78 },
  { name: "Wed", movement: 72, activity: 75, rest: 65 },
  { name: "Thu", movement: 68, activity: 70, rest: 75 },
  { name: "Fri", movement: 70, activity: 72, rest: 80 },
  { name: "Sat", movement: 55, activity: 58, rest: 82 },
  { name: "Sun", movement: 60, activity: 65, rest: 78 },
];

const movementData30D = [
  { name: "Wk 1", movement: 68, activity: 70, rest: 72 },
  { name: "Wk 2", movement: 62, activity: 65, rest: 75 },
  { name: "Wk 3", movement: 70, activity: 72, rest: 68 },
  { name: "Wk 4", movement: 65, activity: 68, rest: 78 },
];

const moodData = [
  { day: "Mon", mood: "Balanced" },
  { day: "Tue", mood: "Relaxed" },
  { day: "Wed", mood: "Tense" },
  { day: "Thu", mood: "Balanced" },
  { day: "Fri", mood: "Relaxed" },
  { day: "Sat", mood: "Balanced" },
  { day: "Sun", mood: "Fatigued" },
];

const sleepData24H = {
  hours: "7:12",
  quality: "Good",
  movement: "Low",
};

const sleepData7D = {
  hours: "7:18",
  quality: "Good",
  movement: "Low",
};

const sleepData30D = {
  hours: "7:05",
  quality: "Fair",
  movement: "Fair",
};

const experienceLog = [
  { time: "2:14 PM", state: "Relaxed", impact: "minimal" },
  { time: "11:26 AM", state: "Good Energy", impact: "minimal" },
  { time: "8:45 AM", state: "Relaxed", impact: "minimal" },
  { time: "Feb 25, 4:32 PM", state: "Fatigued", impact: "moderate" },
  { time: "Feb 25, 9:26 AM", state: "High Stress Episode", impact: "high" },
  { time: "Feb 24, 1:15 PM", state: "Balanced", impact: "minimal" },
];

export function PatternsPage() {
  const [tremorPeriod, setTremorPeriod] = useState<TimePeriod>("7D");
  const [movementPeriod, setMovementPeriod] = useState<TimePeriod>("7D");
  const [sleepPeriod, setSleepPeriod] = useState<TimePeriod>("24H");
  const [selectedPoint, setSelectedPoint] = useState<number | null>(null);

  // Close tooltip when clicking anywhere on the screen
  useEffect(() => {
    const handleClickOutside = () => {
      if (selectedPoint !== null) {
        setSelectedPoint(null);
      }
    };

    if (selectedPoint !== null) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [selectedPoint]);

  const getTremorData = () => {
    if (tremorPeriod === "24H") return tremorData24H;
    if (tremorPeriod === "7D") return tremorData7D;
    return tremorData30D;
  };

  const getMovementData = () => {
    if (movementPeriod === "24H") return movementData24H;
    if (movementPeriod === "7D") return movementData7D;
    return movementData30D;
  };

  const getSleepData = () => {
    if (sleepPeriod === "24H") return sleepData24H;
    if (sleepPeriod === "7D") return sleepData7D;
    return sleepData30D;
  };

  const getPointColor = (severity: number) => {
    if (severity < 2) return "#5daf9e";
    if (severity < 3) return "#E6A94B";
    return "#D96C6C";
  };

  const getImpactColor = (impact: string) => {
    if (impact === "minimal") return "#5daf9e";
    if (impact === "moderate") return "#E6A94B";
    return "#D96C6C";
  };

  const getRingColorLogic = (severity: number, hasContext: boolean) => {
    if (severity < 2.5) return "#5daf9e"; // Green - under normal conditions
    if (hasContext) return "#E6A94B"; // Yellow - spike with context
    return "#D96C6C"; // Red - spike without context
  };

  const getQualityColor = (quality: string) => {
    if (quality === "Good") return "#5daf9e";
    if (quality === "Fair") return "#E6A94B";
    return "#D96C6C";
  };

  const getMovementColor = (movement: string) => {
    if (movement === "Low") return "#5daf9e";
    if (movement === "Fair") return "#E6A94B";
    return "#D96C6C";
  };

  const getMostRecentImpactColor = () => {
    if (experienceLog.length === 0) return "#6B6F76"; // Grey if no logs
    const mostRecent = experienceLog[0];
    return getImpactColor(mostRecent.impact);
  };

  return (
    <div className="px-5 py-6 pb-24 space-y-6">
      {/* Header */}
      <div className="mb-2">
        <h1 className="text-[28px] font-bold text-[#1E1E1E]">Patterns</h1>
        <p className="text-[14px] text-[#6B6F76] mt-1">
          Track your health trends
        </p>
      </div>

      {/* Tremor Patterns */}
      <InfoCard
        infoTitle="Tremor Patterns"
        infoContent="This graph tracks changes in tremor severity over time using data collected from wearable motion sensors. Colored markers help identify whether outside factors such as stress, poor sleep, or missed medication may have influenced symptoms."
      >
        <div className="mb-4">
          <h3 className="text-[20px] font-semibold text-[#1E1E1E] mb-1">
            Tremor Patterns
          </h3>
          <p className="text-[13px] text-[#6B6F76]">
            Severity scale: 0-5 (baseline compared)
          </p>
        </div>

        {/* Time Period Toggle */}
        <div className="flex gap-2 mb-4">
          {(["24H", "7D", "30D"] as TimePeriod[]).map((period) => (
            <button
              key={period}
              onClick={() => {
                setTremorPeriod(period);
                setSelectedPoint(null);
              }}
              className={`px-4 py-2 rounded-[8px] text-[14px] font-medium transition-all duration-200 ${
                tremorPeriod === period
                  ? "bg-[#5daf9e] text-white"
                  : "bg-[#F7F8F6] text-[#6B6F76]"
              }`}
            >
              {period}
            </button>
          ))}
        </div>

        {/* Tremor Chart */}
        <div 
          className="h-[200px] -mx-2 relative" 
          style={{ minHeight: '200px' }}
          onClick={() => setSelectedPoint(null)}
        >
          <ResponsiveContainer width="100%" height="100%" minHeight={200}>
            <LineChart
              key={`linechart-${tremorPeriod}`}
              data={getTremorData()}
              margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
            >
              <CartesianGrid 
                strokeDasharray="3 3" 
                stroke="#E5E5E5" 
                horizontalPoints={[0, 1, 2, 3, 4, 5]}
              />
              <XAxis
                dataKey="time"
                tick={{ fill: "#6B6F76", fontSize: 12 }}
                axisLine={{ stroke: "#E5E5E5" }}
              />
              <YAxis
                domain={[0, 5]}
                ticks={[0, 1, 2, 3, 4, 5]}
                tick={{ fill: "#6B6F76", fontSize: 12 }}
                axisLine={{ stroke: "#E5E5E5" }}
                width={25}
              />
              <Tooltip content={() => null} />
              <ReferenceLine
                y={2}
                stroke="#5daf9e"
                strokeDasharray="3 3"
                label={{ value: "Baseline", fill: "#5daf9e", fontSize: 11 }}
              />
              <Line
                type="monotone"
                dataKey="severity"
                stroke="#1E1E1E"
                strokeWidth={2}
                dot={(props: any) => {
                  const { cx, cy, payload, index } = props;
                  const ringColor = getRingColorLogic(payload.severity, payload.hasContext);
                  const isSelected = selectedPoint === index;
                  const isOtherSelected = selectedPoint !== null && selectedPoint !== index;

                  return (
                    <g key={`dot-${tremorPeriod}-${index}-${payload.time}-${payload.severity}`}>
                      {/* Larger invisible hit target */}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={16}
                        fill="transparent"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPoint(index);
                        }}
                        style={{ cursor: 'pointer' }}
                      />
                      {/* Static ring marker (always visible) */}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isSelected ? 7 : 6}
                        fill="white"
                        stroke={ringColor}
                        strokeWidth={isSelected ? 3 : 2}
                        opacity={isOtherSelected ? 0.8 : 1}
                        style={{
                          cursor: 'pointer',
                          transition: 'all 200ms',
                          pointerEvents: 'none'
                        }}
                      />
                    </g>
                  );
                }}
                activeDot={false}
              />
            </LineChart>
          </ResponsiveContainer>

          {/* Custom Tooltip */}
          {selectedPoint !== null && (() => {
            const data = getTremorData();
            const point = data[selectedPoint];
            if (!point) return null;
            const ringColor = getRingColorLogic(point.severity, point.hasContext);
            const showContext = ringColor !== "#5daf9e";

            // Calculate horizontal position based on data point index
            const dataLength = data.length;
            const positionPercent = ((selectedPoint + 0.5) / dataLength) * 100;
            
            // Clamp position to keep tooltip within bounds (with padding)
            const minPercent = 25; // Minimum 25% to keep tooltip from left edge
            const maxPercent = 75; // Maximum 75% to keep tooltip from right edge
            const clampedPercent = Math.max(minPercent, Math.min(maxPercent, positionPercent));

            return (
              <div 
                className="absolute top-2 bg-white border border-[#E5E5E5] rounded-[8px] p-3 shadow-lg z-10 transition-all duration-200"
                style={{ 
                  minWidth: '200px',
                  left: `${clampedPercent}%`,
                  transform: 'translateX(-50%)'
                }}
              >
                <h4 className="text-[13px] font-semibold text-[#1E1E1E] mb-2">
                  Tremor Event
                </h4>
                <div className="space-y-1">
                  <p className="text-[12px] text-[#6B6F76]">
                    Severity: <span className="font-semibold text-[#1E1E1E]">{point.severity.toFixed(1)}</span>
                  </p>
                  {showContext && (
                    <p className="text-[12px] text-[#6B6F76] leading-relaxed">
                      {point.context}
                    </p>
                  )}
                </div>
              </div>
            );
          })()}
        </div>

        {/* Legend */}
        <div className="mt-4 space-y-2 pt-4 border-t border-[#E5E5E5]">
          <div className="flex items-center gap-2 text-[12px]">
            <Circle className="w-3 h-3 fill-[#5daf9e] text-[#5daf9e]" />
            <span className="text-[#6B6F76]">
              Green = Baseline under normal conditions
            </span>
          </div>
          <div className="flex items-center gap-2 text-[12px]">
            <Circle className="w-3 h-3 fill-[#E6A94B] text-[#E6A94B]" />
            <span className="text-[#6B6F76]">
              Yellow = Spike with contextual influence
            </span>
          </div>
          <div className="flex items-center gap-2 text-[12px]">
            <Circle className="w-3 h-3 fill-[#D96C6C] text-[#D96C6C]" />
            <span className="text-[#6B6F76]">
              Red = Spike without contextual influence
            </span>
          </div>
        </div>
      </InfoCard>

      {/* Daily Movement Patterns */}
      <InfoCard
        infoTitle="Daily Movement Patterns"
        infoContent="This section compares symptom-related movement, physical activity, and rest quality against your personal baseline to identify meaningful changes in daily patterns."
      >
        <div className="mb-4">
          <h3 className="text-[20px] font-semibold text-[#1E1E1E] mb-1">
            Daily Movement Patterns
          </h3>
        </div>

        {/* Time Period Toggle */}
        <div className="flex gap-2 mb-4">
          {(["24H", "7D", "30D"] as TimePeriod[]).map((period) => (
            <button
              key={period}
              onClick={() => {
                setMovementPeriod(period);
                setSelectedPoint(null);
              }}
              className={`px-4 py-2 rounded-[8px] text-[14px] font-medium transition-all duration-200 ${
                movementPeriod === period
                  ? "bg-[#5daf9e] text-white"
                  : "bg-[#F7F8F6] text-[#6B6F76]"
              }`}
            >
              {period}
            </button>
          ))}
        </div>

        <div className="h-[220px] -mx-2" style={{ minHeight: '220px' }}>
          <ResponsiveContainer width="100%" height="100%" minHeight={220}>
            <BarChart
              key={`barchart-${movementPeriod}`}
              data={getMovementData()}
              margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
            >
              <CartesianGrid 
                strokeDasharray="3 3" 
                stroke="#E5E5E5" 
                vertical={false}
              />
              <XAxis
                dataKey="name"
                tick={{ fill: "#6B6F76", fontSize: 12 }}
                axisLine={{ stroke: "#E5E5E5" }}
              />
              <YAxis
                domain={[0, 100]}
                tick={false}
                axisLine={false}
                width={0}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #E5E5E5",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <ReferenceLine
                y={70}
                stroke="#6B6F76"
                strokeDasharray="3 3"
                strokeOpacity={0.5}
              />
              <Bar key={`${movementPeriod}-movement-bar`} dataKey="movement" fill="#6B6F76" radius={[4, 4, 0, 0]} />
              <Bar key={`${movementPeriod}-activity-bar`} dataKey="activity" fill="#5daf9e" radius={[4, 4, 0, 0]} />
              <Bar key={`${movementPeriod}-rest-bar`} dataKey="rest" fill="#8A8E95" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="mt-4 flex justify-around text-[12px]">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#6B6F76] rounded" />
            <span className="text-[#6B6F76]">Movement</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#5daf9e] rounded" />
            <span className="text-[#6B6F76]">Activity</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#8A8E95] rounded" />
            <span className="text-[#6B6F76]">Rest Quality</span>
          </div>
        </div>
      </InfoCard>

      {/* Sleep Section */}
      <InfoCard>
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <h3 className="text-[20px] font-semibold text-[#1E1E1E]">
              Sleep Quality
            </h3>
            <InfoBubble
              title="Sleep Quality"
              content="Sleep duration, movement, and quality are estimated using overnight wearable motion tracking and pattern analysis. Averages are calculated over your selected time period."
            />
          </div>

          {/* Time Period Toggle */}
          <div className="flex gap-2">
            {(["24H", "7D", "30D"] as TimePeriod[]).map((period) => (
              <button
                key={period}
                onClick={() => setSleepPeriod(period)}
                className={`px-3 py-1.5 rounded-[8px] text-[13px] font-medium transition-all duration-200 ${
                  sleepPeriod === period
                    ? "bg-[#5daf9e] text-white"
                    : "bg-[#F7F8F6] text-[#6B6F76]"
                }`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>

        {/* Metric Blocks */}
        <div className="grid grid-cols-3 gap-3">
          {/* Hours Slept */}
          <div className="bg-[#F7F8F6] rounded-[12px] p-4 text-center">
            <p className="text-[13px] text-[#6B6F76] mb-2">Hours Slept</p>
            <p className="text-[24px] font-semibold text-[#1E1E1E]">
              {getSleepData().hours}
            </p>
          </div>

          {/* Quality */}
          <div className="bg-[#F7F8F6] rounded-[12px] p-4 text-center">
            <p className="text-[13px] text-[#6B6F76] mb-2">Quality</p>
            <p 
              className="text-[24px] font-semibold"
              style={{ color: getQualityColor(getSleepData().quality) }}
            >
              {getSleepData().quality}
            </p>
          </div>

          {/* Movement */}
          <div className="bg-[#F7F8F6] rounded-[12px] p-4 text-center">
            <p className="text-[13px] text-[#6B6F76] mb-2">Movement</p>
            <p 
              className="text-[24px] font-semibold"
              style={{ color: getMovementColor(getSleepData().movement) }}
            >
              {getSleepData().movement}
            </p>
          </div>
        </div>

        {/* Caption for averages */}
        {sleepPeriod !== "24H" && (
          <p className="text-[14px] text-[#6B6F76] text-center mt-4">
            Averages over the past {sleepPeriod === "7D" ? "7" : "30"} days.
          </p>
        )}
      </InfoCard>

      {/* Your Experience */}
      <InfoCard
        infoTitle="Your Experience"
        infoContent="This daily event log tracks moments when you felt particularly good or experienced challenges. Color coding indicates the estimated impact on your symptoms: green shows minimal impact, yellow indicates moderate influence, and red marks high-impact events to discuss with your care team."
      >
        <div className="flex gap-3 mb-4">
          <div 
            className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-200"
            style={{ 
              backgroundColor: `${getMostRecentImpactColor()}20`
            }}
          >
            <Smile 
              className="w-5 h-5 transition-colors duration-200" 
              strokeWidth={2}
              style={{ color: getMostRecentImpactColor() }}
            />
          </div>
          <div className="flex-1">
            <h3 className="text-[20px] font-semibold text-[#1E1E1E] mb-1">
              Your Experience
            </h3>
            <p className="text-[13px] text-[#6B6F76]">Daily event log</p>
          </div>
        </div>

        <div className="space-y-3">
          {experienceLog.map((entry, index) => (
            <div
              key={index}
              className="flex items-start gap-3 py-2 border-b border-[#F7F8F6] last:border-0"
            >
              <span className="text-[13px] text-[#6B6F76] min-w-[90px]">
                {entry.time}
              </span>
              <span
                className="text-[14px] font-medium"
                style={{ color: getImpactColor(entry.impact) }}
              >
                {entry.state}
              </span>
            </div>
          ))}
        </div>

        {/* Color legend */}
        <div className="mt-4 pt-4 border-t border-[#E5E5E5] space-y-1">
          <div className="flex items-center gap-2 text-[12px]">
            <Circle className="w-3 h-3 fill-[#5daf9e] text-[#5daf9e]" />
            <span className="text-[#6B6F76]">Green = Minimal impact on symptoms</span>
          </div>
          <div className="flex items-center gap-2 text-[12px]">
            <Circle className="w-3 h-3 fill-[#E6A94B] text-[#E6A94B]" />
            <span className="text-[#6B6F76]">Yellow = Moderate impact</span>
          </div>
          <div className="flex items-center gap-2 text-[12px]">
            <Circle className="w-3 h-3 fill-[#D96C6C] text-[#D96C6C]" />
            <span className="text-[#6B6F76]">Red = High impact — avoid if possible</span>
          </div>
        </div>
      </InfoCard>
    </div>
  );
}