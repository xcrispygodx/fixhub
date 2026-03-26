"use client";

export default function CallToAction() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-accent-secondary/20" />
      <div className="absolute inset-0 grid-bg opacity-30" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
          Ready to <span className="text-gradient">Solve Problems</span>?
        </h2>
        <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto">
          Join thousands of experts earning money by helping others. 
          Whether you&apos;re a mechanic, IT pro, or handyman — there&apos;s work for you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="btn-primary text-lg px-8 py-4">
            Become an Expert
          </button>
          <button className="btn-secondary text-lg px-8 py-4">
            Learn More
          </button>
        </div>
        
        <div className="mt-12 flex flex-wrap justify-center gap-8 text-center">
          <div>
            <div className="font-heading text-3xl font-bold text-accent">$50/hr</div>
            <div className="text-text-secondary text-sm mt-1">Avg. Earnings</div>
          </div>
          <div>
            <div className="font-heading text-3xl font-bold text-accent-secondary">Flexible</div>
            <div className="text-text-secondary text-sm mt-1">Work Schedule</div>
          </div>
          <div>
            <div className="font-heading text-3xl font-bold text-success">Instant</div>
            <div className="text-text-secondary text-sm mt-1">Payments</div>
          </div>
        </div>
      </div>
    </section>
  );
}