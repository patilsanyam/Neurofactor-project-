import { Star } from "lucide-react";

interface Dish {
  id: number;
  name: string;
  description: string;
  image: string;
  rating: number;
  price: string;
  delay: string;
}

const FeaturedDishes = () => {
  const dishes: Dish[] = [
    {
      id: 1,
      name: "Sambar Rice",
      description: "Traditional sambar with rice and vegetables",
      image:
        "linear-gradient(135deg, hsl(39 95% 54%) 0%, hsl(39 95% 44%) 100%)",
      rating: 4.8,
      price: "₹80",
      delay: "delay-0",
    },
    {
      id: 2,
      name: "Ghee Rice",
      description: "Aromatic ghee rice with cashews and raisins",
      image:
        "linear-gradient(135deg, hsl(39 90% 50%) 0%, hsl(39 85% 40%) 100%)",
      rating: 4.9,
      price: "₹90",
      delay: "delay-100",
    },
    {
      id: 3,
      name: "Curd Rice",
      description: "Creamy curd rice with ginger and green chili",
      image:
        "linear-gradient(135deg, hsl(39 95% 60%) 0%, hsl(39 95% 50%) 100%)",
      rating: 4.7,
      price: "₹75",
      delay: "delay-200",
    },
  ];

  return (
    <section
      id="dishes"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in duration-500">
          <span className="text-xs font-medium text-primary uppercase tracking-widest">
            Discover
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-2 mb-6">
            Our Most
            <br />
            <span className="gradient-text">Popular Dishes</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Handpicked favorites that keep our customers coming back for more
          </p>
        </div>

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dishes.map((dish, index) => (
            <div
              key={dish.id}
              className="animate-in fade-in slide-in-from-bottom-8 duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="group h-full rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20">
                {/* Image container */}
                <div className="relative h-64 md:h-72 overflow-hidden bg-secondary/50">
                  <div
                    className="w-full h-full"
                    style={{ background: dish.image }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>

                  {/* Badge */}
                  <div className="absolute top-4 right-4 bg-primary/90 text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold">
                    {dish.price}
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button className="px-6 py-2 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors">
                      Order Now
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 bg-card border-b border-border">
                  <h3 className="text-xl font-display font-bold mb-2">
                    {dish.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {dish.description}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-1">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className={
                            i < Math.floor(dish.rating)
                              ? "fill-primary text-primary"
                              : "text-muted"
                          }
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground ml-2">
                      {dish.rating}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button className="px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20">
            View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDishes;
