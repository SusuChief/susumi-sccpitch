import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useSectionView } from "@/hooks/use-section-view";

const capTable = [
  ["Samuel Igwe", "4,193", "40.7%"],
  ["Dr Christopher Oti", "1,869", "18.2%"],
  ["John Oti", "794", "7.7%"],
  ["Emmanuel Igwe", "779", "7.6%"],
  ["Matthew Collins (Chairman)", "400", "3.9%"],
  ["CIO (on appointment)", "300", "2.9%"],
  ["Dr Charles Orji", "298", "2.9%"],
  ["Dr Ikechukwu Umezurike", "117", "1.1%"],
  ["Seed investors", "1,544", "15.0%"],
];

const exits = [
  ["Failure", "No exit value", "US$0", "0x"],
  ["Low", "2.2x Year 5 revenue", "US$1.85m", "2.9x"],
  ["Mid", "4.4x Year 5 revenue", "US$3.05m", "4.7x"],
  ["High", "12x Year 5 EBITDA", "US$5.12m", "7.9x"],
];

export const Valuation = ({ onView }: { onView: () => void }) => {
  const sectionRef = useSectionView(onView);
  return (
    <section ref={sectionRef} id="valuation" className="section-anchor py-20 px-4">
      <div className="container mx-auto max-w-5xl">
        <p className="text-center text-sm tracking-widest text-primary uppercase mb-2">Valuation and returns</p>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          US$3.68m pre-money, <span className="gradient-text">10,294 shares after the round</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-card overflow-x-auto">
            <Table>
              <TableHeader><TableRow><TableHead>Holder</TableHead><TableHead>Shares</TableHead><TableHead>After round</TableHead></TableRow></TableHeader>
              <TableBody>
                {capTable.map((r) => (
                  <TableRow key={r[0]} className={r[0] === "Seed investors" ? "text-primary font-semibold" : ""}>
                    <TableCell>{r[0]}</TableCell><TableCell>{r[1]}</TableCell><TableCell>{r[2]}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
          <Card className="bg-card overflow-x-auto">
            <Table>
              <TableHeader><TableRow><TableHead>Year 5 exit</TableHead><TableHead>Basis</TableHead><TableHead>Seed value</TableHead><TableHead>Multiple</TableHead></TableRow></TableHeader>
              <TableBody>
                {exits.map((r) => (
                  <TableRow key={r[0]}>{r.map((c, i) => <TableCell key={i} className={i === 3 ? "font-semibold text-primary" : ""}>{c}</TableCell>)}</TableRow>
                ))}
              </TableBody>
            </Table>
            <p className="text-xs text-muted-foreground p-4">
              Assumes 20% dilution at one later round (seed holding 12%) and Year 5 cash of US$5.5m kept in the company. Multiples: public payments and fintech medians (Windsor Drake, 2026). Projected values are not guaranteed. SUSU+ tokens held by Susumi Capital Corp are excluded.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};
