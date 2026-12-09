import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useSectionView } from "@/hooks/use-section-view";

const projections = [
  { year: "Year 1", revenue: 283, ebitda: -401, users: "11,211", volume: "US$6.7m", cash: "US$75k" },
  { year: "Year 2", revenue: 1240, ebitda: 521, users: "30,292", volume: "US$27.0m", cash: "US$458k" },
  { year: "Year 3", revenue: 2232, ebitda: 1395, users: "61,898", volume: "US$48.6m", cash: "US$1.48m" },
  { year: "Year 4", revenue: 3349, ebitda: 2236, users: "109,306", volume: "US$72.9m", cash: "US$3.16m" },
  { year: "Year 5", revenue: 4521, ebitda: 3098, users: "173,307", volume: "US$98.5m", cash: "US$5.49m" },
];

const fmt = (k: number) => (Math.abs(k) >= 1000 ? `US$${(k / 1000).toFixed(2)}m` : `US$${k}k`);
const max = 4521;

export const RevenueAnalysis = ({ onView }: { onView: () => void }) => {
  const sectionRef = useSectionView(onView);
  return (
    <section ref={sectionRef} id="revenue-analysis" className="section-anchor py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <p className="text-center text-sm tracking-widest text-primary uppercase mb-2">Five-year projections (Bullish V2)</p>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          Revenue reaches <span className="gradient-text">US$4.5m by Year 5</span>; EBITDA turns positive in Year 2
        </h2>
        <Card className="p-6 bg-card mb-6 space-y-4">
          {projections.map((p) => (
            <div key={p.year} className="grid grid-cols-[70px_1fr] gap-3 items-center text-sm">
              <div className="text-muted-foreground">{p.year}</div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <div className="h-4 rounded bg-primary" style={{ width: `${(p.revenue / max) * 80}%` }} />
                  <span>Revenue {fmt(p.revenue)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`h-4 rounded ${p.ebitda < 0 ? "bg-destructive" : "bg-accent"}`} style={{ width: `${(Math.abs(p.ebitda) / max) * 80}%` }} />
                  <span>EBITDA {p.ebitda < 0 ? `(${fmt(-p.ebitda)})` : fmt(p.ebitda)}</span>
                </div>
              </div>
            </div>
          ))}
        </Card>
        <Card className="bg-card overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>US$</TableHead>
                {projections.map((p) => <TableHead key={p.year}>{p.year}</TableHead>)}
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow><TableCell>Matured fund volume</TableCell>{projections.map((p) => <TableCell key={p.year}>{p.volume}</TableCell>)}</TableRow>
              <TableRow><TableCell>Registered users</TableCell>{projections.map((p) => <TableCell key={p.year}>{p.users}</TableCell>)}</TableRow>
              <TableRow><TableCell className="font-semibold">Revenue</TableCell>{projections.map((p) => <TableCell key={p.year} className="font-semibold">{fmt(p.revenue)}</TableCell>)}</TableRow>
              <TableRow><TableCell className="font-semibold">EBITDA</TableCell>{projections.map((p) => <TableCell key={p.year} className="font-semibold">{p.ebitda < 0 ? `(${fmt(-p.ebitda)})` : fmt(p.ebitda)}</TableCell>)}</TableRow>
              <TableRow><TableCell>Closing cash</TableCell>{projections.map((p) => <TableCell key={p.year}>{p.cash}</TableCell>)}</TableRow>
            </TableBody>
          </Table>
        </Card>
        <p className="text-sm text-muted-foreground text-center mt-6">
          Monthly break-even in Month 11 · Year 5 cash US$5.5m · Projections, not guarantees. Base case: break-even Month 20, needs ~US$1.3m.
        </p>
      </div>
    </section>
  );
};
