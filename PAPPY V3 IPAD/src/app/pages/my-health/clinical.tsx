import { useState } from "react";
import { InfoCard } from "../../components/info-card";
import { InfoBubble } from "../../components/info-bubble";
import {
  Calendar,
  Plus,
  Check,
  Activity,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  FileText,
} from "lucide-react";

type TimePeriod = "24H" | "7D" | "30D";

interface Appointment {
  id: number;
  type: string;
  date: string;
  checklist: string[];
  completed: string[];
  notes: string;
}

export function ClinicalPage() {
  const [showAddAppointment, setShowAddAppointment] = useState(false);
  const [expandedTimeline, setExpandedTimeline] = useState(false);
  const [metricsPeriod, setMetricsPeriod] = useState<TimePeriod>("24H");
  const [showExportModal, setShowExportModal] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [selectedStartDate, setSelectedStartDate] = useState("");
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: 1,
      type: "Neurologist",
      date: "March 15, 2026",
      checklist: [
        "Tremor review",
        "Medication review",
        "Gait assessment",
        "Fall risk review",
      ],
      completed: [],
      notes: "",
    },
  ]);

  const toggleChecklistItem = (appointmentId: number, item: string) => {
    setAppointments((prev) =>
      prev.map((apt) => {
        if (apt.id === appointmentId) {
          const isCompleted = apt.completed.includes(item);
          return {
            ...apt,
            completed: isCompleted
              ? apt.completed.filter((i) => i !== item)
              : [...apt.completed, item],
          };
        }
        return apt;
      })
    );
  };

  const timelineData = [
    { date: "Feb 26, 9:00 AM", severity: 1.8, context: "After morning walk" },
    { date: "Feb 26, 12:00 PM", severity: 2.3, context: "Before medication" },
    { date: "Feb 26, 3:00 PM", severity: 1.5, context: "After medication" },
    { date: "Feb 25, 9:00 AM", severity: 2.1, context: "Morning baseline" },
    { date: "Feb 25, 1:00 PM", severity: 2.5, context: "Elevated stress" },
    { date: "Feb 25, 6:00 PM", severity: 1.9, context: "Evening calm" },
  ];

  const getSeverityColor = (severity: number) => {
    if (severity < 2) return "#5daf9e";
    if (severity < 3) return "#E6A94B";
    return "#D96C6C";
  };

  const getSeverityBg = (severity: number) => {
    if (severity < 2) return "#5daf9e20";
    if (severity < 3) return "#E6A94B20";
    return "#D96C6C20";
  };

  // Clinical Metrics Data
  const clinicalMetrics = {
    "24H": {
      tremorAmplitude: { avg: 2.1, high: 3.2, low: 1.5, vsBaseline: -5 },
      tremorFrequency: { avg: 3.2, high: 5.1, low: 1.8, vsBaseline: 2 },
      dyskinesiaDuration: { avg: 12, high: 18, low: 6, vsBaseline: 8 },
      gaitVariability: { avg: 1.8, high: 2.3, low: 1.4, vsBaseline: -3 },
      freezeEpisodes: { count: 2, highestDay: null, vsBaseline: 0 },
      medicationAdherence: { percent: 95, missed: 1, onTime: 92, vsBaseline: 3 },
      symptomStability: { index: 0.82, vsBaseline: 5 },
      fallRisk: { score: 2.1, vsBaseline: -8 },
    },
    "7D": {
      tremorAmplitude: { avg: 2.0, high: 2.8, low: 1.6, vsBaseline: -8 },
      tremorFrequency: { avg: 2.8, high: 4.2, low: 1.5, vsBaseline: -2 },
      dyskinesiaDuration: { avg: 10, high: 15, low: 5, vsBaseline: 5 },
      gaitVariability: { avg: 1.7, high: 2.1, low: 1.3, vsBaseline: -5 },
      freezeEpisodes: { count: 8, highestDay: 3, vsBaseline: -5 },
      medicationAdherence: { percent: 94, missed: 3, onTime: 90, vsBaseline: 2 },
      symptomStability: { index: 0.85, vsBaseline: 7 },
      fallRisk: { score: 1.9, vsBaseline: -12 },
    },
    "30D": {
      tremorAmplitude: { avg: 2.2, high: 3.0, low: 1.7, vsBaseline: -3 },
      tremorFrequency: { avg: 3.0, high: 4.5, low: 1.6, vsBaseline: 0 },
      dyskinesiaDuration: { avg: 11, high: 16, low: 6, vsBaseline: 6 },
      gaitVariability: { avg: 1.9, high: 2.4, low: 1.5, vsBaseline: -2 },
      freezeEpisodes: { count: 28, highestDay: 4, vsBaseline: -8 },
      medicationAdherence: { percent: 92, missed: 12, onTime: 88, vsBaseline: 0 },
      symptomStability: { index: 0.80, vsBaseline: 3 },
      fallRisk: { score: 2.0, vsBaseline: -10 },
    },
  };

  const getComparisonColor = (vsBaseline: number) => {
    if (vsBaseline <= -5) return "#5daf9e";
    if (vsBaseline >= 5) return "#D96C6C";
    return "#E6A94B";
  };

  const getMetrics = () => clinicalMetrics[metricsPeriod];

  const handleGenerateReport = () => {
    setShowExportModal(false);
    setShowConfirmation(true);
    
    // Auto-hide confirmation after 3.5 seconds
    setTimeout(() => {
      setShowConfirmation(false);
    }, 3500);
  };

  return (
    <div className="px-5 py-6 pb-24 space-y-6">
      {/* Header */}
      <div className="mb-2">
        <h1 className="text-[28px] font-bold text-[#1E1E1E]">Clinical</h1>
        <p className="text-[14px] text-[#6B6F76] mt-1">
          Appointment tracking & detailed data
        </p>
      </div>

      {/* Appointment Schedule */}
      <InfoCard
        infoTitle="Appointments"
        infoContent="Track upcoming medical appointments and prepare discussion topics for your healthcare visits. Checklists help ensure important symptoms and concerns are addressed during your appointments."
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#5daf9e]/10 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-[#5daf9e]" strokeWidth={2} />
            </div>
            <h3 className="text-[20px] font-semibold text-[#1E1E1E]">
              Appointments
            </h3>
          </div>
          <button
            onClick={() => setShowAddAppointment(!showAddAppointment)}
            className="w-8 h-8 rounded-full bg-[#5daf9e] flex items-center justify-center hover:bg-[#3D7158] transition-colors"
          >
            <Plus className="w-5 h-5 text-white" strokeWidth={2} />
          </button>
        </div>

        {showAddAppointment && (
          <div className="mb-4 p-4 bg-[#F7F8F6] rounded-[10px] space-y-3">
            <div>
              <label className="block text-[13px] text-[#6B6F76] mb-1">
                Appointment Type
              </label>
              <select className="w-full h-10 px-3 bg-white rounded-[8px] text-[14px] text-[#1E1E1E] border border-[#E5E5E5]">
                <option>Neurologist</option>
                <option>General Practitioner</option>
                <option>Physical Therapist</option>
                <option>Occupational Therapist</option>
              </select>
            </div>
            <div>
              <label className="block text-[13px] text-[#6B6F76] mb-1">
                Date
              </label>
              <input
                type="date"
                className="w-full h-10 px-3 bg-white rounded-[8px] text-[14px] text-[#1E1E1E] border border-[#E5E5E5]"
              />
            </div>
            <button className="w-full h-10 bg-[#5daf9e] text-white rounded-[8px] font-medium hover:bg-[#3D7158] transition-colors">
              Add Appointment
            </button>
          </div>
        )}

        {/* Appointments List */}
        <div className="space-y-4">
          {appointments.map((apt) => (
            <div
              key={apt.id}
              className="p-4 bg-[#F7F8F6] rounded-[10px] space-y-3"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-[16px] font-medium text-[#1E1E1E]">
                    {apt.type}
                  </h4>
                  <p className="text-[13px] text-[#6B6F76] mt-1">{apt.date}</p>
                </div>
                <span className="text-[12px] text-[#5daf9e] bg-[#5daf9e]/10 px-2 py-1 rounded-[6px]">
                  Upcoming
                </span>
              </div>

              {/* Checklist */}
              <div className="space-y-2">
                <p className="text-[13px] font-medium text-[#6B6F76]">
                  Suggested checklist:
                </p>
                {apt.checklist.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => toggleChecklistItem(apt.id, item)}
                    className="flex items-center gap-3 w-full text-left"
                  >
                    <div
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                        apt.completed.includes(item)
                          ? "border-[#5daf9e] bg-[#5daf9e]"
                          : "border-[#6B6F76]"
                      }`}
                    >
                      {apt.completed.includes(item) && (
                        <Check className="w-3 h-3 text-white" strokeWidth={3} />
                      )}
                    </div>
                    <span
                      className={`text-[14px] ${
                        apt.completed.includes(item)
                          ? "text-[#6B6F76] line-through"
                          : "text-[#1E1E1E]"
                      }`}
                    >
                      {item}
                    </span>
                  </button>
                ))}
              </div>

              {/* Notes */}
              <div>
                <label className="block text-[13px] text-[#6B6F76] mb-1">
                  Additional notes
                </label>
                <textarea
                  placeholder="Add any notes for this appointment..."
                  className="w-full h-20 px-3 py-2 bg-white rounded-[8px] text-[14px] text-[#1E1E1E] border border-[#E5E5E5] resize-none"
                  defaultValue={apt.notes}
                />
              </div>
            </div>
          ))}
        </div>
      </InfoCard>

      {/* Clinical Metrics Summary */}
      <div
        className="bg-[#DDE3D9] rounded-[16px] p-5 relative"
        style={{
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
          border: "1px solid #C8CFBF",
        }}
      >
        {/* Info Bubble */}
        <div className="absolute top-4 right-4 z-10">
          <InfoBubble
            title="Clinical Metrics Summary"
            content="This section contains detailed clinical metrics intended for review by healthcare professionals. Data includes tremor amplitude, frequency, dyskinesia duration, gait variability, and medication adherence tracked over your selected time period."
          />
        </div>

        {/* Title with Icon */}
        <div className="flex items-center gap-3 mb-2">
          <ClipboardList className="w-5 h-5 text-[#8B8F94]" strokeWidth={1.5} />
          <h3 className="text-[20px] font-semibold text-[#1E1E1E]">
            Clinical Metrics Summary
          </h3>
        </div>

        {/* Subtitle and Time Period Toggle on same line */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-[14px] text-[#6B6F76]">
            For clinician use only.
          </p>

          {/* Time Period Toggle */}
          <div className="flex gap-2">
            {(["24H", "7D", "30D"] as TimePeriod[]).map((period) => (
              <button
                key={period}
                onClick={() => setMetricsPeriod(period)}
                className={`px-3 py-1.5 rounded-[8px] text-[13px] font-medium transition-all duration-200 ${
                  metricsPeriod === period
                    ? "bg-[#5daf9e] text-white"
                    : "bg-[#F7F8F6] text-[#6B6F76]"
                }`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-3">
          {/* Tremor Amplitude */}
          <div className="bg-[#F7F8F6] rounded-[10px] p-3">
            <p className="text-[13px] text-[#6B6F76] mb-1">Tremor Amplitude</p>
            <p className="text-[22px] font-semibold text-[#1E1E1E]">
              {getMetrics().tremorAmplitude.avg}
            </p>
            <div className="text-[12px] text-[#6B6F76] mt-1 space-y-0.5">
              <p>High: {getMetrics().tremorAmplitude.high}</p>
              <p>Low: {getMetrics().tremorAmplitude.low}</p>
            </div>
            <p
              className="text-[12px] font-medium mt-1.5"
              style={{ color: getComparisonColor(getMetrics().tremorAmplitude.vsBaseline) }}
            >
              {getMetrics().tremorAmplitude.vsBaseline > 0 ? "+" : ""}
              {getMetrics().tremorAmplitude.vsBaseline}% vs baseline
            </p>
          </div>

          {/* Tremor Frequency */}
          <div className="bg-[#F7F8F6] rounded-[10px] p-3">
            <p className="text-[13px] text-[#6B6F76] mb-1">Tremor Frequency</p>
            <p className="text-[22px] font-semibold text-[#1E1E1E]">
              {getMetrics().tremorFrequency.avg} /hr
            </p>
            <div className="text-[12px] text-[#6B6F76] mt-1 space-y-0.5">
              <p>Highest: {getMetrics().tremorFrequency.high}</p>
              <p>Lowest: {getMetrics().tremorFrequency.low}</p>
            </div>
            <p
              className="text-[12px] font-medium mt-1.5"
              style={{ color: getComparisonColor(getMetrics().tremorFrequency.vsBaseline) }}
            >
              {getMetrics().tremorFrequency.vsBaseline > 0 ? "+" : ""}
              {getMetrics().tremorFrequency.vsBaseline}% vs baseline
            </p>
          </div>

          {/* Dyskinesia Duration */}
          <div className="bg-[#F7F8F6] rounded-[10px] p-3">
            <p className="text-[13px] text-[#6B6F76] mb-1">Dyskinesia Duration</p>
            <p className="text-[22px] font-semibold text-[#1E1E1E]">
              {getMetrics().dyskinesiaDuration.avg} min/{metricsPeriod === "24H" ? "hr" : "day"}
            </p>
            <div className="text-[12px] text-[#6B6F76] mt-1 space-y-0.5">
              <p>High: {getMetrics().dyskinesiaDuration.high}</p>
              <p>Low: {getMetrics().dyskinesiaDuration.low}</p>
            </div>
            <p
              className="text-[12px] font-medium mt-1.5"
              style={{ color: getComparisonColor(getMetrics().dyskinesiaDuration.vsBaseline) }}
            >
              {getMetrics().dyskinesiaDuration.vsBaseline > 0 ? "+" : ""}
              {getMetrics().dyskinesiaDuration.vsBaseline}% vs baseline
            </p>
          </div>

          {/* Gait Variability Index */}
          <div className="bg-[#F7F8F6] rounded-[10px] p-3">
            <p className="text-[13px] text-[#6B6F76] mb-1">Gait Variability Index</p>
            <p className="text-[22px] font-semibold text-[#1E1E1E]">
              {getMetrics().gaitVariability.avg}
            </p>
            <div className="text-[12px] text-[#6B6F76] mt-1 space-y-0.5">
              <p>High: {getMetrics().gaitVariability.high}</p>
              <p>Low: {getMetrics().gaitVariability.low}</p>
            </div>
            <p
              className="text-[12px] font-medium mt-1.5"
              style={{ color: getComparisonColor(getMetrics().gaitVariability.vsBaseline) }}
            >
              {getMetrics().gaitVariability.vsBaseline > 0 ? "+" : ""}
              {getMetrics().gaitVariability.vsBaseline}% vs baseline
            </p>
          </div>

          {/* Freeze Episodes */}
          <div className="bg-[#F7F8F6] rounded-[10px] p-3">
            <p className="text-[13px] text-[#6B6F76] mb-1">Freeze Episodes</p>
            <p className="text-[22px] font-semibold text-[#1E1E1E]">
              {getMetrics().freezeEpisodes.count}
            </p>
            {getMetrics().freezeEpisodes.highestDay && (
              <div className="text-[12px] text-[#6B6F76] mt-1">
                <p>Highest day: {getMetrics().freezeEpisodes.highestDay}</p>
              </div>
            )}
            <p
              className="text-[12px] font-medium mt-1.5"
              style={{ color: getComparisonColor(getMetrics().freezeEpisodes.vsBaseline) }}
            >
              {getMetrics().freezeEpisodes.vsBaseline > 0 ? "+" : ""}
              {getMetrics().freezeEpisodes.vsBaseline}% vs baseline
            </p>
          </div>

          {/* Medication Adherence */}
          <div className="bg-[#F7F8F6] rounded-[10px] p-3">
            <p className="text-[13px] text-[#6B6F76] mb-1">Medication Adherence</p>
            <p className="text-[22px] font-semibold text-[#1E1E1E]">
              {getMetrics().medicationAdherence.percent}%
            </p>
            <div className="text-[12px] text-[#6B6F76] mt-1 space-y-0.5">
              <p>Missed doses: {getMetrics().medicationAdherence.missed}</p>
              <p>On-time rate: {getMetrics().medicationAdherence.onTime}%</p>
            </div>
            <p
              className="text-[12px] font-medium mt-1.5"
              style={{ color: getComparisonColor(getMetrics().medicationAdherence.vsBaseline) }}
            >
              {getMetrics().medicationAdherence.vsBaseline > 0 ? "+" : ""}
              {getMetrics().medicationAdherence.vsBaseline}% vs baseline
            </p>
          </div>

          {/* Symptom Stability Index */}
          <div className="bg-[#F7F8F6] rounded-[10px] p-3">
            <p className="text-[13px] text-[#6B6F76] mb-1">Symptom Stability Index</p>
            <p className="text-[22px] font-semibold text-[#1E1E1E]">
              {getMetrics().symptomStability.index}
            </p>
            <p
              className="text-[12px] font-medium mt-1.5"
              style={{ color: getComparisonColor(getMetrics().symptomStability.vsBaseline) }}
            >
              {getMetrics().symptomStability.vsBaseline > 0 ? "+" : ""}
              {getMetrics().symptomStability.vsBaseline}% vs baseline
            </p>
          </div>

          {/* Fall Risk Score */}
          <div className="bg-[#F7F8F6] rounded-[10px] p-3">
            <p className="text-[13px] text-[#6B6F76] mb-1">Fall Risk Score</p>
            <p className="text-[22px] font-semibold text-[#1E1E1E]">
              {getMetrics().fallRisk.score}
            </p>
            <p
              className="text-[12px] font-medium mt-1.5"
              style={{ color: getComparisonColor(getMetrics().fallRisk.vsBaseline) }}
            >
              {getMetrics().fallRisk.vsBaseline > 0 ? "+" : ""}
              {getMetrics().fallRisk.vsBaseline}% vs baseline
            </p>
          </div>
        </div>
      </div>

      {/* Detailed Tremor Timeline */}
      <div
        className="bg-[#DDE3D9] rounded-[16px] p-5"
        style={{
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
          border: "1px solid #C8CFBF",
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <Activity className="w-5 h-5 text-[#8B8F94]" strokeWidth={1.5} />
              <h3 className="text-[20px] font-semibold text-[#1E1E1E]">
                Tremor Timeline
              </h3>
            </div>
            <p className="text-[14px] text-[#6B6F76] ml-8">
              Detailed event log for clinical review.
            </p>
          </div>
          <button
            onClick={() => setExpandedTimeline(!expandedTimeline)}
            className="text-[#6B6F76]"
          >
            {expandedTimeline ? (
              <ChevronUp className="w-5 h-5" />
            ) : (
              <ChevronDown className="w-5 h-5" />
            )}
          </button>
        </div>

        <div className="space-y-3">
          {(expandedTimeline ? timelineData : timelineData.slice(0, 3)).map(
            (entry, index) => (
              <div
                key={index}
                className="flex items-start gap-3 pb-3 border-b border-[#F7F8F6] last:border-0"
              >
                <div className="flex flex-col items-center gap-1 pt-1">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{
                      backgroundColor: getSeverityBg(entry.severity),
                      color: getSeverityColor(entry.severity),
                    }}
                  >
                    <span className="text-[13px] font-semibold">
                      {entry.severity.toFixed(1)}
                    </span>
                  </div>
                  {index < (expandedTimeline ? timelineData.length - 1 : 2) && (
                    <div className="w-[2px] h-8 bg-[#E5E5E5]" />
                  )}
                </div>
                <div className="flex-1 pt-1">
                  <p className="text-[14px] text-[#1E1E1E] font-medium">
                    {entry.date}
                  </p>
                  <p className="text-[13px] text-[#6B6F76] mt-1">
                    {entry.context}
                  </p>
                </div>
              </div>
            )
          )}
        </div>

        {!expandedTimeline && timelineData.length > 3 && (
          <button
            onClick={() => setExpandedTimeline(true)}
            className="w-full mt-3 text-[13px] text-[#5daf9e] font-medium"
          >
            Show more entries
          </button>
        )}
      </div>

      {/* Export Clinical Report */}
      <div
        className="bg-[#DDE3D9] rounded-[16px] p-5"
        style={{
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
          border: "1px solid #C8CFBF",
        }}
      >
        <div className="flex items-center gap-3 mb-2">
          <FileText className="w-5 h-5 text-[#8B8F94]" strokeWidth={1.5} />
          <h3 className="text-[20px] font-semibold text-[#1E1E1E]">
            Export Clinical Report
          </h3>
        </div>

        {!showConfirmation ? (
          <>
            <p className="text-[14px] text-[#6B6F76] mb-2">
              Generate a structured PDF summary for your healthcare provider.
            </p>
            <p className="text-[13px] text-[#6B6F76] mb-4">
              Exporting your data helps your doctor review trends, medication response, and symptom progression more efficiently.
            </p>

            <button
              onClick={() => setShowExportModal(true)}
              className="w-full h-12 bg-[#5daf9e] text-white rounded-[10px] font-medium hover:bg-[#3D7158] transition-colors"
              style={{ boxShadow: "0 2px 4px rgba(0, 0, 0, 0.08)" }}
            >
              Generate PDF
            </button>
          </>
        ) : (
          <div className="py-4">
            <div className="flex items-center justify-center mb-2">
              <div className="w-12 h-12 rounded-full bg-[#5daf9e]/10 flex items-center justify-center">
                <Check className="w-6 h-6 text-[#5daf9e]" strokeWidth={2.5} />
              </div>
            </div>
            <p className="text-[16px] font-medium text-[#1E1E1E] text-center mb-1">
              Clinical report successfully generated.
            </p>
            <p className="text-[14px] text-[#6B6F76] text-center">
              Your PDF is ready to share with your healthcare provider.
            </p>
          </div>
        )}
      </div>

      {/* Export Modal */}
      {showExportModal && (
        <>
          {/* Modal Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 z-50"
            onClick={() => setShowExportModal(false)}
          />

          {/* Modal Content */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-5">
            <div className="bg-white rounded-[16px] p-6 max-w-md w-full" style={{ boxShadow: "0 4px 16px rgba(0, 0, 0, 0.15)" }}>
              <h3 className="text-[20px] font-semibold text-[#1E1E1E] mb-2">
                Select Report Start Date
              </h3>
              <p className="text-[13px] text-[#6B6F76] mb-4">
                Choose a start date to avoid duplicate data from previous reports.
              </p>

              <div className="mb-5">
                <label className="block text-[13px] text-[#6B6F76] mb-2">
                  Start Date
                </label>
                <input
                  type="date"
                  value={selectedStartDate}
                  onChange={(e) => setSelectedStartDate(e.target.value)}
                  className="w-full h-12 px-4 bg-[#F7F8F6] rounded-[10px] text-[14px] text-[#1E1E1E] border border-[#E5E5E5]"
                />
                <p className="text-[12px] text-[#6B6F76] mt-2">
                  End date defaults to current day.
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowExportModal(false)}
                  className="flex-1 h-12 bg-[#F7F8F6] text-[#6B6F76] rounded-[10px] font-medium hover:bg-[#E5E5E5] transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleGenerateReport}
                  className="flex-1 h-12 bg-[#5daf9e] text-white rounded-[10px] font-medium hover:bg-[#3D7158] transition-colors"
                >
                  Generate Report
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}