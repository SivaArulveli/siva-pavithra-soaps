import { Heart, Users, HandHeart } from "lucide-react";

const ImpactSection = () => {
  return (
    <section id="impact" className="relative py-20 md:py-28 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/assets/foundation-bg.jpeg"
          alt="Siva Foundation"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-earth-dark/85" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-golden font-medium tracking-widest uppercase text-sm mb-4">
            Our Purpose
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6">
            Every Purchase Makes a Difference
          </h2>
          <p className="text-cream/80 text-lg md:text-xl max-w-2xl mx-auto mb-12">
            When you choose Siva Pavithra, you don't just cleanse — you contribute to meaningful change in communities that need it most.
          </p>
          
          {/* Impact Stats */}
          <div className="grid sm:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-golden/20 text-golden mb-4">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-3xl font-bold text-cream mb-2">100%</h3>
              <p className="text-cream/70">Handcrafted with Love</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-golden/20 text-golden mb-4">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-3xl font-bold text-cream mb-2">Community</h3>
              <p className="text-cream/70">Welfare Support</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-golden/20 text-golden mb-4">
                <HandHeart className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-3xl font-bold text-cream mb-2">Direct</h3>
              <p className="text-cream/70">Impact Contribution</p>
            </div>
          </div>
          
          {/* Story Block */}
          <div className="bg-cream/10 backdrop-blur-sm rounded-2xl p-8 md:p-10 border border-cream/20 mb-10">
            <h3 className="font-serif text-2xl md:text-3xl font-semibold text-cream mb-4">
              Why We Do This
            </h3>
            <p className="text-cream/80 text-lg leading-relaxed">
              Siva Pavithra was born from a simple belief — that self-care can be an act of giving. 
              Every bar of soap we create is a bridge between you and the communities we serve. 
              Your daily ritual becomes someone else's hope. This isn't just skincare; 
              it's care that extends beyond the self.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-golden hover:bg-golden/90 text-earth-dark rounded-lg transition-all font-medium flex items-center justify-center gap-2">
              <Heart className="w-5 h-5" />
              Support the Cause
            </button>
            <button className="px-6 py-3 border-2 border-cream/50 text-cream hover:bg-cream/10 rounded-lg transition-all font-medium">
              Learn About Our Mission
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;
