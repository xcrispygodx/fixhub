"use client";

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Describe Your Problem",
      description: "Post your issue with details about what's wrong. Include photos or videos if possible.",
    },
    {
      number: "02",
      title: "Get Expert Bids",
      description: "Verified experts review your problem and send their proposals with rates and timeframes.",
    },
    {
      number: "03",
      title: "Solve It Live",
      description: "Connect with your chosen expert via video or chat and solve the problem in real-time.",
    },
    {
      number: "04",
      title: "Pay & Rate",
      description: "Release payment once satisfied. Rate your expert to help the community.",
    },
  ];

  return (
    <section className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            How <span className="text-gradient">It Works</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Get help from real experts in four simple steps. No matter the problem, 
            we&apos;re here to connect you with the right person.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-gradient-to-r from-accent to-accent-secondary opacity-30" />
              )}
              <div className="relative text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-accent to-accent-secondary flex items-center justify-center">
                  <span className="font-heading text-2xl font-bold text-white">{step.number}</span>
                </div>
                <h3 className="font-heading text-xl font-semibold text-text-primary mb-3">
                  {step.title}
                </h3>
                <p className="text-text-secondary text-sm">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="btn-primary text-lg px-8 py-4">
            Get Started Now →
          </button>
        </div>
      </div>
    </section>
  );
}