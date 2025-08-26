import { motion } from "framer-motion";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Star, ShoppingCart } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Gear = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    
    gsap.fromTo(".product-card", 
      { y: 50, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".products-grid",
          start: "top 80%",
        }
      }
    );
  }, []);

  const products = [
    {
      name: "Waterproof Hiking Backpack",
      description: "Durable and spacious for multi-day treks.",
      price: "$89.99",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      name: "Lightweight Camping Tent",
      description: "Easy setup, perfect for solo or duo adventurers.",
      price: "$129.00",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      name: "Insulated Water Bottle (1L)",
      description: "Keeps drinks cold for 24 hours, hot for 12.",
      price: "$29.50",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      name: "All-Terrain Hiking Boots",
      description: "Superior grip and comfort for challenging trails.",
      price: "$110.00",
      rating: 4.9,
      image: "https://www.switchbacktravel.com/sites/default/files/articles%20/Hiking%20Boots%20(Lowa%20Renegade%20GTX%20on%20rock)%20(m).jpg"
    },
    {
      name: "Compact First Aid Kit",
      description: "Essential for minor injuries on the trail.",
      price: "$18.00",
      rating: 4.5,
      image: "https://m.media-amazon.com/images/I/518-8gBne1L._UF1000,1000_QL80_.jpg"
    },
    {
      name: "Portable Camp Stove",
      description: "Cook hot meals anywhere with this lightweight stove.",
      price: "$55.00",
      rating: 4.6,
      image: "https://images-cdn.ubuy.co.in/634ec0016f46a755cf1387dd-coleman-1-burner-butane-camping-stove.jpg"
    },
    {
      name: "Headlamp with Red Light",
      description: "Illuminate your path while preserving night vision.",
      price: "$22.00",
      rating: 4.7,
      image: "https://m.media-amazon.com/images/I/71vcN2l6eJL.jpg"
    },
    {
      name: "Quick-Dry Hiking Socks (3-pack)",
      description: "Stay comfortable and blister-free on long hikes.",
      price: "$28.00",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-montserrat font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6"
          >
            Explore Our Adventure Gear
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-raleway text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            Everything you need for a comfortable, convenient, and worry-free outdoor experience.
          </motion.p>
        </div>
      </motion.section>

      {/* Products Grid */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-montserrat font-bold text-2xl sm:text-3xl md:text-4xl mb-8 md:mb-12 text-center">
            Our Top Picks for Every Adventurer
          </h2>

          <div className="products-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {products.map((product, index) => (
              <Card key={index} className="product-card gear-card group">
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader className="pb-2">
                  <h3 className="font-montserrat font-semibold text-lg">{product.name}</h3>
                  <p className="font-raleway text-muted-foreground text-sm">{product.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-montserrat font-bold text-xl text-primary">{product.price}</span>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-raleway text-sm">({product.rating})</span>
                    </div>
                  </div>
                  <Button className="w-full font-montserrat font-semibold">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-16 md:py-20 bg-muted/30"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-montserrat font-bold text-2xl sm:text-3xl md:text-4xl mb-6">
            Ready to Pack Smart for the Wild?
          </h2>
          <p className="font-raleway text-lg md:text-xl text-muted-foreground mb-8">
            Find the perfect gear for your next big outdoor challenge.
          </p>
          <Button size="lg" className="font-montserrat font-semibold">
            Shop Now
          </Button>
        </div>
      </motion.section>

      <Footer />
    </motion.div>
  );
};

export default Gear;
