import React from "react";
import Hero from "../components/Hero/Hero";
import Events from "../components/Events/Event";
import About from "../components/About/About";
import Pricing from "../components/Pricing/pricing";

const HomePage = () => {
  return (
    <>
      {/* Hero */}
      <section id="hero">
        <Hero />
      </section>

      {/* Other Sections */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <section id="events" className="py-16">
          <Events />
        </section>

        <section id="about" className="py-16">
          <About />
        </section>

        <section id="pricing" className="py-16">
          <Pricing />
        </section>
      </div>
    </>
  );
};

export default HomePage;
