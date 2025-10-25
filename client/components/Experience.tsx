import { Check } from "lucide-react";

const Experience = () => {
  const features = [
    "Authentic South Indian recipes passed down for generations",
    "Fresh ingredients sourced daily from local markets",
    "Prepared by experienced chefs with 20+ years expertise",
    "Hygienic and certified kitchen facilities",
    "Customizable tiffin boxes for dietary preferences",
    "Same-day delivery available in selected areas",
  ];

  return (
    <section
      id="about"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-secondary/30 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-in fade-in slide-in-from-left-8 duration-700">
            <span className="text-xs font-medium text-primary uppercase tracking-widest">
              Experience
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-2 mb-6">
              Experience
              <br />
              <span className="gradient-text">
                Authentic South Indian Flavors
              </span>
              <br />
              at the Tiffin Box
            </h2>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              We bring the warmth and authenticity of South Indian home cooking
              to your table. Each tiffin box is a celebration of tradition,
              crafted with love and the finest ingredients.
            </p>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex gap-3 items-start animate-in fade-in duration-500"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-1">
                    <Check size={16} className="text-primary" />
                  </div>
                  <span className="text-base text-foreground">{feature}</span>
                </div>
              ))}
            </div>

            <button className="mt-8 px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20">
              Discover Our Story
            </button>
          </div>

          {/* Right Image */}
          <div className="relative animate-in fade-in slide-in-from-right-8 duration-700">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl h-96 md:h-full min-h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-primary/10 to-primary/20 mix-blend-overlay"></div>
              <img
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80"
                alt="South Indian Dining Experience"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-xl p-6 shadow-xl max-w-xs animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
              <div className="text-4xl font-display font-bold text-primary mb-2">
                20+
              </div>
              <p className="text-sm text-muted-foreground">
                Years of culinary excellence in South Indian cuisine
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
