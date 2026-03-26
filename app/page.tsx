import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import FeaturedExperts from "@/components/FeaturedExperts";
import LiveSessions from "@/components/LiveSessions";
import ProblemRequests from "@/components/ProblemRequests";
import HowItWorks from "@/components/HowItWorks";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Categories />
      <FeaturedExperts />
      <LiveSessions />
      <ProblemRequests />
      <HowItWorks />
      <CallToAction />
      <Footer />
    </main>
  );
}