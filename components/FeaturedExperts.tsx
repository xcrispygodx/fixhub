"use client";

import Image from "next/image";

const experts = [
  {
    id: 1,
    name: "Marcus Chen",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
    specialty: "IT & Networking",
    rating: 4.9,
    reviews: 234,
    rate: 45,
    online: true,
    badges: ["Top Rated", "Verified"],
  },
  {
    id: 2,
    name: "Sarah Mitchell",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    specialty: "Home Repair & Electrical",
    rating: 4.8,
    reviews: 189,
    rate: 55,
    online: true,
    badges: ["Pro Expert"],
  },
  {
    id: 3,
    name: "Jake Rodriguez",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jake",
    specialty: "Cars & Auto",
    rating: 4.9,
    reviews: 312,
    rate: 60,
    online: false,
    badges: ["Top Rated", "Expert"],
  },
  {
    id: 4,
    name: "Emily Watson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    specialty: "Appliances & Electronics",
    rating: 4.7,
    reviews: 156,
    rate: 40,
    online: true,
    badges: ["Verified"],
  },
];

export default function FeaturedExperts() {
  return (
    <section className="py-20 bg-surface/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Featured <span className="text-gradient">Experts</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-xl">
              Top-rated professionals ready to help solve your problems. 
              Book a session or get live help now.
            </p>
          </div>
          <button className="btn-secondary whitespace-nowrap">
            View All Experts →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {experts.map((expert) => (
            <div key={expert.id} className="card group">
              <div className="relative mb-4">
                <div className="w-20 h-20 mx-auto rounded-full overflow-hidden bg-surface-light">
                  <Image 
                    src={expert.avatar} 
                    alt={expert.name}
                    fill
                    className="object-cover"
                  />
                </div>
                {expert.online && (
                  <div className="absolute bottom-1 right-1/2 translate-x-8 w-4 h-4 bg-success rounded-full border-2 border-surface" />
                )}
              </div>

              <div className="text-center mb-4">
                <h3 className="font-heading text-lg font-semibold text-text-primary">
                  {expert.name}
                </h3>
                <p className="text-text-secondary text-sm mt-1">{expert.specialty}</p>
                <div className="flex items-center justify-center gap-1 mt-2">
                  <span className="text-warning">★</span>
                  <span className="text-text-primary font-medium">{expert.rating}</span>
                  <span className="text-text-secondary text-sm">({expert.reviews})</span>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-2 mb-4">
                {expert.badges.map((badge) => (
                  <span 
                    key={badge}
                    className="px-2 py-1 text-xs rounded-full bg-accent/10 text-accent border border-accent/20"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div>
                  <span className="text-text-secondary text-sm">Starting at</span>
                  <div className="font-heading text-xl font-bold text-accent">${expert.rate}/hr</div>
                </div>
                <button className="btn-primary py-2 px-4 text-sm">
                  Hire Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}