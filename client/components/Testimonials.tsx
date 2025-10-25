import { Star } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
}

const Testimonials = () => {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Priya Sharma",
      role: "Regular Customer",
      content:
        "The tiffin boxes are absolutely authentic! It feels like eating homemade food made by my grandmother. Best investment for healthy eating.",
      rating: 5,
    },
    {
      id: 2,
      name: "Rajesh Kumar",
      role: "Office Worker",
      content:
        "I've been ordering for 6 months now. The consistency in quality and taste is remarkable. Highly recommended!",
      rating: 5,
    },
    {
      id: 3,
      name: "Anjali Patel",
      role: "Food Blogger",
      content:
        "Authentic South Indian flavors that transport you to the streets of Chennai. A true culinary gem in the city.",
      rating: 5,
    },
    {
      id: 4,
      name: "Vikram Singh",
      role: "Software Engineer",
      content:
        "Perfect for busy weekdays. No compromise on quality despite the quick turnaround. Keep up the great work!",
      rating: 5,
    },
  ];

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-secondary/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in duration-500">
          <span className="text-xs font-medium text-primary uppercase tracking-widest">
            What Our Customers Say
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-2 mb-6">
            Loved by
            <br />
            <span className="gradient-text">Our Community</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="animate-in fade-in slide-in-from-bottom-8 duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-card border border-border rounded-2xl p-8 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 h-full">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-primary text-primary"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-base text-foreground mb-6 leading-relaxed italic">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center font-display font-bold text-lg text-primary">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <button className="px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20">
            Share Your Review
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
