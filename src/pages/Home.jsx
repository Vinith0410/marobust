// Fully responsive ReactJS + Tailwind CSS 'Home' page
// Clean, scalable, and launch-ready structure for your practice
import ServicesSection from './ServicesSection';
import ScrollReveal from '../components/ScrollReveal';
import Marquee from "react-fast-marquee";
import { Link } from 'react-router-dom';

import arox from "../assets/partners/arox.png";
import connect from "../assets/partners/connect.png";
import fure from "../assets/partners/fure.png";
import groove from "../assets/partners/groove.png";
import movers from "../assets/partners/movers.png";
import nero from "../assets/partners/nero.png";
import origin from "../assets/partners/origin.png";
import pickup from "../assets/partners/pickup.png";
import reyolt from "../assets/partners/reyolt.png";
import shadow_studio from "../assets/partners/shadow_studio.png";
import uplift from "../assets/partners/uplift.png";
import wavs from "../assets/partners/wavs.png";

/**
 * arox
connect
fure
groove
movers
nero
origin
pickup
reyolt
shadow_studio
uplift
wavs
 * 
 * 
 * 
 * 
 * 
 * 
 * */
const Home = () => {

  const partners_marone = [
    { ptn_img: arox, alt: "arox" },
    { ptn_img: connect, alt: "connect" },
    { ptn_img: fure, alt: "fure" },
    { ptn_img: groove, alt: "groove" },
    { ptn_img: movers, alt: "movers" },
    { ptn_img: nero, alt: "nero" },
  ]

  const partners_martwo = [
    { ptn_img: origin, alt: "origin" },
    { ptn_img: pickup, alt: "pickup" },
    { ptn_img: reyolt, alt: "reyolt" },
    { ptn_img: shadow_studio, alt: "shadow_studio" },
    { ptn_img: uplift, alt: "uplift" },
    { ptn_img: wavs, alt: "wavs" },
  ]

  const steps = [
    {
      id: "01",
      title: "Discovery Call",
      description: "Quick exploration of your needs, goals, and vision.",
      duration: "1–2 Days",
    },
    {
      id: "02",
      title: "UI/UX in Parallel",
      description: "Design interfaces while planning architecture for maximum efficiency.",
      duration: "2–4 Days",
    },
    {
      id: "03",
      title: "Reusable Tech Blocks",
      description: "Assemble proven code modules tailored to your specific needs.",
      duration: "3–5 Days",
    },
    {
      id: "04",
      title: "AI-Powered Dev",
      description: "Accelerate development with our AI toolchain and automation.",
      duration: "4–7 Days",
    },
    {
      id: "05",
      title: "Launch + Support",
      description: "Deploy with confidence and continuous improvement.",
      duration: "Ongoing",
    },
  ];

  const features = [
    {
      title: "Scaffold interfaces instantly",
      description: "Generate UI components and layouts in minutes instead of hours.",
    },
    {
      title: "Create smart content modules",
      description: "Intelligent content blocks that adapt to user behavior and preferences.",
    },
    {
      title: "Automate data validation",
      description: "AI-powered data processing that ensures accuracy and consistency.",
    },
    {
      title: "Build GPT-driven dashboards",
      description: "Interactive insights powered by the latest language models.",
    },
  ];

  const testimonials = [
    {
      quote:
        "Working with this team was a seamless experience. They understood our vision and delivered a sleek, high-converting landing page that perfectly represents our brand. The custom SaaS tool they built has significantly improved our internal processes and made student onboarding much easier. Highly professional, responsive, and results-driven!",
      name: "Ashwin",
      role: "Founder, ICM",
    },
    {
      quote:
        "We wanted a clean, modern Shopify store to showcase our products, and they delivered exactly what we needed. The website is fast, visually appealing, and user-friendly. Their team was supportive throughout the project and quick to address our feedback. Thanks for making our online store a success!",
      name: "Gowri Shankar",
      role: "CEO, ZGuard",
    },
    {
      quote:
        "The social media strategy they implemented for us has truly elevated our online presence. We've seen a noticeable increase in engagement and patient inquiries. Their creative, consistent content and attention to detail have made a real difference for our clinic. We’re very happy with the partnership!",
      name: "Vik",
      role: "Team, Coventry Road Dental Care",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="max-w-4xl text-left px-4 sm:px-6 lg:px-8 pt-10 lg:pt-16 pb-10 lg:pb-20">
        <ScrollReveal>
          <h1 className="text-5xl md:text-6xl lg:text-7xl header-text-font font-bold leading-tight mb-8">
            We Don’t Just Design<br /> We Build with Powerful Automation.
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p className="text-xl md:text-2xl font-normal text-lightgray mb-12">
            At Marobust, we blend creative design, smart automation, and modern technology to experiences that inspire action.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.4}>
          <div className="flex flex-col md:flex-row justify-start items-start gap-4">
            <Link to="/contact" className="border border-white px-6 py-2 rounded-none hover:bg-white hover:text-black transition">Let's Connect Now →</Link>
            <Link to="/ui-ux-design" className="text-white bg-[#6223cc] px-6 py-2 rounded-none hover:bg-black-200 border border-transparent hover:border-slate-400">See Our Work</Link>
          </div>
        </ScrollReveal>
      </section>

      <section className="overflow-x-hidden bg-black">
        {/* First Marquee */}
        <div className="relative my-2">
          <div className="w-screen">
            <Marquee
              gradient={false}
              speed={30}
              className="flex items-center"
            >
              {partners_marone.map((pm_one, idx) => (
                <div key={idx} className="px-2 py-2 md:px-12 xl:px-8 flex items-center justify-center">
                  <img
                    src={pm_one.ptn_img}
                    alt={pm_one.alt}
                    className="
                      h-24 w-auto
                      object-contain
                      transition
                      duration-300
                      [filter:brightness(0)_invert(1)] dark:[filter:none]"
                      loading="lazy"
                  />
                </div>
              ))}
              <p className="label-md flex w-fit items-center px-16 text-gray-400 md:px-24 xl:px-32">
                Trusted by leaders and innovators
              </p>
            </Marquee>
          </div>
        </div>

        {/* Second (Reverse) Marquee */}
        <div className="relative my-2">
          <div className="w-screen">
            <Marquee
              gradient={false}
              speed={30}
              direction="right"
              className="flex items-center"
            >
              {partners_martwo.map((pmt, idx) => (
                <div key={idx} className="px-2 py-2 md:px-12 xl:px-8 flex items-center justify-center">
                  <img
                    src={pmt.ptn_img}
                    alt={pmt.alt}
                    className="
                      h-24 w-auto
                      object-contain
                      transition
                      duration-300
                      [filter:brightness(0)_invert(1)] dark:[filter:none]"
                    loading='lazy'
                  />
                </div>
              ))}
              <p className="label-md flex w-fit items-center px-16 text-gray-400 md:px-24 xl:px-32">
                How they succeeded with Marobust →
              </p>
            </Marquee>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section id="impact-metrics" class="py-16 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ScrollReveal delay={0.2}>
              <div class="p-8 bg-[#f00] border border-[#f00] hover:border-black transition-all duration-300 text-center">
                <div class="flex justify-center mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-black" fill="none" viewBox="0 0 24 24" stroke="#fff" stroke-width="2">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                </div>
                <div class="text-3xl md:text-4xl text-white header-text-font font-bold mb-2">30+</div>
                <div class="text-lg text-white">High-Impact Clients</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.4}>
              <div class="p-8 bg-[#089949] border border-[#089949] hover:border-black transition-all duration-300 text-center">
                <div class="flex justify-center mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-black" fill="none" viewBox="0 0 24 24" stroke="#fff" stroke-width="2">
                    <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path>
                  </svg>
                </div>
                <div class="text-3xl md:text-4xl text-white header-text-font font-bold mb-2">10X</div>
                <div class="text-lg text-white">Faster Delivery Process</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.6}>
              <div class="p-8 bg-[#039] border border-[#039] hover:border-black transition-all duration-300 text-center">
                <div class="flex justify-center mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-black" fill="none" viewBox="0 0 24 24" stroke="#fff" stroke-width="2">
                    <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                    <path d="m9 11 3 3L22 4"></path>
                  </svg>
                </div>
                <div class="text-3xl md:text-4xl text-white header-text-font font-bold mb-2">100%</div>
                <div class="text-lg text-white">Brand Clarity</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.8}>
              <div class="p-8 bg-[#F9B21D] border border-[#F9B21D] hover:border-black transition-all duration-300 text-center">
                <div class="flex justify-center mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-black" fill="none" viewBox="0 0 24 24" stroke="#fff" stroke-width="2">
                    <path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4Z"></path>
                  </svg>
                </div>
                <div class="text-3xl md:text-4xl text-white header-text-font font-bold mb-2">∞</div>
                <div class="text-lg text-white">Creative Possibilities</div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <ServicesSection />

      {/* Process We Follow */}
      <section className="bg-white py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal delay={0.2}>
            <h2 className="text-3xl font-bold text-black text-center mb-8">
              Why Wait Months? Build in Days.
            </h2>
            <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto mb-16">
              Marobust follows the RAD (Rapid Application Development) process — combining proven components, lean sprints, and AI-accelerated scaffolding. You get to market 90% faster.
            </p>
          </ScrollReveal>
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 w-px h-full bg-gray-200 transform -translate-x-1/2" />
            <ScrollReveal delay={0.4}>
              <div className="space-y-12">
                {steps.map((step, index) => (
                  <div key={step.id} className="flex flex-col md:flex-row items-center">
                    {index % 2 !== 0 && (
                      <div className="hidden md:block md:w-1/2 order-1 relative">
                        <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-black border-2 border-white" />
                      </div>
                    )}
                    <div className={`md:w-1/2 ${index % 2 === 0 ? "md:pr-12 order-1" : "md:pl-12 order-2"}`}>
                      <div className="bg-white p-6 rounded-none-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                        <span className="text-sm font-medium text-gray-400">{step.id}</span>
                        <h3 className="text-xl font-semibold text-black mt-2 mb-3">{step.title}</h3>
                        <p className="text-gray-600 mb-3">{step.description}</p>
                        <div className="text-sm font-medium text-gray-400">{step.duration}</div>
                      </div>
                    </div>
                    {index % 2 === 0 && (
                      <div className="hidden md:block md:w-1/2 order-2 relative">
                        <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-black border-2 border-white" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
          <div className="mt-16 text-center">
            <ScrollReveal delay={0.4}>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
                You save time, budget, and mindspace — and start scaling weeks ahead of your competitors.
              </p>
              <p className="text-xl font-semibold text-black">
                Custom doesn't have to be slow.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Animation Spin */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Text Column */}
              <div>
                <ScrollReveal delay={0.2}>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    We Don't Just Automate. We Architect.
                  </h2>
                  <p className="text-xl text-white/90 mb-8 leading-relaxed">
                    Other firms plug in tools. We build adaptive ecosystems. <br />
                    Custom-coded logic, real-time learning loops, and human-level AI tone.
                  </p>
                </ScrollReveal>
              </div>

              {/* Visual Flywheel */}
              <div className="flex justify-center">
                <div className="relative">
                  {/* Inner Circle */}
                  <div className="w-64 h-64 border-2 border-white/20 rounded-full flex items-center justify-center">
                    <div className="text-center">
                      <ScrollReveal delay={0.2}>
                        <div className="text-sm mb-2 opacity-75">Automated Flywheel</div>
                        <div className="text-xs opacity-60">
                          Inputs → AI Processing → Output → Learn → Optimize
                        </div>
                      </ScrollReveal>
                    </div>
                  </div>

                  {/* Rotating Outer Circle */}
                  <div
                    className="absolute inset-0 w-64 h-64 border-2 border-white/30 rounded-full animate-spin-slow"
                  >
                    <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 bg-white w-2 h-2 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Result We Process */}
      <section className="py-16 bg-[#f1f1f1]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <ScrollReveal delay={0.2}>
              <h2 className="text-3xl md:text-4xl header-text-font text-black font-bold mb-4">
                Smarter. Faster. AI-Native.
              </h2>
              <p className="text-lg header-text-font text-black">
                We leverage artificial intelligence throughout our development process.
              </p>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.4}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {features.map((feature, idx) => (
                <div
                  key={idx}
                  className="border border-gray-200 p-8 hover:border-black transition-all duration-300 text-black rounded-none-lg bg-white"
                >
                  <h3 className="font-medium text-lg mb-4">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
          <div className="text-center mt-8">
            <ScrollReveal delay={0.4}>
              <p className="text-lg font-medium text-black">
                Your platform isn't just modern. It's intelligent.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="pt-20 pb-10 bg-white">
        <div className="max-w-full px-4 sm:px-6 lg:px-8">
          <div className="px-4 sm:px-6 lg:px-8">
            <ScrollReveal delay={0.2}>
              <h2 className="text-3xl md:text-4xl header-text-font text-black font-bold">
                We Built Different
              </h2>
            </ScrollReveal>
            <div className="w-16 h-1 border-line-clr mt-4 mb-8"></div>
            <ScrollReveal delay={0.4}>
              <p className="text-xl leading-relaxed text-black mb-6">
                Proven results, personalized strategies, we're the digital marketing agency that delivers excellence and Experience unparalleled success with our customized strategies, and dedicated team of digital marketing experts.
              </p>
              <p className="text-xl leading-relaxed text-black">
                We combine industry recognition with customized strategies and a client-centric approach to deliver impactful digital marketing solutions, supported by proven case studies across diverse sectors.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Client Voice */}
      <section className="py-16 bg-black text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <ScrollReveal delay={0.2}>
              <h2 className="text-3xl md:text-4xl header-text-font text-white font-bold mb-4">
                Client Voices
              </h2>
              <div className="w-16 h-1 border-line-clr mx-auto" />
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.4}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {testimonials.map((testimonial, idx) => (
                <div
                  key={idx}
                  className="p-8 border border-white/30 flex flex-col h-full rounded-none-lg transition-transform hover:scale-[1.02]"
                >
                  <blockquote className="text-lg header-text-font text-white mb-6 flex-grow">
                    “{testimonial.quote}”
                  </blockquote>
                  <div>
                    <p className="font-bold">{testimonial.name}</p>
                    <p className="text-sm text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
};

export default Home;
