import { Linkedin, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const FeaturedAlumni = () => {
  const alumni = [
    {
      name: "Dr. Sarah Ahmed",
      batch: "Batch 2005",
      role: "Chief Medical Officer",
      company: "Global Health Initiative",
      achievement: "Leading COVID-19 research initiatives across 15 countries",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    },
    {
      name: "Mohammad Hassan",
      batch: "Batch 2008",
      role: "Tech Entrepreneur",
      company: "InnovateTech Solutions",
      achievement: "Founded 3 successful startups with $50M+ in funding",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    },
    {
      name: "Fatima Rahman",
      batch: "Batch 2010",
      role: "Education Advocate",
      company: "Learn For All Foundation",
      achievement: "Provided free education to 10,000+ underprivileged children",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
    },
    {
      name: "Ahmed Khan",
      batch: "Batch 2003",
      role: "Financial Strategist",
      company: "Global Investment Partners",
      achievement: "Managing $2B+ portfolio with sustainable investment focus",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    },
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
            Our Notable <span className="text-secondary">Alumni</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Celebrating the extraordinary achievements of our alumni making a difference worldwide
          </p>
        </div>

        {/* Alumni Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {alumni.map((person, index) => (
            <Card
              key={index}
              className="group overflow-hidden hover:shadow-elegant transition-smooth cursor-pointer animate-scale-in bg-card"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={person.image}
                  alt={person.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-smooth">
                  <Button
                    size="sm"
                    variant="secondary"
                    className="w-full"
                  >
                    View Profile
                    <ExternalLink className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-display font-semibold text-xl text-foreground mb-1">
                      {person.name}
                    </h3>
                    <p className="text-sm text-secondary font-medium">
                      {person.batch}
                    </p>
                  </div>
                  <Linkedin className="w-5 h-5 text-muted-foreground hover:text-primary transition-fast cursor-pointer" />
                </div>

                <div className="mb-3">
                  <p className="font-semibold text-foreground">
                    {person.role}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {person.company}
                  </p>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {person.achievement}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="shadow-card hover:shadow-elegant transition-smooth">
            View All Notable Alumni
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedAlumni;
