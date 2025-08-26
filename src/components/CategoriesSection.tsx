
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Backpack, Home, Footprints } from "lucide-react";
import { Link } from "react-router-dom";

const CategoriesSection = () => {
  const categories = [
    {
      icon: Backpack,
      title: "Backpacks & Bags",
      description: "Carry your world on your back with comfort and durability.",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      icon: Home,
      title: "Tents & Shelters",
      description: "Your portable home in the heart of nature.",
      image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      icon: Footprints,
      title: "Footwear",
      description: "Comfort and grip for every step of your journey.",
      image: "https://wildcraft.com/media/mageplaza/blog/post/2/_/2_generic_image_1_.jpg"
    },
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-montserrat font-bold text-4xl md:text-5xl mb-4">
            Explore Our Top Categories
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {categories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <Card key={index} className="gear-card overflow-hidden group cursor-pointer">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                  <IconComponent className="absolute top-4 left-4 h-8 w-8 text-white" />
                </div>
                <CardHeader>
                  <CardTitle className="font-montserrat text-xl">{category.title}</CardTitle>
                  <CardDescription className="font-raleway">
                    {category.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <Link to="/gear">
            <Button size="lg" className="font-montserrat font-semibold">
              View All Categories
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
