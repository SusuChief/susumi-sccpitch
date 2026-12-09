import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { seedRound, formatUsd } from "@/lib/financial-reference";
import { useSectionView } from "@/hooks/use-section-view";

interface InvestmentProps {
  onView: () => void;
  onCTAClick: (label: string) => void;
}

export const Investment = ({ onView, onCTAClick }: InvestmentProps) => {
  const sectionRef = useSectionView(onView);
  const gross = seedRound.funds.reduce((s, f) => s + f.amount, 0);
  return (
    <section ref={sectionRef} id="investment" className="section-anchor py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <p className="text-center text-sm tracking-widest text-primary uppercase mb-2">The ask</p>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          US$650,000 for 15% of STL <span className="gradient-text">in ordinary shares</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <Card className="p-6 bg-card hover-glow">
            <div className="text-4xl font-bold gradient-text mb-2">US$3.68m</div>
            <p className="text-sm text-muted-foreground">Pre-money valuation (US$4.33m post-money); about US$421 a share</p>
          </Card>
          <Card className="p-6 bg-card hover-glow">
            <div className="text-4xl font-bold gradient-text mb-2">2 tranches</div>
            <p className="text-sm text-muted-foreground">US$570,000 at completion; US$80,000 after launch, audit and Swiss SRO approval</p>
          </Card>
          <Card className="p-6 bg-card hover-glow">
            <div className="text-4xl font-bold gradient-text mb-2">2.9–7.9x</div>
            <p className="text-sm text-muted-foreground">Investor multiple at a Year 5 sale (12% after one later round), low to high exit; nothing if the business fails</p>
          </Card>
        </div>
        <p className="text-sm text-muted-foreground text-center mb-16">
          Investor rights: board observer, quarterly information, pre-emption, tag- and drag-along, reserved matters and broad-based anti-dilution. No tokens in the equity terms.
        </p>

        <p className="text-center text-sm tracking-widest text-primary uppercase mb-2">Use of funds, Months 1–18</p>
        <h3 className="text-3xl md:text-4xl font-bold text-center mb-8">
          US$650,000 takes Susumi <span className="gradient-text">through launch to break-even</span>
        </h3>
        <div className="grid md:grid-cols-[2fr_1fr] gap-6">
          <Card className="p-6 bg-card space-y-3">
            {seedRound.funds.map((f) => (
              <div key={f.label}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{f.label}</span>
                  <span className="font-semibold">{formatUsd(f.amount)}</span>
                </div>
                <div className="h-2 bg-secondary rounded">
                  <div className="h-2 bg-primary rounded" style={{ width: `${(f.amount / 319_000) * 100}%` }} />
                </div>
              </div>
            ))}
            <div className="border-t border-border pt-3 text-sm flex justify-between">
              <span>Total costs {formatUsd(gross)}, less {formatUsd(seedRound.revenueMonths1to18)} of revenue earned</span>
              <span className="font-bold text-primary">{formatUsd(gross - seedRound.revenueMonths1to18)} net</span>
            </div>
          </Card>
          <div className="space-y-6">
            <Card className="p-6 bg-card">
              <div className="text-3xl font-bold gradient-text mb-2">US$640k</div>
              <p className="text-sm text-muted-foreground">needed for an 18-month runway, including a US$50,000 cash buffer</p>
            </Card>
            <Card className="p-6 bg-card">
              <div className="text-3xl font-bold gradient-text mb-2">~US$150k</div>
              <p className="text-sm text-muted-foreground">of marketing and contingency can be held back if revenue comes slowly</p>
            </Card>
          </div>
        </div>
        <div className="text-center mt-10">
          <Button size="lg" className="hover-glow group" onClick={() => onCTAClick("Book a Meeting - Investment")}>
            Book a Meeting
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};
