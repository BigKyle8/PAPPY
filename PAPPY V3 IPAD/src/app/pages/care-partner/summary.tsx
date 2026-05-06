import { useState } from "react";
import { InfoCard } from "../../components/info-card";
import { InfoBubble } from "../../components/info-bubble";
import { AlertCircle, TrendingUp, TrendingDown, Minus, Target } from "lucide-react";

type TimePeriod = "24H" | "7D" | "30D";

interface HealthCategory {
  name: string;
  rating: {
    "24H": number;
    "7D": number;
    "30D": number;
  };
  trend: {
    "24H": "up" | "down-mild" | "down-significant" | "stable";
    "7D": "up" | "down-mild" | "down-significant" | "stable";
    "30D": "up" | "down-mild" | "down-significant" | "stable";
  };
  context: {
    "24H": string;
    "7D": string;
    "30D": string;
  };
  attention: {
    "24H": string;
    "7D": string;
    "30D": string;
  };
}

const healthData: HealthCategory[] = [
  {
    name: "Tremor",
    rating: {
      "24H": 4,
      "7D": 3,
      "30D": 2
    },
    trend: {
      "24H": "down-mild",
      "7D": "stable",
      "30D": "up"
    },
    context: {
      "24H": "Tremor severity increased this afternoon, likely influenced by elevated stress levels. Right-hand tremor peaked at 3:00 PM.",
      "7D": "Tremor severity was moderately elevated this week, primarily on days with poor sleep. Pattern suggests sleep quality correlation.",
      "30D": "Tremor severity has remained stable over the past month with minor stress-related fluctuations."
    },
    attention: {
      "24H": "Monitor stress levels through evening. Consider relaxation techniques if tremor persists.",
      "7D": "Focus on improving sleep consistency. Note tremor patterns on well-rested versus tired days.",
      "30D": "Continue current medication schedule. Overall stability is positive."
    }
  },
  {
    name: "Activity",
    rating: {
      "24H": 1,
      "7D": 1,
      "30D": 1
    },
    trend: {
      "24H": "up",
      "7D": "up",
      "30D": "up"
    },
    context: {
      "24H": "Physical activity today shows strong engagement with 8,200 steps completed. Morning walk lasted 25 minutes at steady pace.",
      "7D": "Physical activity increased by 15% this week. Daily walks have become more consistent, averaging 7,500 steps per day.",
      "30D": "Physical activity has improved significantly this month with consistent daily movement. Step count increased 20% from previous month."
    },
    attention: {
      "24H": "Excellent activity level today. Maintain hydration and rest periods between activities.",
      "7D": "Encourage maintaining this positive trend. Consider adding variety to walking routes for engagement.",
      "30D": "Celebrate this achievement. Gradual increases are ideal for sustained improvement."
    }
  },
  {
    name: "Stress",
    rating: {
      "24H": 3,
      "7D": 2,
      "30D": 1
    },
    trend: {
      "24H": "down-mild",
      "7D": "stable",
      "30D": "stable"
    },
    context: {
      "24H": "Stress levels elevated between 2-4 PM today, correlating with afternoon medication timing. Currently returned to baseline.",
      "7D": "Stress levels remain low and manageable this week. Sleep quality and medication adherence support this stability.",
      "30D": "Stress levels have been consistently low this month. Breathing exercise routine may be contributing to stability."
    },
    attention: {
      "24H": "Note if afternoon elevation pattern continues. May indicate medication adjustment window.",
      "7D": "No immediate concerns. Continue current stress management practices.",
      "30D": "Excellent long-term stability. Current coping strategies are effective."
    }
  },
  {
    name: "Gait & Fall Risk",
    rating: {
      "24H": 2,
      "7D": 2,
      "30D": 1
    },
    trend: {
      "24H": "stable",
      "7D": "stable",
      "30D": "up"
    },
    context: {
      "24H": "Gait pattern stable today with normal stride length and pace. No balance concerns detected during daily activities.",
      "7D": "Gait patterns stable this week with consistent movement quality. No falls or near-falls detected.",
      "30D": "Gait patterns stable over the past month. No falls detected in 30 days."
    },
    attention: {
      "24H": "Continue monitoring balance during transitions. Ensure clear pathways remain obstacle-free.",
      "7D": "Stability is positive. Continue monitoring during medication adjustments.",
      "30D": "Excellent safety record. Maintain current environmental modifications and movement practices."
    }
  },
  {
    name: "Sleep",
    rating: {
      "24H": 1,
      "7D": 1,
      "30D": 2
    },
    trend: {
      "24H": "up",
      "7D": "up",
      "30D": "stable"
    },
    context: {
      "24H": "Sleep quality last night was excellent with 7.5 hours and only one brief interruption. Deep sleep phase extended.",
      "7D": "Sleep quality has improved this week to 7-8 hours per night with minimal interruptions. Bedtime routine showing positive effect.",
      "30D": "Sleep quality has been consistently strong this month, averaging 7.5 hours nightly. Current sleep routine is working well."
    },
    attention: {
      "24H": "Great sleep quality. Note what worked well to replicate tonight.",
      "7D": "Continue current bedtime routine. Consistency is supporting quality rest.",
      "30D": "Sleep improvements are benefiting overall health. Maintain current schedule and environment."
    }
  },
  {
    name: "Medication Adherence",
    rating: {
      "24H": 1,
      "7D": 1,
      "30D": 1
    },
    trend: {
      "24H": "stable",
      "7D": "stable",
      "30D": "stable"
    },
    context: {
      "24H": "All medications taken on schedule today. Morning dose at 8:15 AM, afternoon dose at 2:00 PM as prescribed.",
      "7D": "100% adherence this week. All doses taken on schedule with no missed medications.",
      "30D": "Excellent adherence pattern this month with 98% on-time doses. One delayed dose on March 15th, otherwise perfect compliance."
    },
    attention: {
      "24H": "Perfect adherence today. Reminder system is working effectively.",
      "7D": "Excellent adherence pattern. Continue current reminder and routine.",
      "30D": "Outstanding consistency. Current medication management system is highly effective."
    }
  }
];

export function SummaryPage() {
  const [period, setPeriod] = useState<TimePeriod>("7D");

  const getRatingColor = (rating: number) => {
    if (rating === 1) return "#5daf9e";
    if (rating === 2) return "#5daf9e";
    if (rating === 3) return "#E6A94B";
    if (rating === 4) return "#E6A94B";
    return "#D96C6C";
  };

  const getRatingBg = (rating: number) => {
    if (rating === 1) return "#5daf9e20";
    if (rating === 2) return "#5daf9e20";
    if (rating === 3) return "#E6A94B20";
    if (rating === 4) return "#E6A94B20";
    return "#D96C6C20";
  };

  const getRatingLabel = (rating: number) => {
    if (rating === 1) return "Stable";
    if (rating === 2) return "Good";
    if (rating === 3) return "Monitor";
    if (rating === 4) return "Attention";
    return "Action Needed";
  };

  const getTrendIcon = (trend: string) => {
    if (trend === "up") return <TrendingUp className="w-8 h-8 text-[#5daf9e]" />;
    if (trend === "down-mild")
      return <TrendingDown className="w-8 h-8 text-[#E6A94B]" />;
    if (trend === "down-significant")
      return <TrendingDown className="w-8 h-8 text-[#D96C6C]" />;
    return <Minus className="w-8 h-8 text-[#5daf9e]" />;
  };

  return (
    <div className="px-20 py-16 pb-56 space-y-14">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-[52px] font-bold text-[#1E1E1E]">Summary</h1>
        <p className="text-[22px] text-[#6B6F76] mt-4">Health overview report</p>
      </div>

      {/* Time Period Toggle */}
      <div className="flex gap-5">
        {(["24H", "7D", "30D"] as TimePeriod[]).map((p) => (
          <button
            key={p}
            onClick={() => setPeriod(p)}
            className={`px-10 py-5 rounded-[16px] text-[22px] font-medium transition-all duration-200 ${
              period === p
                ? "bg-[#5daf9e] text-white"
                : "bg-white text-[#6B6F76]"
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Emergency Alert (conditional) */}
      {false && (
        <div className="bg-[#D96C6C] rounded-[24px] p-8 flex items-start gap-6">
          <AlertCircle className="w-10 h-10 text-white flex-shrink-0 mt-1" />
          <div>
            <p className="text-white text-[24px] font-semibold mb-3">
              Fall detected today at 2:30 PM
            </p>
            <p className="text-white/90 text-[20px]">
              Emergency contact was notified. Person reported feeling okay.
            </p>
          </div>
        </div>
      )}

      {/* Weekly Challenge Section */}
      <div className="space-y-8">
        <div className="flex items-center gap-3">
          <h2 className="text-[36px] font-semibold text-[#1E1E1E]">
            Weekly Challenge
          </h2>
          <InfoBubble
            title="Weekly Challenge"
            content="Weekly challenges are personalized recommendations designed to support symptom management through small, achievable lifestyle adjustments. Track progress and encourage continuation of positive habits."
          />
        </div>

        <InfoCard>
          <div className="flex gap-8 mb-8">
            <div className="w-24 h-24 rounded-full bg-[#E6A94B]/10 flex items-center justify-center flex-shrink-0">
              <Target className="w-12 h-12 text-[#E6A94B]" strokeWidth={2} />
            </div>
            <div className="flex-1">
              <p className="text-[24px] text-[#1E1E1E]">
                Add a 10-minute walk daily
              </p>
            </div>
          </div>
          <div className="bg-[#F7F8F6] rounded-[18px] p-8">
            <div className="flex justify-between items-center mb-5">
              <span className="text-[20px] text-[#6B6F76]">Progress</span>
              <span className="text-[20px] font-medium text-[#1E1E1E]">
                2 of 7 days
              </span>
            </div>
            <div className="w-full h-5 bg-white rounded-full overflow-hidden">
              <div
                className="h-full bg-[#5daf9e] rounded-full"
                style={{ width: "28%" }}
              />
            </div>
            <p className="text-[20px] text-[#6B6F76] mt-5">
              Completing this challenge may help improve motor function.
            </p>
          </div>
        </InfoCard>
      </div>

      {/* Health Categories */}
      <div className="space-y-8">
        <div className="flex items-center gap-3">
          <h2 className="text-[36px] font-semibold text-[#1E1E1E]">
            Health Overview
          </h2>
          <InfoBubble
            title="Health Overview"
            content="This section summarizes changes in symptoms, activity, sleep, and medication adherence to help identify trends and areas that may require attention. Each category is rated on a 1-5 scale with contextual information and trend indicators."
          />
        </div>

        {healthData.map((category, index) => (
          <InfoCard key={index}>
            <div className="flex items-start justify-between mb-8">
              <div className="flex-1">
                <div className="flex items-center gap-5 mb-5">
                  <h3 className="text-[28px] font-medium text-[#1E1E1E]">
                    {category.name}
                  </h3>
                  {getTrendIcon(category.trend[period])}
                </div>
                <div className="flex items-center gap-5">
                  <div
                    className="px-8 py-4 rounded-[14px] text-[20px] font-medium"
                    style={{
                      backgroundColor: getRatingBg(category.rating[period]),
                      color: getRatingColor(category.rating[period]),
                    }}
                  >
                    {getRatingLabel(category.rating[period])}
                  </div>
                  <span className="text-[20px] text-[#6B6F76]">
                    Rating: {category.rating[period]}/5
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <p className="text-[20px] text-[#6B6F76] font-medium mb-4">
                  Context
                </p>
                <p className="text-[22px] text-[#1E1E1E] leading-relaxed">
                  {category.context[period]}
                </p>
              </div>
              <div>
                <p className="text-[20px] text-[#6B6F76] font-medium mb-4">
                  What to pay attention to
                </p>
                <p className="text-[22px] text-[#1E1E1E] leading-relaxed">
                  {category.attention[period]}
                </p>
              </div>
            </div>
          </InfoCard>
        ))}
      </div>
    </div>
  );
}