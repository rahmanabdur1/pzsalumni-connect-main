import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import FeaturedAlumni from "@/components/FeaturedAlumni";
import UpcomingEvents from "@/components/UpcomingEvents";
import LatestNews from "@/components/LatestNews";
import AlumniMap from "@/components/AlumniMap";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <FeaturedAlumni />
        <UpcomingEvents />
        <LatestNews />
        <AlumniMap />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
