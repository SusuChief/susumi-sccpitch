import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useSectionView } from "@/hooks/use-section-view";

const rows = [
  ["MoneyFellows (Egypt)", "Licensed savings-circle app", "8.5m+ users, ~US$60m raised, profitable", "Global and non-custodial"],
  ["PiggyVest (Nigeria)", "Savings and investment app", "7m+ users, strong brand", "Open crowdfunding with crypto rewards, not interest"],
  ["Ajo and esusu apps", "Digital group savings", "Local trust and agents", "Not tied to one country or one group"],
  ["Celo circles (Esusu, CeloSusu, Ronda)", "On-chain savings groups", "Crypto-native, low cost", "Token rewards recruit donors from the wider community"],
];

export const Competitive = ({ onView }: { onView: () => void }) => {
  const sectionRef = useSectionView(onView);
  return (
    <section ref={sectionRef} id="competitive" className="section-anchor py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <p className="text-center text-sm tracking-widest text-primary uppercase mb-2">Competition</p>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          Others digitise the circle; Susumi <span className="gradient-text">removes the need to know its members</span>
        </h2>
        <Card className="bg-card overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                {["Competitor", "Model", "Strength", "Susumi's difference"].map((h) => <TableHead key={h}>{h}</TableHead>)}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r) => (
                <TableRow key={r[0]}>
                  <TableCell className="font-medium">{r[0]}</TableCell>
                  <TableCell>{r[1]}</TableCell>
                  <TableCell>{r[2]}</TableCell>
                  <TableCell className="text-primary">{r[3]}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </section>
  );
};
