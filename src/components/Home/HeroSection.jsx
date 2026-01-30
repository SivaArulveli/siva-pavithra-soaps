import { ArrowDown, Heart } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background with kraft texture */}
      <div className="absolute inset-0 bg-gradient-to-b from-kraft via-background to-secondary kraft-texture opacity-60" />
      
      {/* Decorative botanical elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-golden/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <p className="text-accent font-medium tracking-widest uppercase text-sm mb-4 animate-fade-up">
              Handmade with Love
            </p>
            
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-primary leading-tight mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
              SIVA<br />PAVITHRA
            </h1>
            
            <p className="font-serif text-2xl md:text-3xl text-accent italic mb-4 animate-fade-up" style={{ animationDelay: "0.2s" }}>
              Handmade Soap with a Heart
            </p>
            
            <p className="text-xl md:text-2xl font-serif font-semibold text-foreground mb-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
              Pure. Natural. Purposeful.
            </p>
            
            <p className="text-muted-foreground text-lg max-w-lg mx-auto lg:mx-0 mb-8 animate-fade-up" style={{ animationDelay: "0.4s" }}>
              Our handcrafted soaps are made with nourishing natural oils and lots of love — all to support a meaningful cause.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-up" style={{ animationDelay: "0.5s" }}>
              <button className="group px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all font-medium flex items-center justify-center gap-2">
                Order Now
                <Heart className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </button>
              <button className="px-6 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary/10 transition-all font-medium">
                Learn More
              </button>
            </div>
          </div>
          
          {/* Product Image */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              {/* Glow effect behind image */}
              <div className="absolute inset-0 bg-primary/10 rounded-3xl blur-3xl scale-90" />
              
              {/* Main product label image */}
              <img
                src="/assets/front-label.png"
                alt="Siva Pavithra Handmade Soap - Front Label"
                className="relative z-10 w-full max-w-md rounded-2xl shadow-elevated animate-float hover:scale-105 transition-transform duration-500"
              />
              
              {/* Decorative badge */}
              <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground rounded-full px-4 py-2 shadow-card animate-float-delayed">
                <span className="text-sm font-semibold">100% Natural</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
          <a href="#about" className="text-primary/60 hover:text-primary transition-colors">
            <ArrowDown size={28} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
