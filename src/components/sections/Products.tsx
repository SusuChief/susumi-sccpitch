import { Card } from "@/components/ui/card";
import { useSectionView } from "@/hooks/use-section-view";

const split = [
  { label: "Validator Panel", pct: 40, cls: "bg-primary" },
  { label: "Operations (STL)", pct: 27.5, cls: "bg-accent" },
  { label: "NFT royalty", pct: 22, cls: "bg-primary/60" },
  { label: "Reserve", pct: 10, cls: "bg-accent/60" },
  { label: "Gas", pct: 0.5, cls: "bg-muted-foreground" },
];

export const Products = ({ onView }: { onView: () => void }) => {
  const sectionRef = useSectionView(onView);
  return (
    <section ref={sectionRef} id="products" className="section-anchor py-20 px-4">
      <div className="container mx-auto max-w-5xl">
        <p className="text-center text-sm tracking-widest text-primary uppercase mb-2">Business model</p>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          STL keeps up to <span className="gradient-text">US$49 of every US$1,200 fund</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {[
            ["8.3%", "Fee on each matured Basic Susu Fund, split on-chain"],
            ["US$27–49", "STL's operations share per fund: 49.5% of the fee, or 27.5% where an NFT holds a royalty"],
            ["~98%", "Gross margin: the contracts do the work; direct costs are storage, KYC and hosting"],
          ].map(([v, t]) => (
            <Card key={v} className="p-6 bg-card hover-glow">
              <div className="text-4xl font-bold gradient-text mb-2">{v}</div>
              <p className="text-sm text-muted-foreground">{t}</p>
            </Card>
          ))}
        </div>
        <p className="text-muted-foreground text-center mb-8 max-w-3xl mx-auto">
          Fee income is paid in stablecoin value whatever the SUSU+ price. Most money on the platform is savers' own: Year 1 sees US$6.7m of matured funds and US$283,000 of STL revenue.
        </p>
        <Card className="p-6 bg-card">
          <h3 className="font-semibold mb-4">How the 8.3% fee is split</h3>
          <div className="flex h-8 w-full rounded overflow-hidden">
            {split.map((s) => (
              <div key={s.label} className={s.cls} style={{ width: `${s.pct}%` }} title={`${s.label} ${s.pct}%`} />
            ))}
          </div>
          <div className="flex flex-wrap gap-4 mt-4 text-sm">
            {split.map((s) => (
              <div key={s.label} className="flex items-center gap-2">
                <span className={`inline-block w-3 h-3 rounded-sm ${s.cls}`} />
                {s.label} {s.pct}%
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
};
