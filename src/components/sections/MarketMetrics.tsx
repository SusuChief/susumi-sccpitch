import { Card } from "@/components/ui/card";
import { ShieldAlert, Users, FileX } from "lucide-react";
import { useSectionView } from "@/hooks/use-section-view";

const problems = [
  { icon: ShieldAlert, title: "Default", text: "A member who has collected the pot can stop paying, and an organiser can vanish with the money." },
  { icon: Users, title: "Limited reach", text: "You can only start or join a circle with people you already know." },
  { icon: FileX, title: "No record", text: "Paper and chat-group tracking leaves no history a lender or another group can rely on." },
];

const market = [
  { value: "500m", label: "Total addressable", text: "People saving in informal savings groups worldwide" },
  { value: "17–34m", label: "Serviceable available", text: "Members with smartphones who use crypto (5–10%, assumption)" },
  { value: "85–340k", label: "Obtainable by Year 3", text: "Active contributors: 0.5–1% of the available market (assumption)" },
];

export const MarketMetrics = ({ onView }: { onView: () => void }) => {
  const sectionRef = useSectionView(onView);
  return (
    <section ref={sectionRef} id="market" className="section-anchor py-20 px-4">
      <div className="container mx-auto">
        <p className="text-center text-sm tracking-widest text-primary uppercase mb-2">The problem</p>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          500 million people save in circles that run on <span className="gradient-text">personal trust</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {problems.map((p) => (
            <Card key={p.title} className="p-6 bg-card hover-glow">
              <p.icon className="h-8 w-8 text-primary mb-3" />
              <h3 className="text-lg font-semibold mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground">{p.text}</p>
            </Card>
          ))}
        </div>
        <p className="text-xs text-muted-foreground text-center mb-20">Source: World Economic Forum and CARE, 2026 – informal savings-group membership</p>

        <p className="text-center text-sm tracking-widest text-primary uppercase mb-2">Market opportunity</p>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          The plan needs only a <span className="gradient-text">sliver of the market</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {market.map((m) => (
            <Card key={m.label} className="p-6 bg-card hover-glow">
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">{m.value}</div>
              <div className="text-lg font-semibold mb-2">{m.label}</div>
              <div className="text-sm text-muted-foreground">{m.text}</div>
            </Card>
          ))}
        </div>
        <p className="text-muted-foreground mt-8 text-center max-w-3xl mx-auto">
          The Year 3 plan of about 62,000 registered users sits below the bottom of that range. Launch is global, to online communities in about 20 Sub-Saharan African countries, India, Vietnam, Bangladesh, Ukraine, Mexico and Venezuela.
        </p>
        <p className="text-xs text-muted-foreground mt-4 text-center">Source: World Economic Forum and CARE, 2026; available and obtainable shares are STL assumptions.</p>
      </div>
    </section>
  );
};
