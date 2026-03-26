"use client";

const categories = [
  { name: "Cars & Automotive", icon: "🚗", count: 342, color: "#FF6B35" },
  { name: "IT & Computers", icon: "💻", count: 521, color: "#00D9FF" },
  { name: "Home Repair", icon: "🏠", count: 289, color: "#2CB67D" },
  { name: "Appliances", icon: "🔧", count: 198, color: "#F9C846" },
  { name: "Electronics", icon: "📱", count: 267, color: "#A855F7" },
  { name: "Plumbing", icon: "🚿", count: 156, color: "#3B82F6" },
  { name: "Electrical", icon: "⚡", count: 134, color: "#F59E0B" },
  { name: "Networking", icon: "🌐", count: 187, color: "#10B981" },
  { name: "Other", icon: "📦", count: 95, color: "#6B7280" },
];

export default function Categories() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Browse by <span className="text-gradient">Category</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Find the right expert for your specific problem. Filter by category to find 
            verified professionals in your area of need.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, index) => (
            <button
              key={cat.name}
              className="card group text-left"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div 
                  className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl"
                  style={{ backgroundColor: `${cat.color}20` }}
                >
                  {cat.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-heading text-xl font-semibold text-text-primary group-hover:text-accent transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-text-secondary text-sm mt-1">
                    {cat.count} experts available
                  </p>
                </div>
                <svg 
                  className="w-5 h-5 text-text-secondary group-hover:text-accent group-hover:translate-x-1 transition-all" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}