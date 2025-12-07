import backLabel from "@/assets/back-label.png";

const ingredients = [
  { name: "Cocos Nucifera (Coconut) Oil", benefit: "Deep moisturizing" },
  { name: "Prunus Amygdalus Dulcis (Almond) Oil", benefit: "Skin softening" },
  { name: "Olea Europaea (Olive) Oil", benefit: "Rich in antioxidants" },
  { name: "Aqua (Water)", benefit: "Pure hydration" },
  { name: "Sodium Hydroxide*", benefit: "Saponification agent" },
  { name: "Sodium Lactate", benefit: "Natural hardener" },
  { name: "Sucrose (Sugar)", benefit: "Gentle exfoliation" },
];

const skinBenefits = [
  "Gently cleanses without stripping natural moisture",
  "Rich in skin-conditioning fatty acids",
  "Helps maintain soft, healthy-looking skin",
];

const freeFrom = ["Parabens", "Sulfates", "Artificial Harsh Chemicals"];

const IngredientsSection = () => {
  return (
    <section id="ingredients" className="py-20 md:py-28 bg-background">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="absolute inset-0 bg-earth/10 rounded-3xl blur-3xl scale-95" />
            <img
              src={backLabel}
              alt="Siva Pavithra Soap - Ingredients Label"
              className="relative z-10 w-full max-w-lg mx-auto rounded-2xl shadow-elevated image-frame"
            />
          </div>
          
          {/* Content */}
          <div className="order-1 lg:order-2">
            <p className="text-accent font-medium tracking-widest uppercase text-sm mb-4">
              Transparency
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6">
              Ingredients (INCI)
            </h2>
            
            <div className="space-y-3 mb-8">
              {ingredients.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between py-2 border-b border-border/50"
                >
                  <span className="text-foreground font-medium">{item.name}</span>
                  <span className="text-muted-foreground text-sm">{item.benefit}</span>
                </div>
              ))}
            </div>
            
            <p className="text-sm text-muted-foreground italic mb-8 p-4 bg-secondary/50 rounded-lg border-l-4 border-primary">
              *Used for saponification only. No free lye remains after curing.
            </p>
            
            {/* Skin Benefits */}
            <div className="mb-8">
              <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Skin Benefits
              </h3>
              <ul className="space-y-3">
                {skinBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Free From */}
            <div className="bg-card rounded-xl p-6 shadow-soft">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">
                Free From
              </h3>
              <div className="flex flex-wrap gap-3">
                {freeFrom.map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 bg-destructive/10 text-destructive rounded-full text-sm font-medium"
                  >
                    ✗ {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IngredientsSection;
