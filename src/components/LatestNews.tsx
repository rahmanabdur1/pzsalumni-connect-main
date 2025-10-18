import { Clock, ArrowRight, Tag } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const LatestNews = () => {
  const news = [
    {
      title: "PZS Alumni Association Launches Scholarship Fund",
      excerpt: "Announcing a new scholarship program to support underprivileged students from our alma mater...",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=500&fit=crop",
      category: "Announcement",
      date: "2 days ago",
      readTime: "5 min read",
    },
    {
      title: "Success Story: Alumni Entrepreneur Expands to 5 Countries",
      excerpt: "Meet Mohammad Hassan, who transformed his startup into a multinational success story...",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&h=500&fit=crop",
      category: "Success Story",
      date: "1 week ago",
      readTime: "8 min read",
    },
    {
      title: "Annual Reunion 2025: Early Bird Registration Open",
      excerpt: "Don't miss the biggest gathering of the year! Early bird tickets now available with special discounts...",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=500&fit=crop",
      category: "Events",
      date: "2 weeks ago",
      readTime: "3 min read",
    },
    {
      title: "New Committee Members Elected for 2025-2027",
      excerpt: "Congratulations to the newly elected executive committee members who will lead our association...",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop",
      category: "Community",
      date: "3 weeks ago",
      readTime: "6 min read",
    },
    {
      title: "Alumni Blood Donation Drive Saves 50+ Lives",
      excerpt: "Our recent blood donation campaign was a massive success with overwhelming participation...",
      image: "https://images.unsplash.com/photo-1615461066159-fea0960485d5?w=800&h=500&fit=crop",
      category: "Social Impact",
      date: "1 month ago",
      readTime: "4 min read",
    },
    {
      title: "Virtual Networking Session: Tech Industry Insights",
      excerpt: "Join our monthly virtual networking session featuring alumni working in leading tech companies...",
      image: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800&h=500&fit=crop",
      category: "Networking",
      date: "1 month ago",
      readTime: "7 min read",
    },
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
            Latest <span className="text-secondary">News</span> & Updates
          </h2>
          <p className="text-lg text-muted-foreground">
            Stay informed about the latest happenings in our alumni community
          </p>
        </div>

        {/* Featured News (First Item - Large) */}
        <Card className="overflow-hidden mb-8 hover:shadow-elegant transition-smooth group cursor-pointer animate-scale-in bg-card">
          <div className="grid lg:grid-cols-2 gap-0">
            <div className="relative h-64 lg:h-full overflow-hidden">
              <img
                src={news[0].image}
                alt={news[0].title}
                className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
              />
              <div className="absolute top-4 left-4">
                <Badge className="bg-secondary text-secondary-foreground shadow-glow">
                  Featured
                </Badge>
              </div>
            </div>
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <Badge variant="outline" className="w-fit mb-4">
                <Tag className="w-3 h-3 mr-1" />
                {news[0].category}
              </Badge>
              <h3 className="font-display font-bold text-3xl text-foreground mb-4 group-hover:text-primary transition-fast">
                {news[0].title}
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed text-lg">
                {news[0].excerpt}
              </p>
              <div className="flex items-center text-sm text-muted-foreground mb-6">
                <Clock className="w-4 h-4 mr-2" />
                <span>{news[0].date} • {news[0].readTime}</span>
              </div>
              <Button className="w-fit gradient-secondary shadow-card hover:shadow-glow transition-smooth group/btn">
                Read More
                <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-smooth" />
              </Button>
            </div>
          </div>
        </Card>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {news.slice(1).map((item, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-elegant transition-smooth group cursor-pointer animate-fade-in bg-card"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-card/90 backdrop-blur-sm">
                    {item.category}
                  </Badge>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display font-semibold text-lg text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-fast">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {item.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    <span>{item.date}</span>
                  </div>
                  <span>{item.readTime}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button size="lg" variant="outline" className="shadow-card hover:shadow-elegant transition-smooth">
            View All News & Updates
          </Button>
        </div>
      </div>
    </section>
  );
};

export default LatestNews;
