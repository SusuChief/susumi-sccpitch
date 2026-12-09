import { currencyNote } from "@/lib/financial-reference";
import { hasCurrentAttestation } from "@/lib/attestation-rules";
import { useEffect } from "react";
import { ArrowLeft, TrendingUp, Shield, Users, Coins, Calendar, CheckCircle, DollarSign, BarChart3, Zap, MessageCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";

const Financials = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("susumi_access") !== "granted" || !hasCurrentAttestation()) {
      navigate("/", { replace: true });
    }
  }, [navigate]);
  const Y = ["Year 1", "Year 2", "Year 3", "Year 4", "Year 5"];
  const sections = [
    {
      title: "Key drivers", icon: Users, cols: Y, note: "",
      rows: [
        ["Matured Basic fund volume", "6.74m", "27.01m", "48.62m", "72.94m", "98.46m"],
        ["Basic funds matured", "5,615", "22,511", "40,520", "60,780", "82,053"],
        ["Registered users (year end)", "11,211", "30,292", "61,898", "109,306", "173,307"],
        ["Matured Enterprise fund volume", "—", "333k", "599k", "899k", "1.21m"],
      ],
    },
    {
      title: "Profit or loss", icon: DollarSign, cols: Y,
      note: "Team costs reflect cash pay at 30% of market rate; the rest is paid in SUSU+ vesting over 24 months. One-off costs cover launch and token listing.",
      rows: [
        ["Basic fund fees (operations share)", "269k", "962k", "1.73m", "2.60m", "3.51m"],
        ["Enterprise fund fees", "—", "8k", "15k", "22k", "30k"],
        ["NFT sales", "14k", "270k", "486k", "729k", "985k"],
        ["*Total revenue", "283k", "1.24m", "2.23m", "3.35m", "4.52m"],
        ["Franchise fee and direct costs", "(5k)", "(15k)", "(19k)", "(41k)", "(73k)"],
        ["*Gross profit", "278k", "1.22m", "2.21m", "3.31m", "4.45m"],
        ["Team cost", "(156k)", "(170k)", "(212k)", "(265k)", "(331k)"],
        ["Marketing", "(112k)", "(264k)", "(335k)", "(502k)", "(678k)"],
        ["Swiss subsidiary, admin, legal, technology", "(177k)", "(188k)", "(197k)", "(207k)", "(218k)"],
        ["Contingency", "(45k)", "(62k)", "(74k)", "(97k)", "(123k)"],
        ["One-off launch and token listing", "(190k)", "(20k)", "—", "—", "—"],
        ["*EBITDA", "(401k)", "521k", "1.40m", "2.24m", "3.10m"],
        ["EBITDA margin", "−142%", "42%", "62%", "67%", "69%"],
        ["*Net profit / (loss)", "(442k)", "443k", "973k", "1.62m", "2.28m"],
      ],
    },
    {
      title: "Cash flow", icon: BarChart3, cols: Y, note: "",
      rows: [
        ["Operating cash flow", "(407k)", "496k", "1.03m", "1.67m", "2.34m"],
        ["Swiss acquisition payments", "(168k)", "(112k)", "—", "—", "—"],
        ["Equity raised", "650k", "—", "—", "—", "—"],
        ["*Closing cash", "75k", "458k", "1.48m", "3.16m", "5.49m"],
      ],
    },
    {
      title: "Funding requirement", icon: Shield, cols: ["12 months", "18 months", "24 months"],
      note: "The US$650,000 raise is paid as US$570,000 in Month 1 and US$80,000 in Month 9.",
      rows: [
        ["Largest cash shortfall before funding", "575k", "585k", "585k"],
        ["Plus minimum cash buffer", "50k", "50k", "50k"],
        ["*Funding required (rounded)", "630k", "640k", "640k"],
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border/50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Pitch Deck
          </Link>
          <h1 className="text-lg font-semibold gradient-text">Financial Forecasts</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 space-y-16">
        <section className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Bullish V2 model · December 2026</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold">
            <span className="gradient-text">Financial Forecasts</span>
            <br />
            <span className="text-foreground">Years 1–5</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Consolidated Susumi Technologies Ltd group: STL and its Swiss operating company. Month 1 is receipt of Tranche 1 (March 2027 in the model); mainnet launches in Month 5.
          </p>
        </section>

        <p className="text-xs text-muted-foreground text-center">{currencyNote}</p>

        {sections.map((sec) => (
          <section key={sec.title} className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10"><sec.icon className="w-6 h-6 text-primary" /></div>
              <h2 className="text-2xl md:text-3xl font-bold">{sec.title}</h2>
            </div>
            <Card className="bg-card overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>US$</TableHead>
                    {sec.cols.map((c) => <TableHead key={c}>{c}</TableHead>)}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sec.rows.map((r) => (
                    <TableRow key={r[0]} className={r[0].startsWith("*") ? "font-semibold bg-primary/5" : ""}>
                      <TableCell>{r[0].replace(/^\*/, "")}</TableCell>
                      {r.slice(1).map((c, i) => <TableCell key={i}>{c}</TableCell>)}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
            {sec.note && <p className="text-sm text-muted-foreground">{sec.note}</p>}
          </section>
        ))}

        <section className="grid md:grid-cols-3 gap-6">
          {[
            ["Month 11", "Monthly break-even (pitch case)"],
            ["US$55.6k", "Lowest closing cash, in Month 8, with the US$650,000 raised"],
            ["US$5.49m", "Closing cash, Year 5"],
          ].map(([v, l]) => (
            <Card key={l} className="p-6 bg-card hover-glow text-center">
              <div className="text-3xl font-bold gradient-text mb-2">{v}</div>
              <p className="text-sm text-muted-foreground">{l}</p>
            </Card>
          ))}
        </section>

        <section className="py-16 border-t border-border/50">
          <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20 text-center space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold">
              Have Questions About Our <span className="gradient-text">Financial Projections</span>?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our team is ready to discuss the investment opportunity in detail. Reach out directly via WhatsApp for a quick response.
            </p>
            <Button 
              asChild 
              size="lg" 
              className="bg-[hsl(142,70%,45%)] hover:bg-[hsl(142,70%,40%)] text-white text-lg px-8 py-6"
            >
              <a 
                href="https://wa.me/447501785599?text=Hi%2C%20I%27m%20interested%20in%20learning%20more%20about%20Susumi%27s%20investment%20opportunity." 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Contact Us on WhatsApp
              </a>
            </Button>
            <p className="text-sm text-muted-foreground">
              +44 7501 785599 • Typically replies within hours
            </p>
          </Card>
        </section>
      </main>
    </div>
  );
};

export default Financials;
