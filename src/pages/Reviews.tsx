
import { motion } from "framer-motion";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Star, User } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Reviews = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    
    gsap.fromTo(".review-card", 
      { y: 50, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".reviews-grid",
          start: "top 80%",
        }
      }
    );
  }, []);

  const allReviews = [
    {
      name: "Alex Rivera",
      location: "Colorado, USA",
      rating: 5,
      review: "Adventure Gear Essentials has the best quality gear! My new backpack survived the Rockies without a scratch. The customer service was exceptional too.",
      product: "Waterproof Hiking Backpack",
      date: "March 2024"
    },
    {
      name: "Sarah Chen",
      location: "British Columbia, Canada",
      rating: 5,
      review: "Their tent is incredibly light and easy to set up. Perfect for my solo trips! I've used it in rain and snow - completely waterproof.",
      product: "Lightweight Camping Tent",
      date: "February 2024"
    },
    {
      name: "Mike Davies",
      location: "Patagonia, Chile",
      rating: 5,
      review: "Finally, boots that truly handle all terrains. My feet thank you! No blisters even after 20-mile hikes.",
      product: "All-Terrain Hiking Boots",
      date: "January 2024"
    },
    {
      name: "Emma Thompson",
      location: "Scottish Highlands, UK",
      rating: 4,
      review: "Great water bottle that keeps my tea hot for hours during cold mountain mornings. Excellent build quality.",
      product: "Insulated Water Bottle",
      date: "March 2024"
    },
    {
      name: "Carlos Rodriguez",
      location: "Andes Mountains, Peru",
      rating: 5,
      review: "The first aid kit saved my hiking partner when he cut his hand. Comprehensive and well-organized supplies.",
      product: "Compact First Aid Kit",
      date: "February 2024"
    },
    {
      name: "Lisa Park",
      location: "Yosemite, USA",
      rating: 5,
      review: "This camp stove is amazing! Lightweight, efficient, and reliable. Cooked for a group of 6 without issues.",
      product: "Portable Camp Stove",
      date: "March 2024"
    },
    {
      name: "James Wilson",
      location: "Alps, Switzerland",
      rating: 4,
      review: "Excellent headlamp with great battery life. The red light feature is perfect for night photography.",
      product: "Headlamp with Red Light",
      date: "January 2024"
    },
    {
      name: "Anna Mueller",
      location: "Black Forest, Germany",
      rating: 5,
      review: "These socks are a game-changer! No more wet feet or blisters. They dry incredibly fast too.",
      product: "Quick-Dry Hiking Socks",
      date: "February 2024"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="py-20 bg-gradient-to-r from-primary/10 to-primary/5"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-montserrat font-bold text-4xl md:text-6xl mb-6"
          >
            Customer Reviews
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-raleway text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            Hear what our adventurers have to say about their gear and experiences.
          </motion.p>
        </div>
      </motion.section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reviews-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allReviews.map((review, index) => (
              <Card key={index} className="review-card gear-card h-full">
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="bg-primary/10 p-2 rounded-full">
                      <User className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-montserrat font-semibold text-lg">{review.name}</h3>
                      <p className="font-raleway text-sm text-muted-foreground">{review.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <span className="font-raleway text-sm text-muted-foreground">{review.date}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="font-raleway text-muted-foreground mb-4 italic">
                    "{review.review}"
                  </p>
                  <div className="bg-muted/50 p-3 rounded-lg">
                    <p className="font-montserrat font-medium text-sm">Product: {review.product}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Reviews;
