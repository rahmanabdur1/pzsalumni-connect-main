import { Calendar, MapPin, Users, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const UpcomingEvents = () => {
  const events = [
    {
      title: "Annual Alumni Reunion 2025",
      date: "March 15, 2025",
      time: "6:00 PM - 11:00 PM",
      location: "Grand Hall, Dhaka",
      attendees: 250,
      category: "Reunion",
      fee: "Free",
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=400&fit=crop",
    },
    {
      title: "Career Development Workshop",
      date: "March 22, 2025",
      time: "2:00 PM - 5:00 PM",
      location: "Online via Zoom",
      attendees: 180,
      category: "Workshop",
      fee: "৳500",
      image: "https://images.unsplash.com/photo-1560439514-4e9645039924?w=800&h=400&fit=crop",
    },
    {
      title: "Sports Day & Family Picnic",
      date: "April 5, 2025",
      time: "10:00 AM - 6:00 PM",
      location: "National Stadium Ground",
      attendees: 420,
      category: "Social",
      fee: "৳300",
      image: "https://images.unsplash.com/photo-1529619768328-e37af76c6fe5?w=800&h=400&fit=crop",
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
            Upcoming <span className="text-secondary">Events</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Don't miss out on these exciting opportunities to reconnect and network
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-elegant transition-smooth group animate-fade-in bg-card"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Event Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-secondary text-secondary-foreground shadow-glow">
                    {event.category}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <Badge variant="secondary" className="bg-card">
                    {event.fee}
                  </Badge>
                </div>
              </div>

              {/* Event Details */}
              <div className="p-6">
                <h3 className="font-display font-semibold text-xl text-foreground mb-4 group-hover:text-primary transition-fast">
                  {event.title}
                </h3>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4 mr-2 text-secondary" />
                    <span>{event.date} • {event.time}</span>
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 mr-2 text-secondary" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Users className="w-4 h-4 mr-2 text-secondary" />
                    <span>{event.attendees} attending</span>
                  </div>
                </div>

                <Button className="w-full gradient-secondary shadow-card hover:shadow-glow transition-smooth group">
                  Register Now
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-smooth" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="shadow-card hover:shadow-elegant transition-smooth">
            View All Events
          </Button>
        </div>
      </div>
    </section>
  );
};

export default UpcomingEvents;
