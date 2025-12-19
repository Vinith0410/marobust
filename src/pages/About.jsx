import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';

const About = () => {

  const beliefs = [
    {
      title: "Design with Precision",
      subtitle: "Striking the Perfect Balance Between Beauty and Purpose.",
    },
    {
      title: "Performance-Focused Code",
      subtitle: "Optimized for Speed, Scalability, and Reliability.",
    },
    {
      title: "Your Success Is Our Priority",
      subtitle: "Client Obsession, Partner Mindset.",
    },
    {
      title: "Bold Thinking",
      subtitle: "Inspiring Ideas That Win Both Hearts and Markets.",
    },
  ];

  const stats = [
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={24}
          height={24}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-briefcase h-6 w-6"
        >
          <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
          <rect width="20" height="14" x="2" y="6" rx="2"></rect>
        </svg>
      ),
      value: "40+",
      label: "Scaling Brands",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={24}
          height={24}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-trending-up h-6 w-6"
        >
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
          <polyline points="16 7 22 7 22 13"></polyline>
        </svg>
      ),
      value: "2M+",
      label: "Building Lasting Impact",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={24}
          height={24}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-users h-6 w-6"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      ),
      value: "95%",
      label: "Relationship Excellence",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={24}
          height={24}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-clock h-6 w-6"
        >
          <circle cx="12" cy="12" r="10"></circle>
          <polyline points="12 6 12 12 16 14"></polyline>
        </svg>
      ),
      value: "0",
      label: "Delivered Promises",
    },
  ];

  return (
    <>
      <section className="pt-20 pb-20 bg-black bg-dot-pattern-teal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <ScrollReveal>
            <h1 className="text-5xl md:text-6xl lg:text-7xl header-text-font">
              Agencies talk — we deliver robust solutions that make a lasting impact.
            </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
            <p className="text-[#f1f1f1] mt-6">
              For brands seeking impact, inspiring audiences, and digital dominance — Marobust unites identity, design, automation, and growth with precision.
            </p>
            </ScrollReveal>
            <div className="mt-12">
              <ScrollReveal delay={0.4}>
              <Link to="/contact">
                <button className="justify-center gap-2 whitespace-nowrap rounded-none-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 bg-white text-black hover:bg-[#f1f1f1] flex items-center space-x-2">
                  <span>Let's Build Your Project</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-arrow-right"
                  >
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </button>
              </Link>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <ScrollReveal delay={0.2}>
            <h2 className="text-3xl md:text-4xl header-text-font text-black font-bold">
              Built Different
            </h2>
            </ScrollReveal>
            <div className="w-16 h-1 border-line-clr mt-4 mb-8"></div>
            <ScrollReveal delay={0.4}>
            <p className="text-xl text-black leading-relaxed mb-6">
              Proven results and tailored strategies — we’re the digital marketing agency that turns your vision into measurable success.
            </p>
            </ScrollReveal>
            <ScrollReveal delay={0.6}>
            <p className="text-xl text-black leading-relaxed">
              Our industry recognition, personalized strategies, and client-focused approach drive digital marketing solutions with measurable results across diverse markets.
            </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <ScrollReveal>
            <h2 className="text-3xl md:text-4xl header-text-font text-[#f1f1f1] font-bold">
              The Marobust Beliefs
            </h2>
             </ScrollReveal>
            <div className="w-16 h-1 border-line-clr mt-4 mx-auto"></div>
          </div>
          <ScrollReveal delay={0.2}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {beliefs.map((belief, idx) => (
              <div
                key={idx}
                className="border border-gray-800 p-10 hover:border-white transition-colors duration-300"
              >
                <h3 className="text-2xl header-text-font text-[#f1f1f1] font-bold mb-3">
                  {belief.title}
                </h3>
                <p className="text-[#f1f1f1]">{belief.subtitle}</p>
              </div>
            ))}
          </div>
          </ScrollReveal>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <ScrollReveal delay={0.2}>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {stats.map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="flex justify-center mb-4 text-lightgray">
                  {item.icon}
                </div>
                <div className="text-4xl font-display font-bold mb-2">{item.value}</div>
                <div className="text-lightgray">{item.label}</div>
              </div>
            ))}
          </div>
          </ScrollReveal>
          <div className="text-center">
            <ScrollReveal delay={0.4}>
            <p className="text-xl text-lightgray">
              We don't show off. We show results.
            </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <ScrollReveal delay={0.1}>
            <div className="text-3xl md:text-5xl header-text-font font-bold leading-tight">
              "You don’t need another agency. You need Marobust"
            </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
