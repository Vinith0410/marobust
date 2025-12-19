import React from "react";
import { Link } from 'react-router-dom';
import { ArrowRight } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";
import ai_agent from "../assets/images/ai_agent_img.jpg";
import branding from "../assets/images/branding_img.jpg";
import seo from "../assets/images/seo_img.jpg";
import social_media from "../assets/images/social_media_img.jpg";
import ui_ux from "../assets/images/ui_ux_img.jpg";
import web_develope from "../assets/images/web_develope_img.jpg";

const services = [
  {
    title: "AI Agents Automation",
    description: "Intelligent AI agents that automate workflows and scale your business.",
    imgSrc: ai_agent,
    link: "/ai-agent-automation",
    color: "rgb(153, 10, 0)",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="rgb(153, 10, 0)" strokeWidth="2">
        <path d="M12 8V4H8"></path>
        <rect width="16" height="12" x="4" y="8" rx="2"></rect>
        <path d="M2 14h2"></path>
        <path d="M20 14h2"></path>
        <path d="M15 13v2"></path>
        <path d="M9 13v2"></path>
      </svg>
    ),
  },
  {
    title: "Web & App Development",
    description: "Fast, responsive platforms built for speed and conversion.",
    imgSrc: web_develope,
    link: "/web-app-development",
    color: "rgb(0, 153, 38)",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="rgb(0, 153, 38)" strokeWidth="2">
        <polyline points="16 18 22 12 16 6"></polyline>
        <polyline points="8 6 2 12 8 18"></polyline>
      </svg>
    ),
  },
  {
    title: "Social Media Marketing",
    description: "Strategic storytelling that multiplies your brand's impact.",
    imgSrc: social_media,
    link: "/social-media-marketing",
    color: "rgb(211, 137, 0)",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="rgb(211, 137, 0)" strokeWidth="2">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
      </svg>
    ),
  },
  {
    title: "Branding",
    description: "Identity systems that captivate and resonate with your ideal audience.",
    imgSrc: branding,
    link: "/contact",
    color: "#039",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="#039" strokeWidth="2">
        <circle cx="13.5" cy="6.5" r=".5" fill="#039"></circle>
        <circle cx="17.5" cy="10.5" r=".5" fill="#039"></circle>
        <circle cx="8.5" cy="7.5" r=".5" fill="#039"></circle>
        <circle cx="6.5" cy="12.5" r=".5" fill="#039"></circle>
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path>
      </svg>
    ),
  },
  {
    title: "UI/UX Design",
    description: "Intuitive interfaces that convert visitors into customers.",
    imgSrc: ui_ux,
    link: "/ui-ux-design",
    color:"rgb(148, 3, 205)",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="rgb(148, 3, 205)" strokeWidth="2">
        <rect width="7" height="9" x="3" y="3" rx="1"></rect>
        <rect width="7" height="5" x="14" y="3" rx="1"></rect>
        <rect width="7" height="9" x="14" y="12" rx="1"></rect>
        <rect width="7" height="5" x="3" y="16" rx="1"></rect>
      </svg>
    ),
  },
  {
    title: "SEO",
    description: "Data-driven strategies that boost visibility and drive traffic.",
    imgSrc: seo,
    link: "/seo",
    color: "rgb(205, 180, 3)",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="rgb(205, 180, 3)" strokeWidth="2">
        <circle cx="11" cy="11" r="8"></circle>
        <path d="m21 21-4.3-4.3"></path>
      </svg>
    ),
  },
];

export default function ServicesSection() {
  return (
    <section id="services-section" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl header-text-font text-black font-bold mb-4">What We Do?</h2>
            <div className="w-16 h-1 border-line-clr"></div>
          </ScrollReveal>
        </div>
        <ScrollReveal delay={0.2}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.title} className="p-8 group overflow-hidden border border-lightgray hover:border-black transition-all duration-300">
                <div className="aspect-video mb-6 overflow-hidden">
                  <img
                    src={service.imgSrc}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="h-12 w-12 mb-6 flex items-center justify-center border transition-all duration-300 group-hover:text-white" style={{borderColor: service.color, color: service.color}}>
                  {service.icon}
                </div>
                <h3 className="text-xl header-text-font text-black font-medium mb-4">{service.title}</h3>
                <p className="text-black text-darkgray mb-6">{service.description}</p>
                <Link
                  to={service.link}
                  className="inline-flex items-center space-x-2 font-medium transition-colors text-black"
                >
                  <span>Learn more</span>
                  <ArrowRight className={`w-4 h-4 ml-2 transition-transform group-hover:translate-x-1`} style={{color: service.color}} />
                </Link>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
