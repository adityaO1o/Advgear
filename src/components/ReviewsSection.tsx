
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const ReviewsSection = () => {
  const reviews = [
    {
      text: "Adventure Gear Essentials has the best quality gear! My new backpack survived the Rockies without a scratch.",
      author: "Alex Rivera",
      location: "Colorado, USA",
      rating: 5
    },
    {
      text: "Their tent is incredibly light and easy to set up. Perfect for my solo trips!",
      author: "Sarah Chen",
      location: "British Columbia, Canada",
      rating: 5
    },
    {
      text: "Finally, boots that truly handle all terrains. My feet thank you!",
      author: "Mike Davies",
      location: "Patagonia, Chile",
      rating: 5
    }
  ];

  return (
    <section id="reviews" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-montserrat font-bold text-4xl md:text-5xl mb-4">
            Hear From Our Happy Adventurers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {reviews.map((review, index) => (
            <Card key={index} className="gear-card">
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="font-raleway text-muted-foreground mb-4 italic">
                  "{review.text}"
                </p>
                <div>
                  <p className="font-montserrat font-semibold">- {review.author}</p>
                  <p className="font-raleway text-sm text-muted-foreground">{review.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <a href="#reviews" className="font-raleway text-primary hover:underline">
            Read All Reviews
          </a>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
