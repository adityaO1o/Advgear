
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h1 className="font-montserrat font-bold text-5xl md:text-7xl mb-6 animate-fade-in-up">
          Conquer Your Next Adventure
        </h1>
        <p className="font-raleway text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
          Equip yourself with high-performance gear built for the wild. Your ultimate outdoor experience starts here.
        </p>
        <Link to="/gear">
          <Button size="lg" className="font-montserrat font-semibold text-lg px-8 py-6 bg-primary hover:bg-primary/90">
            Shop All Gear
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;
