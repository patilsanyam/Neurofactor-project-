import { MapPin, Phone, Clock } from "lucide-react";

interface Location {
  id: number;
  name: string;
  address: string;
  phone: string;
  hours: string;
}

const Locations = () => {
  const locations: Location[] = [
    {
      id: 1,
      name: "Downtown Branch",
      address: "123 Market Street, City Center",
      phone: "+91 98765 43210",
      hours: "10 AM - 9 PM",
    },
    {
      id: 2,
      name: "East Side Hub",
      address: "456 Business Avenue, East District",
      phone: "+91 98765 43211",
      hours: "10 AM - 9 PM",
    },
    {
      id: 3,
      name: "West Wing",
      address: "789 Riverside Road, West End",
      phone: "+91 98765 43212",
      hours: "10 AM - 9 PM",
    },
    {
      id: 4,
      name: "North Point",
      address: "321 Park Lane, North Quarter",
      phone: "+91 98765 43213",
      hours: "10 AM - 9 PM",
    },
  ];

  return (
    <section
      id="locations"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in duration-500">
          <span className="text-xs font-medium text-primary uppercase tracking-widest">
            Find Us
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-2 mb-6">
            Visit Our
            <br />
            <span className="gradient-text">Convenient Locations</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the closest Tiffin Box location near you for the freshest
            South Indian cuisine
          </p>
        </div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {locations.map((location, index) => (
            <div
              key={location.id}
              className="animate-in fade-in slide-in-from-bottom-8 duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-card border border-border rounded-2xl p-8 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 h-full flex flex-col">
                <h3 className="text-xl font-display font-bold mb-6 text-foreground">
                  {location.name}
                </h3>

                <div className="space-y-4 flex-1">
                  {/* Address */}
                  <div className="flex gap-3">
                    <MapPin
                      size={20}
                      className="text-primary flex-shrink-0 mt-1"
                    />
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground">
                        Address
                      </p>
                      <p className="text-base text-foreground">
                        {location.address}
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex gap-3">
                    <Phone
                      size={20}
                      className="text-primary flex-shrink-0 mt-1"
                    />
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground">
                        Phone
                      </p>
                      <a
                        href={`tel:${location.phone.replace(/\s/g, "")}`}
                        className="text-base text-primary hover:underline"
                      >
                        {location.phone}
                      </a>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex gap-3">
                    <Clock
                      size={20}
                      className="text-primary flex-shrink-0 mt-1"
                    />
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground">
                        Hours
                      </p>
                      <p className="text-base text-foreground">
                        {location.hours}
                      </p>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <button className="mt-6 w-full px-4 py-2 bg-primary/10 text-primary font-semibold rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors">
                  Get Directions
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional CTA Section */}
        <div className="bg-card border border-border rounded-2xl p-8 md:p-12 text-center animate-in fade-in duration-500">
          <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">
            Can't find a location near you?
          </h3>
          <p className="text-base text-muted-foreground mb-6 max-w-2xl mx-auto">
            We offer online ordering with delivery available in selected areas.
            Check our delivery zone to get your tiffin box delivered to your
            doorstep.
          </p>
          <button className="px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20">
            Order Online
          </button>
        </div>
      </div>
    </section>
  );
};

export default Locations;
