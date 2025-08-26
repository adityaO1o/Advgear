
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const MissionSection = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-montserrat font-bold text-4xl md:text-5xl mb-6">
              Our Mission: Empowering Explorers
            </h2>
            <p className="font-raleway text-lg text-muted-foreground mb-8 leading-relaxed">
              At Adventure Gear Essentials, we believe that the right gear can transform any journey into an unforgettable adventure. Our mission is to provide outdoor enthusiasts, from casual hikers to seasoned mountaineers, with reliable, high-quality equipment that stands up to the challenges of the wild. We're committed to fostering a love for nature and ensuring every explorer is well-prepared and safe.
            </p>
            <Link to="/why-us">
              <Button variant="outline" size="lg" className="font-montserrat font-semibold">
                Learn More About Us
              </Button>
            </Link>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
              alt="Adventure gear in nature"
              className="rounded-lg adventure-shadow w-full h-[400px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
