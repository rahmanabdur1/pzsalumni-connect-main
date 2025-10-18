import { Sparkles, ArrowRight, Heart, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const CTASection = () => {
  const benefits = [
    {
      icon: Heart,
      title: "Lifetime Membership",
      description: "Connect with 5000+ alumni globally",
    },
    {
      icon: Briefcase,
      title: "Career Opportunities",
      description: "Access exclusive job postings",
    },
    {
      icon: Sparkles,
      title: "Exclusive Events",
      description: "Networking & reunion events",
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-primary" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-primary-foreground mb-4">
              Ready to Join Our <span className="text-secondary">Community</span>?
            </h2>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
              Become a registered member and unlock exclusive benefits, networking opportunities, and lifelong connections.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {benefits.map((benefit, index) => (
              <Card
                key={index}
                className="p-6 bg-primary-foreground/10 backdrop-blur-sm border-primary-foreground/20 hover:bg-primary-foreground/15 transition-smooth text-center animate-scale-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 gradient-secondary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-glow">
                  <benefit.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-xl text-primary-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-primary-foreground/80">
                  {benefit.description}
                </p>
              </Card>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              className="gradient-secondary text-primary shadow-glow hover:shadow-elegant hover:scale-105 transition-smooth text-lg px-10 py-6 h-auto group"
            >
              Register Now
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-smooth" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20 backdrop-blur-sm text-lg px-10 py-6 h-auto"
            >
              Learn More
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-12 text-center">
            <p className="text-primary-foreground/70 mb-4">
              Join thousands of alumni who have already registered
            </p>
            <div className="flex items-center justify-center space-x-8">
              <div>
                <div className="font-display font-bold text-3xl text-secondary">
                  5,000+
                </div>
                <div className="text-sm text-primary-foreground/70">
                  Registered Members
                </div>
              </div>
              <div className="w-px h-12 bg-primary-foreground/20" />
              <div>
                <div className="font-display font-bold text-3xl text-secondary">
                  120+
                </div>
                <div className="text-sm text-primary-foreground/70">
                  Events Annually
                </div>
              </div>
              <div className="w-px h-12 bg-primary-foreground/20" />
              <div>
                <div className="font-display font-bold text-3xl text-secondary">
                  45+
                </div>
                <div className="text-sm text-primary-foreground/70">
                  Countries Worldwide
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
