import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useSectionView } from "@/hooks/use-section-view";

const cols = ["Conservative", "Pitch case (Bullish V2)", "Optimistic"];
const rows: [string, string, string, string][] = [
  ["Monthly community adoption", "10%", "17%", "22%"],
  ["Mainnet launch month", "7", "5", "4"],
  ["Revenue, Year 1", "US$86k", "US$283k", "US$601k"],
  ["Revenue, Year 5", "US$0.88m", "US$4.52m", "US$18.2m"],
  ["EBITDA, Year 5", "(US$73k)", "US$3.10m", "US$14.3m"],
  ["Registered users, Year 5", "45,226", "173,307", "616,281"],
  ["Monthly break-even", "Not reached", "Month 11", "Month 8"],
  ["Funding needed, 18-month runway", "US$1.09m", "US$640k", "US$490k"],
];

export const Growth = ({ onView }: { onView: () => void }) => {
  const sectionRef = useSectionView(onView);
  return (
    <section ref={sectionRef} id="growth" className="section-anchor py-20 px-4">
      <div className="container mx-auto max-w-5xl">
        <p className="text-center text-sm tracking-widest text-primary uppercase mb-2">Scenarios</p>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          How the plan changes with <span className="gradient-text">adoption</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          All three cases pay the team 30% of market rate in cash. The model is most sensitive to the network effect, average fund size and launch timing.
        </p>
        <Card className="bg-card overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>US$</TableHead>
                {cols.map((c) => <TableHead key={c} className={c.startsWith("Pitch") ? "text-primary" : ""}>{c}</TableHead>)}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r) => (
                <TableRow key={r[0]}>
                  <TableCell>{r[0]}</TableCell>
                  <TableCell>{r[1]}</TableCell>
                  <TableCell className="font-semibold text-primary">{r[2]}</TableCell>
                  <TableCell>{r[3]}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
        <p className="text-sm text-muted-foreground text-center mt-6">
          Base case (15% adoption and full cash salaries): break-even Month 20, needs about US$1.25m. The Conservative case does not break even within five years.
        </p>
      </div>
    </section>
  );
};
