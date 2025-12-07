import { useState } from "react";
import { X, ZoomIn } from "lucide-react";
import frontLabel from "@/assets/front-label.png";
import backLabel from "@/assets/back-label.png";

const galleryImages = [
  { src: frontLabel, alt: "Siva Pavithra Front Label", title: "Product Overview" },
  { src: backLabel, alt: "Siva Pavithra Ingredients Label", title: "Ingredients & Benefits" },
];

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="py-20 md:py-28 bg-secondary/30">
      <div className="container">
        <div className="text-center mb-16">
          <p className="text-accent font-medium tracking-widest uppercase text-sm mb-4">
            Product Gallery
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
            Our Packaging
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Thoughtfully designed labels that reflect our commitment to transparency and nature.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {galleryImages.map((image) => (
            <div
              key={image.alt}
              className="group relative cursor-pointer"
              onClick={() => setSelectedImage(image.src)}
            >
              <div className="relative overflow-hidden rounded-2xl shadow-card group-hover:shadow-elevated transition-all duration-500">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300 flex items-center justify-center">
                  <ZoomIn className="w-12 h-12 text-cream opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
              <p className="text-center mt-4 font-serif text-lg text-foreground font-medium">
                {image.title}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/90 backdrop-blur-md p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-cream hover:text-golden transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>
          <img
            src={selectedImage}
            alt="Gallery preview"
            className="max-w-full max-h-[90vh] rounded-xl shadow-elevated animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default GallerySection;
