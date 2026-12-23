import {
  Building2,
  HandCoins,
  Handshake,
  Headset,
  Search,
  UserRound,
} from "lucide-react";

const iconMap = {
  search: Search,
  expert: UserRound,
  visit: Building2,
  loan: HandCoins,
  booking: Handshake,
  support: Headset,
};

export type StepIcon = keyof typeof iconMap;

type JourneyStepProps = {
  number: string;
  title: string;
  eyebrow: string;
  description: string;
  icon: StepIcon;
  side: "left" | "right";
};

export default function JourneyStep({
  number,
  title,
  eyebrow,
  description,
  icon,
  side,
}: JourneyStepProps) {
  const Icon = iconMap[icon];

  return (
    <article className={`journey-step ${side}`}>
      <div className="step-copy">
        <div className="step-heading">
          <span className="step-number">{number}</span>
          <div>
            <h3>{title}</h3>
            <span className="step-rule" />
          </div>
        </div>
        <div className="step-description">
          <strong>{eyebrow}</strong>
          <p>{description}</p>
        </div>
      </div>
      <div className="step-icon" aria-hidden="true">
        <Icon size={31} strokeWidth={2.3} />
      </div>
    </article>
  );
}
