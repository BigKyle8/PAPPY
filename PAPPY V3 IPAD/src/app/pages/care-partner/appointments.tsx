import { InfoCard } from "../../components/info-card";
import { InfoBubble } from "../../components/info-bubble";
import { Calendar, ChevronRight, Clock, MapPin, Plus, X, MessageCircle } from "lucide-react";
import { useState } from "react";

interface Topic {
  id: string;
  text: string;
  type?: "observation" | "question" | "concern";
}

interface Appointment {
  type: string;
  date: string;
  time: string;
  location: string;
  purpose: string;
  suggestedTopics: string[];
  discussionTopics?: Topic[];
}

const upcomingAppointments: Appointment[] = [
  {
    type: "Neurologist",
    date: "March 15, 2026",
    time: "10:00 AM",
    location: "Medical Center - Building A, Room 302",
    purpose: "Quarterly check-up and medication review",
    suggestedTopics: [
      "Review tremor patterns from past 3 months",
      "Discuss medication effectiveness",
      "Assess gait and balance",
      "Review sleep quality improvements",
    ],
  },
  {
    type: "Physical Therapist",
    date: "March 22, 2026",
    time: "2:00 PM",
    location: "Rehabilitation Center - Suite 5",
    purpose: "Balance and mobility assessment",
    suggestedTopics: [
      "Progress with daily walking challenge",
      "Review fall prevention strategies",
      "Discuss any new mobility concerns",
      "Update exercise routine",
    ],
  },
  {
    type: "General Practitioner",
    date: "April 5, 2026",
    time: "9:30 AM",
    location: "Family Health Clinic",
    purpose: "Annual physical examination",
    suggestedTopics: [
      "Overall health review",
      "Blood pressure and heart health",
      "Review of all current medications",
      "Discuss any side effects",
    ],
  },
];

export function AppointmentsPage() {
  const [appointments, setAppointments] = useState(upcomingAppointments);
  const [addingTopic, setAddingTopic] = useState<number | null>(null);
  const [newTopicText, setNewTopicText] = useState("");
  const [newTopicType, setNewTopicType] = useState<"observation" | "question" | "concern">("observation");

  const handleAddTopic = (appointmentIndex: number) => {
    if (newTopicText.trim() === "") return;
    
    const topic: Topic = {
      id: Date.now().toString(),
      text: newTopicText,
      type: newTopicType
    };

    const newAppointments = [...appointments];
    if (!newAppointments[appointmentIndex].discussionTopics) {
      newAppointments[appointmentIndex].discussionTopics = [];
    }
    newAppointments[appointmentIndex].discussionTopics!.push(topic);
    setAppointments(newAppointments);
    
    // Reset form
    setNewTopicText("");
    setNewTopicType("observation");
    setAddingTopic(null);
  };

  const handleRemoveTopic = (appointmentIndex: number, topicId: string) => {
    const newAppointments = [...appointments];
    if (newAppointments[appointmentIndex].discussionTopics) {
      newAppointments[appointmentIndex].discussionTopics = newAppointments[appointmentIndex].discussionTopics!.filter(topic => topic.id !== topicId);
    }
    setAppointments(newAppointments);
  };

  const handleCancel = () => {
    setNewTopicText("");
    setNewTopicType("observation");
    setAddingTopic(null);
  };

  return (
    <div className="px-8 py-8 pb-32 space-y-8">
      {/* Header */}
      <div className="mb-3">
        <div className="flex items-center gap-3">
          <h1 className="text-[36px] font-bold text-[#1E1E1E]">Appointments</h1>
          <InfoBubble
            title="Appointments"
            content="Track upcoming visits, recommended review topics, and observations to discuss with healthcare providers. Add your own notes to ensure important information is communicated during each visit."
          />
        </div>
        <p className="text-[16px] text-[#6B6F76] mt-2">
          Upcoming medical visits
        </p>
      </div>

      {/* Appointments List */}
      <div className="space-y-5">
        {appointments.map((apt, index) => (
          <InfoCard
            key={index}
            // Only show info bubble on first appointment card
            {...(index === 0 && {
              infoTitle: "Appointment Details",
              infoContent: "Track upcoming appointments and prepare discussion topics to share with healthcare providers. Add observations or concerns you've noticed to ensure important information is communicated during the visit."
            })}
          >
            <div className="flex items-start gap-4 mb-5">
              <div className="w-16 h-16 rounded-full bg-[#5daf9e]/10 flex items-center justify-center flex-shrink-0">
                <Calendar className="w-8 h-8 text-[#5daf9e]" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <h3 className="text-[20px] font-semibold text-[#1E1E1E] mb-2">
                  {apt.type}
                </h3>
                <div className="flex items-center gap-3 text-[15px] text-[#6B6F76]">
                  <Clock className="w-5 h-5" />
                  <span>
                    {apt.date} at {apt.time}
                  </span>
                </div>
              </div>
              <span className="text-[14px] text-[#5daf9e] bg-[#5daf9e]/10 px-3 py-2 rounded-[8px] font-medium">
                Upcoming
              </span>
            </div>

            {/* Location */}
            <div className="flex items-start gap-3 mb-5 pb-5 border-b border-[#F7F8F6]">
              <MapPin className="w-5 h-5 text-[#6B6F76] flex-shrink-0 mt-0.5" />
              <p className="text-[16px] text-[#6B6F76]">{apt.location}</p>
            </div>

            {/* Purpose */}
            <div className="mb-5">
              <p className="text-[15px] font-medium text-[#6B6F76] mb-2">
                Purpose
              </p>
              <p className="text-[16px] text-[#1E1E1E]">{apt.purpose}</p>
            </div>

            {/* Suggested Topics */}
            <div className="bg-[#F7F8F6] rounded-[12px] p-5 mb-5">
              <p className="text-[15px] font-medium text-[#6B6F76] mb-4">
                Suggested discussion topics:
              </p>
              <ul className="space-y-3">
                {apt.suggestedTopics.map((topic, topicIndex) => (
                  <li
                    key={topicIndex}
                    className="flex items-start gap-3 text-[16px] text-[#1E1E1E]"
                  >
                    <span className="text-[#5daf9e] mt-0.5">•</span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Topics for Discussion */}
            <div className="mb-5">
              <p className="text-[15px] font-medium text-[#1E1E1E] mb-2">
                Topics for Discussion
              </p>
              <p className="text-[16px] text-[#6B6F76] mb-4 leading-relaxed">
                Family members may notice changes before the patient does. Use this space to record concerns or observations to review with the doctor.
              </p>
              
              {apt.discussionTopics && apt.discussionTopics.length > 0 && (
                <ul className="space-y-3 mb-4">
                  {apt.discussionTopics.map((topic) => (
                    <li
                      key={topic.id}
                      className="flex items-start gap-3 text-[16px] text-[#1E1E1E] group"
                    >
                      <MessageCircle className="w-5 h-5 text-[#6B6F76] flex-shrink-0 mt-0.5" />
                      <span className="flex-1">{topic.text}</span>
                      <button
                        className="opacity-0 group-hover:opacity-100 text-[#6B6F76] hover:text-[#D96C6C] transition-all"
                        onClick={() => handleRemoveTopic(index, topic.id)}
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {addingTopic === index ? (
                <div className="space-y-4">
                  <textarea
                    value={newTopicText}
                    onChange={(e) => setNewTopicText(e.target.value)}
                    className="w-full px-4 py-3 border border-[#E5E5E5] rounded-[10px] text-[16px] text-[#1E1E1E] resize-none focus:outline-none focus:border-[#5daf9e] transition-colors"
                    placeholder="Add a concern, observation, or question…"
                    rows={3}
                    autoFocus
                  />
                  <div className="flex items-center gap-4">
                    <select
                      value={newTopicType}
                      onChange={(e) => setNewTopicType(e.target.value as "observation" | "question" | "concern")}
                      className="px-4 py-3 border border-[#E5E5E5] rounded-[10px] text-[15px] text-[#1E1E1E] focus:outline-none focus:border-[#5daf9e] transition-colors"
                    >
                      <option value="observation">Observation</option>
                      <option value="question">Question</option>
                      <option value="concern">Concern</option>
                    </select>
                    <button
                      className="px-5 py-3 bg-[#5daf9e] text-white rounded-[10px] text-[15px] font-medium hover:bg-[#3D7158] transition-colors"
                      onClick={() => handleAddTopic(index)}
                    >
                      Save
                    </button>
                    <button
                      className="px-5 py-3 text-[#6B6F76] text-[15px] font-medium hover:text-[#1E1E1E] transition-colors"
                      onClick={handleCancel}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  className="flex items-center gap-2 text-[#5daf9e] text-[16px] font-medium hover:text-[#3D7158] transition-colors"
                  onClick={() => setAddingTopic(index)}
                >
                  <Plus className="w-5 h-5" />
                  Add Topic
                </button>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mt-5">
              <button className="flex-1 h-14 bg-[#5daf9e] text-white rounded-[12px] text-[16px] font-medium hover:bg-[#3D7158] transition-colors">
                Add to Calendar
              </button>
              <button className="h-14 px-6 bg-[#F7F8F6] text-[#1E1E1E] rounded-[12px] text-[16px] font-medium hover:bg-[#E5E5E5] transition-colors flex items-center gap-2">
                Details
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </InfoCard>
        ))}
      </div>

      {/* Help Section */}
      <InfoCard className="bg-[#5daf9e]/5 border border-[#5daf9e]/20">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-full bg-[#5daf9e]/20 flex items-center justify-center flex-shrink-0">
            <Calendar className="w-7 h-7 text-[#5daf9e]" strokeWidth={2} />
          </div>
          <div className="flex-1">
            <h3 className="text-[18px] font-medium text-[#1E1E1E] mb-3">
              Preparing for appointments
            </h3>
            <p className="text-[16px] text-[#6B6F76] leading-relaxed">
              Review the suggested topics before each appointment. The app
              automatically compiles relevant health data to share with
              healthcare providers.
            </p>
          </div>
        </div>
      </InfoCard>
    </div>
  );
}