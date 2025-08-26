
import { Mountain, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-muted/50 border-t mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 font-montserrat font-bold text-xl mb-4">
              <Mountain className="h-8 w-8 text-primary" />
              <span>Adventure Gear Essentials</span>
            </div>
            <p className="font-raleway text-muted-foreground max-w-md">
              Your trusted source for high-quality outdoor gear. We equip you for unforgettable adventures.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-montserrat font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/" className="block font-raleway text-muted-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link to="/gear" className="block font-raleway text-muted-foreground hover:text-primary transition-colors">
                Gear
              </Link>
              <Link to="/why-us" className="block font-raleway text-muted-foreground hover:text-primary transition-colors">
                Why Us?
              </Link>
              <a href="#reviews" className="block font-raleway text-muted-foreground hover:text-primary transition-colors">
                Reviews
              </a>
              <a href="#" className="block font-raleway text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="block font-raleway text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-montserrat font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span className="font-raleway">info@adventuregear.com</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span className="font-raleway">+1 (987) 654-3210</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center">
          <p className="font-raleway text-muted-foreground">
            © Adventure Gear Essentials. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
