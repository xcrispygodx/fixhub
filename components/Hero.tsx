"use client";

import { useState, useEffect } from "react";

const categories = [
  { name: "Cars", icon: "🚗", color: "#FF6B35" },
  { name: "IT & Tech", icon: "💻", color: "#00D9FF" },
  { name: "Home", icon: "🏠", color: "#2CB67D" },
  { name: "Appliances", icon: "🔧", color: "#F9C846" },
  { name: "Electronics", icon: "📱", color: "#A855F7" },
  { name: "Plumbing", icon: "🚿", color: "#3B82F6" },
];

export default function Hero() {
  const [textIndex, setTextIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const phrases = [
    "Car troubles?",
    "IT issues?",
    "Home repairs?",
    "Need an expert?",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % phrases.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [phrases.length]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 grid-bg overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/50 via-transparent to-primary" />
      
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-secondary/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center">
        <div className="mb-8">
          <h1 className="font-heading text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-text-secondary">Got a problem?</span>
            <br />
            <span 
              key={textIndex}
              className="text-gradient animate-pulse-glow inline-block"
              style={{ minWidth: "300px" }}
            >
              {phrases[textIndex]}
            </span>
          </h1>
          <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto">
            Connect with real experts who solve your problems live. 
            From car troubles to IT issues — get help from verified professionals.
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <input
              type="text"
              placeholder="Describe your problem or search for an expert..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-4 rounded-full bg-surface border border-white/10 text-text-primary placeholder-text-secondary focus:outline-none focus:border-accent transition-all text-lg"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <button className="p-2 hover:bg-surface-light rounded-full transition-colors">
                <svg className="w-5 h-5 text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </button>
              <button className="btn-primary px-6 py-2 rounded-full">
                Find Help
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.name}
              className="flex items-center gap-2 px-5 py-2 rounded-full bg-surface border border-white/10 hover:border-accent transition-all hover:scale-105"
            >
              <span>{cat.icon}</span>
              <span className="text-text-primary text-sm font-medium">{cat.name}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-12 text-center">
          <div>
            <div className="font-heading text-4xl font-bold text-accent">10K+</div>
            <div className="text-text-secondary text-sm mt-1">Problems Solved</div>
          </div>
          <div>
            <div className="font-heading text-4xl font-bold text-accent-secondary">2,500+</div>
            <div className="text-text-secondary text-sm mt-1">Verified Experts</div>
          </div>
          <div>
            <div className="font-heading text-4xl font-bold text-success">98%</div>
            <div className="text-text-secondary text-sm mt-1">Success Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
}