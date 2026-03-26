"use client";

const requests = [
  {
    id: 1,
    title: "Car making strange clicking noise when turning",
    category: "Cars & Automotive",
    urgency: "high",
    budget: 80,
    bids: 3,
    posted: "2 hours ago",
  },
  {
    id: 2,
    title: "Laptop won't connect to WiFi after update",
    category: "IT & Computers",
    urgency: "medium",
    budget: 50,
    bids: 5,
    posted: "30 min ago",
  },
  {
    id: 3,
    title: "Kitchen faucet leaking underneath sink",
    category: "Plumbing",
    urgency: "low",
    budget: 100,
    bids: 2,
    posted: "5 hours ago",
  },
  {
    id: 4,
    title: "Refrigerator not cooling properly",
    category: "Appliances",
    urgency: "high",
    budget: 120,
    bids: 4,
    posted: "1 hour ago",
  },
];

const urgencyColors = {
  high: "#EF4565",
  medium: "#F9C846",
  low: "#2CB67D",
};

export default function ProblemRequests() {
  return (
    <section className="py-20 bg-surface/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Recent Help <span className="text-gradient">Requests</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-xl">
              Post your problem and get bids from verified experts. 
              Find the right help within your budget.
            </p>
          </div>
          <button className="btn-primary">
            Post a Problem
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {requests.map((req) => (
            <div key={req.id} className="card group">
              <div className="flex items-start justify-between mb-3">
                <span 
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{ 
                    backgroundColor: `${urgencyColors[req.urgency as keyof typeof urgencyColors]}20`,
                    color: urgencyColors[req.urgency as keyof typeof urgencyColors],
                    border: `1px solid ${urgencyColors[req.urgency as keyof typeof urgencyColors]}40`
                  }}
                >
                  {req.urgency.toUpperCase()}
                </span>
                <span className="text-text-secondary text-sm">{req.posted}</span>
              </div>

              <h3 className="font-heading text-lg font-semibold text-text-primary group-hover:text-accent transition-colors mb-2">
                {req.title}
              </h3>

              <div className="flex items-center gap-2 mb-4">
                <span className="px-2 py-1 bg-surface-light rounded text-xs text-text-secondary">
                  {req.category}
                </span>
              </div>

              <div className="flex items-end justify-between pt-4 border-t border-white/5">
                <div>
                  <span className="text-text-secondary text-sm">Budget</span>
                  <div className="font-heading text-2xl font-bold text-accent-secondary">${req.budget}</div>
                </div>
                <div className="text-right">
                  <span className="text-text-secondary text-sm">{req.bids} bids</span>
                  <button className="block mt-1 text-accent hover:underline text-sm font-medium">
                    Get Help →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}