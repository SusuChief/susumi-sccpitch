import { Card } from "@/components/ui/card";
import { PlusCircle, HandCoins, Lock, Gift, Repeat } from "lucide-react";
import { useSectionView } from "@/hooks/use-section-view";

const steps = [
  { icon: PlusCircle, title: "A creator opens a fund", text: "A Basic Susu Fund averages US$1,200 with 12 donor slots." },
  { icon: HandCoins, title: "Donors fill the slots", text: "Anyone in the wider community can contribute, not only people the creator knows." },
  { icon: Lock, title: "The contract holds the money", text: "Contributions sit in the smart contract on NEAR, not with Susumi." },
  { icon: Gift, title: "Donors earn SUSU+ rewards", text: "Rewards vest over 100 days and can be released early to open a fund of their own." },
  { icon: Repeat, title: "Donors become creators", text: "Each rewarded donor seeds the next fund, so the network grows itself." },
];

export const HowItWorks = ({ onView }: { onView: () => void }) => {
  const sectionRef = useSectionView(onView);
  return (
    <section ref={sectionRef} id="how-it-works" className="section-anchor py-20 px-4 bg-secondary/30">
      <div className="container mx-auto">
        <p className="text-center text-sm tracking-widest text-primary uppercase mb-2">The Susumi solution</p>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          How <span className="gradient-text font-goldman">Susumi</span> Works
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Decentralised crowdfunding on NEAR Protocol: a give-to-receive model in which people who back a fund earn SUSU+ crypto rewards and the right to raise one themselves.
        </p>
        <div className="grid md:grid-cols-5 gap-4">
          {steps.map((s, i) => (
            <Card key={s.title} className="p-6 bg-card hover-glow text-center">
              <div className="text-xs text-primary font-semibold mb-2">Step {i + 1}</div>
              <s.icon className="h-10 w-10 text-primary mx-auto mb-3" />
              <h3 className="font-semibold mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.text}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
