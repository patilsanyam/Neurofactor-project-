const Hero = () => {
  return (
    <section
      id="hero"
      className="min-h-screen pt-16 flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-b from-background via-background to-secondary/20"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="inline-block mb-6">
              <span className="text-xs font-medium text-primary uppercase tracking-widest bg-primary/10 px-4 py-2 rounded-full">
                🍜 Authentic South Indian
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6 leading-tight">
              Authentic
              <br />
              <span className="gradient-text">South Indian</span>
              <br />
              Cuisine
            </h1>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-md">
              Experience the authentic flavors of South India delivered fresh
              to your door. Every tiffin box crafted with traditional recipes
              and the finest ingredients.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20">
                Explore Menu
              </button>
              <button className="px-8 py-3 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/10 transition-all">
                Learn More
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12">
              <div className="animate-in fade-in duration-700 delay-100">
                <div className="text-3xl font-display font-bold text-primary">500+</div>
                <p className="text-sm text-muted-foreground">Happy Customers</p>
              </div>
              <div className="animate-in fade-in duration-700 delay-200">
                <div className="text-3xl font-display font-bold text-primary">100%</div>
                <p className="text-sm text-muted-foreground">Fresh Daily</p>
              </div>
              <div className="animate-in fade-in duration-700 delay-300">
                <div className="text-3xl font-display font-bold text-primary">10+</div>
                <p className="text-sm text-muted-foreground">Signature Dishes</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-96 md:h-screen flex items-center justify-center animate-in fade-in slide-in-from-right-8 duration-700">
            {/* Decorative element behind image */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-3xl blur-2xl"></div>

            {/* Image container */}
            <div className="relative z-10 w-full max-w-sm">
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2Ff6e2e3a0fb3242aeb4b886f735f3d9d1%2F75dd04f4b78042edb3a13bd38fbddf35?format=webp&width=800"
                  alt="Authentic Tiffin Box"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent"></div>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold text-sm shadow-lg animate-float">
                ⭐ Best Food 2024
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
