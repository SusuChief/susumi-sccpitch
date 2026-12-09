import { Card } from "@/components/ui/card";
import { FileText, LineChart, Timer, Scale } from "lucide-react";
import { useSectionView } from "@/hooks/use-section-view";

const notes = [
  { icon: FileText, title: "The offer", text: "Shares are issued by Susumi Technologies Ltd (STL), a UK company registered at 71-75 Shelton Street, Covent Garden, London WC2H 9JQ. STL owns the Susumi IP and the Swiss operating company. No tokens are part of the equity terms." },
  { icon: LineChart, title: "Forecasts", text: "Figures come from the Bullish V2 financial model (December 2026), the pitch case. They are management estimates in US dollars, not audited and not guaranteed. Conservative and Optimistic cases are shown alongside." },
  { icon: Timer, title: "Break-even and runway", text: "The pitch case reaches monthly break-even in Month 11, with Month 1 being receipt of Tranche 1. The Base case breaks even in Month 20 and would need about US$1.3m." },
  { icon: Scale, title: "Your own advice", text: "Investors should take their own legal, tax and financial advice, including on the rules that apply where they live." },
];

export const ReadingNotes = ({ onView }: { onView: () => void }) => {
  const sectionRef = useSectionView(onView);
  return (
    <section ref={sectionRef} id="reading-notes" className="section-anchor py-20 px-4">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Investor <span className="gradient-text">Reading Notes</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12">Please read these notes before the figures that follow.</p>
        <div className="grid md:grid-cols-2 gap-6">
          {notes.map((n) => (
            <Card key={n.title} className="p-6 bg-card">
              <n.icon className="h-8 w-8 text-primary mb-3" />
              <h3 className="text-lg font-semibold mb-2">{n.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{n.text}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
