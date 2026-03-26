"use client";

import Image from "next/image";

const sessions = [
  {
    id: 1,
    expert: "Marcus Chen",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
    problem: "Network connectivity issues",
    category: "IT & Networking",
    viewers: 128,
    duration: "45:32",
    status: "live",
  },
  {
    id: 2,
    expert: "Sarah Mitchell",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    problem: "Circuit breaker keeps tripping",
    category: "Electrical",
    viewers: 89,
    duration: "23:15",
    status: "live",
  },
  {
    id: 3,
    expert: "Emily Watson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    problem: "Washing machine not draining",
    category: "Appliances",
    viewers: 56,
    duration: "12:48",
    status: "live",
  },
];

export default function LiveSessions() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2 h-2 bg-error rounded-full animate-pulse" />
              <span className="text-error font-medium text-sm uppercase tracking-wider">Live Now</span>
            </div>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Watch Problems <span className="text-gradient">Solved Live</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-xl">
              Join live troubleshooting sessions and learn from experts. 
              See problems get resolved in real-time.
            </p>
          </div>
          <button className="btn-secondary whitespace-nowrap">
            View All Sessions →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sessions.map((session) => (
            <div key={session.id} className="card group cursor-pointer">
              <div className="relative mb-4 rounded-lg overflow-hidden bg-surface-light aspect-video">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center">
                    <svg className="w-8 h-8 text-accent ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="flex items-center gap-1 px-2 py-1 bg-error rounded-full text-white text-xs font-medium">
                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                    LIVE
                  </span>
                  <span className="px-2 py-1 bg-black/50 rounded-full text-white text-xs">
                    {session.duration}
                  </span>
                </div>
                <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 bg-black/50 rounded-full text-white text-xs">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  {session.viewers}
                </div>
              </div>

              <div className="flex items-center gap-3 mb-3">
                <Image 
                  src={session.avatar} 
                  alt={session.expert}
                  width={40}
                  height={40}
                  className="rounded-full bg-surface-light"
                />
                <div>
                  <div className="font-medium text-text-primary">{session.expert}</div>
                  <div className="text-xs text-text-secondary">{session.category}</div>
                </div>
              </div>

              <h3 className="font-heading text-lg font-semibold text-text-primary group-hover:text-accent transition-colors">
                {session.problem}
              </h3>

              <button className="w-full mt-4 py-2 rounded-lg bg-accent/10 text-accent font-medium hover:bg-accent hover:text-white transition-colors">
                Watch Live
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}