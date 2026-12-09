import { Card } from "@/components/ui/card";
import { Building2, Landmark, Coins, Users, ArrowDown } from "lucide-react";
import { useSectionView } from "@/hooks/use-section-view";

export const Structure = ({ onView }: { onView: () => void }) => {
  const sectionRef = useSectionView(onView);
  return (
    <section ref={sectionRef} id="structure" className="section-anchor py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <p className="text-center text-sm tracking-widest text-primary uppercase mb-2">Group structure</p>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          Investors buy into STL, which owns <span className="gradient-text">the IP and the Swiss operator</span>
        </h2>
        <div className="flex flex-col items-center gap-3">
          <Card className="p-4 bg-card w-full max-w-md text-center">
            <Users className="h-6 w-6 text-primary mx-auto mb-1" />
            <div className="font-semibold">Seed investors</div>
            <div className="text-sm text-muted-foreground">15% ordinary shares for US$650,000</div>
          </Card>
          <ArrowDown className="text-primary" />
          <Card className="p-6 bg-card w-full max-w-md text-center border-primary/40">
            <Building2 className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="font-semibold text-lg">Susumi Technologies Ltd (UK)</div>
            <div className="text-sm text-muted-foreground">Owns the Susumi IP and smart contracts. 71-75 Shelton Street, Covent Garden, London WC2H 9JQ</div>
          </Card>
          <ArrowDown className="text-primary" />
          <div className="grid md:grid-cols-2 gap-4 w-full">
            <Card className="p-4 bg-card text-center">
              <Landmark className="h-6 w-6 text-primary mx-auto mb-1" />
              <div className="font-semibold">Swiss operating company (100%)</div>
              <div className="text-sm text-muted-foreground">Supervised financial intermediary, SRO member; runs the platform and earns the operations share</div>
            </Card>
            <Card className="p-4 bg-card text-center">
              <Users className="h-6 w-6 text-primary mx-auto mb-1" />
              <div className="font-semibold">Local licence holders</div>
              <div className="text-sm text-muted-foreground">Franchise markets from Year 4, paying a fee share</div>
            </Card>
          </div>
          <Card className="p-4 bg-secondary/40 w-full text-center mt-4">
            <Coins className="h-6 w-6 text-primary mx-auto mb-1" />
            <div className="font-semibold">Susumi Capital Corp (separate)</div>
            <div className="text-sm text-muted-foreground">Holds the SUSU+ token treasury. Excluded from STL's valuation.</div>
          </Card>
        </div>
      </div>
    </section>
  );
};
