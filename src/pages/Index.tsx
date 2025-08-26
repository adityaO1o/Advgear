
import { motion } from "framer-motion";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import MissionSection from "@/components/MissionSection";
import CategoriesSection from "@/components/CategoriesSection";
import ReviewsSection from "@/components/ReviewsSection";
import Footer from "@/components/Footer";

gsap.registerPlugin(ScrollTrigger);

const Index = () => {
  useEffect(() => {
    window.scrollTo(0, 0);

    // GSAP animations for scroll-triggered elements
    gsap.fromTo(".mission-content", 
      { x: -50, opacity: 0 },
      { 
        x: 0, 
        opacity: 1, 
        duration: 1,
        scrollTrigger: {
          trigger: ".mission-section",
          start: "top 80%",
        }
      }
    );

    gsap.fromTo(".mission-image", 
      { x: 50, opacity: 0 },
      { 
        x: 0, 
        opacity: 1, 
        duration: 1,
        scrollTrigger: {
          trigger: ".mission-section",
          start: "top 80%",
        }
      }
    );

    gsap.fromTo(".category-card", 
      { y: 50, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".categories-grid",
          start: "top 80%",
        }
      }
    );

    gsap.fromTo(".review-card", 
      { scale: 0.8, opacity: 0 },
      { 
        scale: 1, 
        opacity: 1, 
        duration: 0.6, 
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".reviews-grid",
          start: "top 80%",
        }
      }
    );
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen"
    >
      <Navigation />
      <HeroSection />
      <MissionSection />
      <CategoriesSection />
      <ReviewsSection />
      <Footer />
    </motion.div>
  );
};

export default Index;
