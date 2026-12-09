import { Card } from "@/components/ui/card";
import { useSectionView } from "@/hooks/use-section-view";

const milestones = [
  ["Months 1–2", "Swiss purchase signed; SUSU+ legal opinion"],
  ["Months 2–3", "Contract and LiquidityVault audits"],
  ["Month 4", "SRO approves the new owner"],
  ["Month 5", "Mainnet launch; SUSU+ listed; 1,200 users, 100 funds"],
  ["Month 11", "Monthly break-even"],
  ["Month 13", "Enterprise Susu Fund launched"],
  ["Month 24", "30,000 users; Series A ready"],
];

export const Roadmap = ({ onView }: { onView: () => void }) => {
  const sectionRef = useSectionView(onView);
  return (
    <section ref={sectionRef} id="roadmap" className="section-anchor py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-4xl">
        <p className="text-center text-sm tracking-widest text-primary uppercase mb-2">Launch roadmap</p>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          Five months to mainnet, then growth to <span className="gradient-text">Series A readiness</span>
        </h2>
        <div className="relative border-l-2 border-primary/40 ml-4 space-y-6">
          {milestones.map(([when, what]) => (
            <div key={when} className="pl-8 relative">
              <span className="absolute -left-[9px] top-5 w-4 h-4 rounded-full bg-primary" />
              <Card className="p-5 bg-card hover-glow">
                <div className="text-primary font-semibold text-sm mb-1">{when}</div>
                <div>{what}</div>
              </Card>
            </div>
          ))}
        </div>
        <p className="text-sm text-muted-foreground text-center mt-8">
          Month 1 = receipt of Tranche 1 (March 2027 in the model). Tranche 2 is paid once launch, audit and SRO approval are achieved.
        </p>
      </div>
    </section>
  );
};
