import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";
import susumiLogo from "@/assets/susumi-corporate-logo.png";

interface HeroProps {
  onCTAClick: (label: string) => void;
}

export const Hero = ({ onCTAClick }: HeroProps) => {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(13, 17, 23, 0.85), rgba(13, 17, 23, 0.9)), url(${heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
          <img src={susumiLogo} alt="Susumi" className="h-20 mx-auto mb-8" />
          <p className="text-sm tracking-widest text-primary uppercase">Susumi Technologies Ltd · Seed Round · December 2026</p>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Funding the launch of
            <br />
            <span className="gradient-text">the Susumi Platform</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Blockchain-powered decentralised crowdfunding, revolutionising access to capital. Launching worldwide on NEAR Protocol, starting with Africa's fast-growing crypto markets, from a supervised Swiss operating company.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button size="lg" className="text-lg px-8 py-6 hover-glow group" onClick={() => onCTAClick("Book a Meeting")}>
              Book a Meeting
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 bg-secondary/50 backdrop-blur-sm hover:bg-primary/20 hover:border-primary/50 transition-all"
              onClick={() => onCTAClick("Request Access Code")}
            >
              Request Access Code
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12">
            {[
              ["US$650,000", "Seed Round"],
              ["15%", "Equity Offered"],
              ["US$3.68M", "Pre-Money Valuation"],
              ["US$4.33M", "Post-Money Valuation"],
            ].map(([v, l]) => (
              <div key={l} className="space-y-2">
                <div className="text-3xl font-bold gradient-text">{v}</div>
                <div className="text-sm text-muted-foreground">{l}</div>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">Ordinary shares in Susumi Technologies Ltd, paid in two tranches. No tokens in the equity terms.</p>
        </div>
      </div>
    </section>
  );
};
