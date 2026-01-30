import { Sparkles, Leaf, Package, Heart } from "lucide-react";

const highlights = [
  {
    icon: Sparkles,
    title: "Gentle on Skin",
    description: "Delicate formulation perfect for all skin types",
  },
  {
    icon: Leaf,
    title: "Made with Natural Oils",
    description: "Pure coconut, almond, and olive oils",
  },
  {
    icon: Package,
    title: "Crafted in Small Batches",
    description: "Handmade with attention to every detail",
  },
  {
    icon: Heart,
    title: "Supports a Good Cause",
    description: "Every purchase contributes to community welfare",
  },
];

const HighlightsSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-accent font-medium tracking-widest uppercase text-sm mb-4">
            Why Choose Us
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
            Product Highlights
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            When you choose Siva Pavithra, you don't just cleanse — you contribute.
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group bg-card rounded-2xl p-6 md:p-8 shadow-soft hover-lift text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HighlightsSection;
