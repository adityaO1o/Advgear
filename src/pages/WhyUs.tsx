import { motion } from "framer-motion";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Truck, Heart } from "lucide-react";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const WhyUs = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    
    gsap.fromTo(".feature-card", 
      { y: 50, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".features-grid",
          start: "top 80%",
        }
      }
    );
  }, []);

  const features = [
    {
      icon: Shield,
      title: "Built for Extremes",
      description: "Our gear is tested in the toughest conditions to ensure peak performance and durability."
    },
    {
      icon: Truck,
      title: "Expedition-Ready Shipping",
      description: "Fast and reliable delivery, so your gear arrives before your next big adventure."
    },
    {
      icon: Heart,
      title: "Satisfaction Guaranteed",
      description: "Not satisfied? Our easy return policy ensures a stress-free shopping experience."
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen"
    >
      <Navigation />
      
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="py-16 md:py-20 bg-gradient-to-r from-primary/10 to-primary/5"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-montserrat font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6"
          >
            About Adventure Gear Essentials
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-raleway text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            Our passion is to equip every adventurer for their next great discovery.
          </motion.p>
        </div>
      </motion.section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-montserrat font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-center mb-12 md:mb-16">
            Why Choose Adventure Gear Essentials?
          </h2>

          <div className="features-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card key={index} className="feature-card gear-card text-center">
                  <CardHeader>
                    <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                      <IconComponent className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="font-montserrat text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-raleway text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-16 md:py-20 bg-muted/30"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Adventure team"
                className="rounded-lg adventure-shadow w-full h-[400px] object-cover"
              />
            </div>
            <div>
              <h2 className="font-montserrat font-bold text-4xl mb-6">
                What Our Adventurers Say
              </h2>
              <p className="font-raleway text-lg text-muted-foreground mb-8 leading-relaxed">
                At Adventure Gear Essentials, we believe that the right gear can transform any journey into an unforgettable adventure. Our mission is to provide outdoor enthusiasts, from casual hikers to seasoned mountaineers, with reliable, high-quality equipment that stands up to the challenges of the wild.
              </p>
              <p className="font-raleway text-lg text-muted-foreground mb-8 leading-relaxed">
                We're committed to fostering a love for nature and ensuring every explorer is well-prepared and safe. Every product we offer is carefully selected and tested by our team of outdoor professionals.
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-16 md:py-20"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-montserrat font-bold text-2xl sm:text-3xl md:text-4xl mb-6">
            Ready to Explore?
          </h2>
          <p className="font-raleway text-lg md:text-xl text-muted-foreground mb-8">
            Browse our full range of adventure gear and prepare for your next great outdoor challenge.
          </p>
          <Link to="/gear">
            <Button size="lg" className="font-montserrat font-semibold">
              Find Your Gear Today
            </Button>
          </Link>
        </div>
      </motion.section>

      <Footer />
    </motion.div>
  );
};

export default WhyUs;
