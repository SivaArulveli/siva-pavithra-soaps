import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h3 className="font-serif text-2xl font-bold mb-2">SIVA PAVITHRA</h3>
          <p className="text-primary-foreground/70 italic mb-6">
            Handmade Soap with a Heart
          </p>
          
          <div className="flex items-center justify-center gap-2 text-primary-foreground/60 text-sm">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-destructive fill-current" />
            <span>for a meaningful cause</span>
          </div>
          
          <div className="border-t border-primary-foreground/20 mt-8 pt-8">
            <p className="text-primary-foreground/50 text-sm">
              © {new Date().getFullYear()} Siva Pavithra. All rights reserved.
            </p>
            <p className="text-primary-foreground/40 text-xs mt-2">
              For External Use Only | Handmade with Care
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
