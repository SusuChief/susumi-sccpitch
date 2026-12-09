import { Card } from "@/components/ui/card";
import { useSectionView } from "@/hooks/use-section-view";

export const WhereWeAre = ({ onView }: { onView: () => void }) => {
  const sectionRef = useSectionView(onView);
  return (
    <section ref={sectionRef} id="go-to-market" className="section-anchor py-20 px-4">
      <div className="container mx-auto max-w-5xl">
        <p className="text-center text-sm tracking-widest text-primary uppercase mb-2">Go to market</p>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          A founding community of <span className="gradient-text">10,000 seeds the network</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="p-6 bg-card hover-glow">
            <div className="text-4xl font-bold gradient-text mb-2">~50%</div>
            <p className="text-sm text-muted-foreground">of funds mature – an output of the model, not an input</p>
          </Card>
          <Card className="p-6 bg-card hover-glow">
            <div className="text-4xl font-bold gradient-text mb-2">~US$10</div>
            <p className="text-sm text-muted-foreground">campaign spend per registered user in Year 1, against about US$25 of revenue per user</p>
          </Card>
        </div>
        <p className="text-center text-muted-foreground">
          Channels: testnet bounties · Telegram, Discord and X communities · NEAR ecosystem · savings-group organisers · donor referrals
        </p>
      </div>
    </section>
  );
};
