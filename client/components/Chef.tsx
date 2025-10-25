const Chef = () => {
  return (
    <section
      id="chef"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="relative order-2 md:order-1 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl h-96 md:h-full min-h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/5 to-transparent mix-blend-overlay"></div>
              <img
                src="https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=800&q=80"
                alt="Our Brand Chef"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Floating element */}
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-primary/10 rounded-2xl backdrop-blur flex items-center justify-center animate-float">
              <div className="text-4xl">👨‍🍳</div>
            </div>
          </div>

          {/* Right Content */}
          <div className="order-1 md:order-2 animate-in fade-in slide-in-from-right-8 duration-700">
            <span className="text-xs font-medium text-primary uppercase tracking-widest">
              Our Brand Chef
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-2 mb-6">
              Guided by
              <br />
              <span className="gradient-text">Culinary Passion</span>
            </h2>

            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              With over two decades of experience in South Indian cuisine, our
              head chef brings authenticity and innovation to every dish. His
              commitment to traditional recipes combined with modern techniques
              creates an unforgettable dining experience.
            </p>

            <p className="text-base text-muted-foreground mb-8 leading-relaxed">
              "Every tiffin box that leaves our kitchen carries not just food,
              but the legacy of generations. We believe in bringing home-cooked
              goodness to your table, one box at a time."
            </p>

            <div className="flex gap-8 mb-8">
              <div className="animate-in fade-in duration-500 delay-100">
                <div className="text-3xl font-display font-bold text-primary">
                  20+
                </div>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>
              <div className="animate-in fade-in duration-500 delay-200">
                <div className="text-3xl font-display font-bold text-primary">
                  1000+
                </div>
                <p className="text-sm text-muted-foreground">Dishes Created</p>
              </div>
              <div className="animate-in fade-in duration-500 delay-300">
                <div className="text-3xl font-display font-bold text-primary">
                  5⭐
                </div>
                <p className="text-sm text-muted-foreground">Rating</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20">
                Book Chef for Events
              </button>
              <button className="px-8 py-3 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/10 transition-all">
                View Specialties
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Chef;
