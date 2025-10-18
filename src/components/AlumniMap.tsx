import { Globe, Users, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";

const AlumniMap = () => {
  const locations = [
    { country: "Bangladesh", count: 3200, color: "bg-secondary" },
    { country: "United States", count: 680, color: "bg-primary" },
    { country: "United Kingdom", count: 420, color: "bg-accent" },
    { country: "Canada", count: 310, color: "bg-secondary-glow" },
    { country: "Australia", count: 190, color: "bg-primary-glow" },
    { country: "Middle East", count: 520, color: "bg-secondary" },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
            Our Global <span className="text-secondary">Community</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            PZS alumni are making an impact across 6 continents and 45+ countries
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Map Visualization */}
          <div className="relative animate-fade-in">
            <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-2 border-dashed border-primary/20">
              <div className="flex items-center justify-center h-96">
                <div className="relative">
                  <Globe className="w-64 h-64 text-primary/20 animate-float" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="font-display font-bold text-5xl text-foreground mb-2">
                        5,320
                      </div>
                      <div className="text-muted-foreground">
                        Alumni Worldwide
                      </div>
                    </div>
                  </div>
                  
                  {/* Pulse Dots */}
                  <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-secondary rounded-full animate-pulse-glow" />
                  <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-primary rounded-full animate-pulse-glow" style={{ animationDelay: "0.5s" }} />
                  <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-accent rounded-full animate-pulse-glow" style={{ animationDelay: "1s" }} />
                  <div className="absolute top-1/2 right-1/4 w-4 h-4 bg-secondary-glow rounded-full animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
                </div>
              </div>
            </Card>
          </div>

          {/* Location Stats */}
          <div className="space-y-4 animate-slide-in-right">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 gradient-secondary rounded-xl flex items-center justify-center shadow-glow mr-4">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-2xl text-foreground">
                  Regional Distribution
                </h3>
                <p className="text-muted-foreground">
                  Our members across the globe
                </p>
              </div>
            </div>

            {locations.map((location, index) => (
              <Card
                key={index}
                className="p-6 hover:shadow-card transition-smooth cursor-pointer group animate-fade-in bg-card"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${location.color}`} />
                    <div>
                      <h4 className="font-semibold text-foreground group-hover:text-primary transition-fast">
                        {location.country}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {location.count} alumni
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span className="font-semibold text-foreground">
                      {((location.count / 5320) * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="mt-3 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full ${location.color} transition-all duration-1000 ease-out`}
                    style={{ width: `${(location.count / 5320) * 100}%` }}
                  />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AlumniMap;
