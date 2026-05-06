import { InfoCard } from "../../components/info-card";
import { InfoBubble } from "../../components/info-bubble";
import {
  Heart,
  BookOpen,
  MessageCircle,
  Users,
  ChevronRight,
  Lightbulb,
} from "lucide-react";

interface ResourceTopic {
  title: string;
  description: string;
  icon: typeof Heart;
}

const resourceTopics: ResourceTopic[] = [
  {
    title: "Supporting Independence",
    description: "Learn how to provide help while maintaining autonomy",
    icon: Heart,
  },
  {
    title: "Understanding Symptoms",
    description: "Educational content about Parkinson's progression",
    icon: BookOpen,
  },
  {
    title: "Communication Tips",
    description: "How to have supportive conversations about health",
    icon: MessageCircle,
  },
  {
    title: "Caregiver Community",
    description: "Connect with other care partners for support",
    icon: Users,
  },
];

const personalizedSuggestions = [
  {
    title: "Activity levels have increased",
    suggestion:
      "Encourage continuation of the daily walking routine. Consider joining for walks when possible to provide motivation and companionship.",
    type: "positive",
  },
  {
    title: "Sleep quality is excellent",
    suggestion:
      "The current bedtime routine is working well. Help maintain consistency with evening activities and sleep schedule.",
    type: "positive",
  },
  {
    title: "Medication adherence is strong",
    suggestion:
      "Continue supporting the current medication routine. Your reminders and encouragement are making a difference.",
    type: "positive",
  },
];

export function SupportPage() {
  return (
    <div className="px-8 py-8 pb-32 space-y-8">
      {/* Header */}
      <div className="mb-3">
        <h1 className="text-[36px] font-bold text-[#1E1E1E]">Support</h1>
        <p className="text-[16px] text-[#6B6F76] mt-2">
          Resources and guidance for care partners
        </p>
      </div>

      {/* Personalized Suggestions */}
      <div>
        <div className="flex items-center gap-2 mb-5">
          <h2 className="text-[24px] font-semibold text-[#1E1E1E]">
            Personalized Suggestions
          </h2>
          <InfoBubble
            title="Personalized Suggestions"
            content="These suggestions are generated based on recent health patterns and positive trends. They provide actionable guidance on how to support and encourage continued progress."
          />
        </div>
        <div className="space-y-4">
          {personalizedSuggestions.map((item, index) => (
            <InfoCard key={index}>
              <div className="flex gap-4">
                <div className="w-14 h-14 rounded-full bg-[#5daf9e]/10 flex items-center justify-center flex-shrink-0">
                  <Lightbulb
                    className="w-7 h-7 text-[#5daf9e]"
                    strokeWidth={2}
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-[18px] font-medium text-[#1E1E1E] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[16px] text-[#6B6F76] leading-relaxed">
                    {item.suggestion}
                  </p>
                </div>
              </div>
            </InfoCard>
          ))}
        </div>
      </div>

      {/* Educational Resources */}
      <div>
        <div className="flex items-center gap-2 mb-5">
          <h2 className="text-[24px] font-semibold text-[#1E1E1E]">
            Educational Resources
          </h2>
          <InfoBubble
            title="Educational Resources"
            content="Access curated educational content designed to help care partners better understand Parkinson's symptoms, communication strategies, and supportive care approaches."
          />
        </div>
        <div className="space-y-4">
          {resourceTopics.map((resource, index) => (
            <InfoCard key={index}>
              <button className="flex items-center gap-4 w-full text-left">
                <div className="w-16 h-16 rounded-full bg-[#E6A94B]/10 flex items-center justify-center flex-shrink-0">
                  <resource.icon
                    className="w-8 h-8 text-[#E6A94B]"
                    strokeWidth={2}
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-[18px] font-medium text-[#1E1E1E] mb-2">
                    {resource.title}
                  </h3>
                  <p className="text-[15px] text-[#6B6F76]">
                    {resource.description}
                  </p>
                </div>
                <ChevronRight className="w-6 h-6 text-[#6B6F76] flex-shrink-0" />
              </button>
            </InfoCard>
          ))}
        </div>
      </div>

      {/* Key Principles Card */}
      <InfoCard className="bg-[#5daf9e]/5 border border-[#5daf9e]/20">
        <div className="flex items-start gap-4 mb-5">
          <div className="w-14 h-14 rounded-full bg-[#5daf9e]/20 flex items-center justify-center flex-shrink-0">
            <Heart className="w-7 h-7 text-[#5daf9e]" strokeWidth={2} />
          </div>
          <div className="flex-1">
            <h3 className="text-[20px] font-semibold text-[#1E1E1E] mb-4">
              Key Principles
            </h3>
          </div>
        </div>

        <div className="space-y-4 pl-18">
          <div>
            <h4 className="text-[17px] font-medium text-[#1E1E1E] mb-2">
              Balance support with independence
            </h4>
            <p className="text-[15px] text-[#6B6F76] leading-relaxed">
              Offer assistance when needed, but allow them to maintain control
              over their daily activities and decisions.
            </p>
          </div>

          <div className="pt-4 border-t border-[#5daf9e]/10">
            <h4 className="text-[17px] font-medium text-[#1E1E1E] mb-2">
              Focus on abilities, not limitations
            </h4>
            <p className="text-[15px] text-[#6B6F76] leading-relaxed">
              Celebrate what they can do and support them in maintaining those
              abilities for as long as possible.
            </p>
          </div>

          <div className="pt-4 border-t border-[#5daf9e]/10">
            <h4 className="text-[17px] font-medium text-[#1E1E1E] mb-2">
              Communicate openly and honestly
            </h4>
            <p className="text-[15px] text-[#6B6F76] leading-relaxed">
              Have regular conversations about how they're feeling and what
              support would be most helpful to them.
            </p>
          </div>

          <div className="pt-4 border-t border-[#5daf9e]/10">
            <h4 className="text-[17px] font-medium text-[#1E1E1E] mb-2">
              Take care of yourself too
            </h4>
            <p className="text-[15px] text-[#6B6F76] leading-relaxed">
              Supporting someone requires energy and emotional strength. Make
              sure you're getting the rest and support you need.
            </p>
          </div>
        </div>
      </InfoCard>

      {/* Community Discussion (Placeholder) */}
      <InfoCard>
        <div className="flex items-center gap-4 mb-5">
          <div className="w-16 h-16 rounded-full bg-[#E6A94B]/10 flex items-center justify-center">
            <MessageCircle
              className="w-8 h-8 text-[#E6A94B]"
              strokeWidth={2}
            />
          </div>
          <div className="flex-1">
            <h3 className="text-[20px] font-semibold text-[#1E1E1E]">
              Community & Chat Support
            </h3>
          </div>
        </div>
        <p className="text-[16px] text-[#6B6F76] mb-5 leading-relaxed">
          Connect with healthcare professionals and other care partners through
          our support community. Share experiences and get guidance when you
          need it.
        </p>
        <button className="w-full h-14 bg-[#E6A94B] text-white rounded-[12px] text-[16px] font-medium hover:bg-[#D89A3D] transition-colors">
          Coming Soon
        </button>
      </InfoCard>
    </div>
  );
}
