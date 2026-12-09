import { useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Linkedin } from "lucide-react";
import samIgweImg from "@/assets/team/sam-igwe.jpg";
import matthewCollinsAsset from "@/assets/team/matthew-collins.jpg.asset.json";

const team = [
  { name: "Samuel Igwe", role: "Founder and Chief Executive Officer", image: samIgweImg, linkedin: "https://www.linkedin.com/in/samigwe-susumi/" },
  { name: "Chenyu Wang", role: "Chief Technology Officer", image: null, linkedin: "" },
  { name: "Cheng Gong", role: "Platform Engineer", image: null, linkedin: "" },
  { name: "Matthew Collins", role: "Non-Executive Chairman (Astell Solutions Ltd)", image: matthewCollinsAsset.url, linkedin: "" },
];

interface TeamProps {
  onView: () => void;
}

export const Team = ({ onView }: TeamProps) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          onView();
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [onView]);

  return (
    <section 
      ref={sectionRef}
      id="team" 
      className="section-anchor py-20 px-4"
    >
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          A lean team, paid mainly in <span className="gradient-text">SUSU+ until break-even</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Executive, engineering, marketing and finance roles take 30% of market pay in cash; the rest is SUSU+ vesting over 24 months.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <Card 
              key={index}
              className="p-6 bg-card hover-glow text-center"
            >
              <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-primary/20">
                {member.image ? (
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-secondary text-3xl font-bold gradient-text">
                    {member.name.split(" ").map((w) => w[0]).join("")}
                  </div>
                )}
              </div>
              <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
              <div className="text-primary text-sm font-medium mb-3">{member.role}</div>
              {member.linkedin && (
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-2"
                  onClick={() => window.open(member.linkedin, '_blank')}
                >
                  <Linkedin className="h-4 w-4 mr-2" />
                  LinkedIn
                </Button>
              )}
            </Card>
          ))}
        </div>
        <p className="text-sm text-muted-foreground text-center mt-10 max-w-3xl mx-auto">
          To be appointed: Chief Information Officer, Chief Marketing Officer, fractional CFO, two developers and two community managers. The Swiss resident director and AML officer stay on from the seller.
        </p>
      </div>
    </section>
  );
};
