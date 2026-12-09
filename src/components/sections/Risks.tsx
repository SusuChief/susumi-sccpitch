import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useSectionView } from "@/hooks/use-section-view";

const risks = [
  ["Adoption slower than plan (Base: break-even Month 20, ~US$1.3m needed)", "High", "Testnet proof first; two tranches; marketing can be cut"],
  ["SUSU+ price falls as rewards are sold", "High", "100-day vesting, discounted reference price, staged liquidity"],
  ["Token classed as a security in key markets", "Medium", "Legal opinion before launch; Swiss supervised entity"],
  ["Smart-contract exploit", "Medium", "Independent audits; staged limits at launch"],
  ["Team leaves (paid mainly in tokens)", "Medium", "Vesting, leaver terms, cash pay rises after break-even"],
  ["Swiss purchase or SRO approval fails", "Medium", "Staged payments; Tranche 2 tied to approval; new-company fallback"],
];

export const Risks = ({ onView }: { onView: () => void }) => {
  const sectionRef = useSectionView(onView);
  return (
    <section ref={sectionRef} id="risks" className="section-anchor py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <p className="text-center text-sm tracking-widest text-primary uppercase mb-2">Key risks</p>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          What could go wrong, and <span className="gradient-text">how the round guards against it</span>
        </h2>
        <Card className="bg-card overflow-x-auto">
          <Table>
            <TableHeader><TableRow><TableHead>Risk</TableHead><TableHead>Level</TableHead><TableHead>Mitigation</TableHead></TableRow></TableHeader>
            <TableBody>
              {risks.map((r) => (
                <TableRow key={r[0]}>
                  <TableCell>{r[0]}</TableCell>
                  <TableCell className={r[1] === "High" ? "text-destructive font-semibold" : "text-primary"}>{r[1]}</TableCell>
                  <TableCell className="text-muted-foreground">{r[2]}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </section>
  );
};
