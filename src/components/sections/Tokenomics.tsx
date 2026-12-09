import { Card } from "@/components/ui/card";
import { useSectionView } from "@/hooks/use-section-view";
import susumiPlusLogo from "@/assets/susumi-plus-logo.png";

const supply = [
  { label: "Perpetual Fund – minted only as donor rewards, as funds fill", pct: 95, cls: "bg-primary" },
  { label: "Pre-sale, reserve, marketing and swap", pct: 2.5, cls: "bg-accent" },
  { label: "Team and early investors – vests over 24 months", pct: 1.5, cls: "bg-primary/50" },
  { label: "Liquidity – released quarterly over 24 months", pct: 1, cls: "bg-accent/50" },
];

const support = [
  "Rewards vest over 100 days; early release only to open a new fund",
  "Reward reference price set 15–30% below market",
  "Staged liquidity and a 12-month market maker",
  "Settings to be fixed from NEAR testnet data",
];

export const Tokenomics = ({ onView }: { onView: () => void }) => {
  const sectionRef = useSectionView(onView);
  return (
    <section ref={sectionRef} id="tokenomics" className="section-anchor py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <img src={susumiPlusLogo} alt="SUSU+" className="h-16 mx-auto mb-6" />
        <p className="text-center text-sm tracking-widest text-primary uppercase mb-2">SUSU+ token</p>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          SUSU+ rewards donors; <span className="gradient-text">STL's revenue does not depend on its price</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6 bg-card">
            <h3 className="font-semibold mb-4">Supply: 100 billion maximum</h3>
            <div className="flex h-8 w-full rounded overflow-hidden mb-4">
              {supply.map((s) => <div key={s.label} className={s.cls} style={{ width: `${s.pct}%` }} />)}
            </div>
            <ul className="space-y-2 text-sm">
              {supply.map((s) => (
                <li key={s.label} className="flex gap-2">
                  <span className={`inline-block w-3 h-3 mt-1 rounded-sm shrink-0 ${s.cls}`} />
                  <span><strong>{s.pct}%</strong> {s.label}</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card className="p-6 bg-card">
            <h3 className="font-semibold mb-4">What supports the price</h3>
            <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5">
              {support.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </Card>
        </div>
        <p className="text-sm text-muted-foreground text-center mt-8 max-w-3xl mx-auto">
          The token treasury is held by Susumi Capital Corp, not STL, and is excluded from STL's valuation. A legal opinion on classification is budgeted before launch.
        </p>
      </div>
    </section>
  );
};
