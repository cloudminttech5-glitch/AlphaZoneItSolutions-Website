import { Rocket, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white">
              <Rocket className="w-6 h-6 text-primary" />
              <span className="text-xl font-display font-bold">Alpha Zone</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Innovative IT solutions for digital transformation. Reliable software, secure data, and modern infrastructure.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#why-us" className="hover:text-primary transition-colors">Why Choose Us</a></li>
              <li><a href="#clients" className="hover:text-primary transition-colors">Our Clients</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                <span className="text-slate-400">Head Office: Dubai, UAE<br/>Alpha Zone Information Technology LLC</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:info@alphazoneit.solutions" className="text-slate-400 hover:text-white">info@alphazoneit.solutions</a>
              </li>
            </ul>
          </div>

          {/* Newsletter / Extra */}
          <div>
            <h4 className="text-white font-bold mb-6">Newsletter</h4>
            <p className="text-slate-400 mb-4">Subscribe to receive updates about our latest technology solutions.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-slate-800 border-none rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-primary outline-none"
              />
              <button className="bg-primary hover:bg-primary/90 text-white rounded-lg px-4 py-2 font-medium transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Alpha Zone Information Technology LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
