import React from 'react';
import {
    Check,
    Monitor,
    Code,
    Database,
    PanelsTopLeft,
    Smartphone,
    Zap,
} from "lucide-react";

import { Link } from 'react-router-dom';
import ScrollReveal from '../../components/ScrollReveal';

const WebAppDevelop = () => {

    const features = [
        {
            title: "90+ Lighthouse Performance",
            description: "Blazing fast applications built with performance as a priority.",
        },
        {
            title: "Custom Scalable Architecture",
            description: "Built for growth from day one with best-in-class architecture.",
        },
        {
            title: "AI-Enabled Experiences",
            description: "Intelligent interfaces that adapt and learn with your users.",
        },
        {
            title: "10x Faster with RAD",
            description: "Rapid Application Development methodology for quick deployment.",
        },
        {
            title: "Web, App, and Dashboard ready",
            description: "Complete ecosystem of digital touchpoints from Day One.",
        },
    ];

    const services = [
        {
            icon: Monitor,
            title: "Business & Personal Websites",
            description: "Fast, responsive, and conversion-focused sites that represent your brand perfectly.",
        },
        {
            icon: Code,
            title: "Custom Web Apps",
            description: "Tailored applications built with modern frameworks for optimal performance.",
        },
        {
            icon: Database,
            title: "E-commerce Portals",
            description: "Seamless shopping experiences designed to convert and scale with your business.",
        },
        {
            icon: PanelsTopLeft,
            title: "Admin Dashboards & CRMs",
            description: "Powerful tools to manage your business with clarity and efficiency.",
        },
        {
            icon: Smartphone,
            title: "Native & Hybrid Mobile Apps",
            description: "Cross-platform applications that feel native and perform beautifully.",
        },
        {
            icon: Zap,
            title: "AI Tools & GPT Interfaces",
            description: "Next-gen intelligent applications leveraging the latest in AI technology.",
        },
        {
            icon: Database,
            title: "Booking & Marketplace Platforms",
            description: "Robust platforms connecting providers and customers with ease.",
        },
        {
            icon: Monitor,
            title: "Portfolio / Founder Sites",
            description: "Compelling personal brand platforms built to impress and convert.",
        },
    ];


    const techArsenal = [
        {
            category: "Frontend",
            techs: ["React", "Next.js", "Vue", "Tailwind", "Bootstrap", "HTML5", "TypeScript"],
        },
        {
            category: "Backend",
            techs: ["Node.js", "Django", "Flask", "Laravel", "FastAPI", "MySQL", "MongoDB", "PostgreSQL", "Firebase"],
        },
        {
            category: "DevOps",
            techs: ["Docker", "GitHub", "Vercel", "AWS", "Netlify"],
        },
        {
            category: "Mobile",
            techs: ["React Native", "Flutter", "PWA"],
        },
        {
            category: "CMS",
            techs: ["Webflow", "Shopify", "WordPress"],
        },
    ];

    const steps = [
        {
            step: "01",
            title: "Free Discovery Call",
            description: "We listen to your vision and needs.",
        },
        {
            step: "02",
            title: "Project Planning + Sprint Setup",
            description: "Clear roadmap with milestones.",
        },
        {
            step: "03",
            title: "UI/UX + Dev in Parallel",
            description: "Efficient progress on all fronts.",
        },
        {
            step: "04",
            title: "Review Cycles",
            description: "Real demos, not just mockups.",
        },
        {
            step: "05",
            title: "Launch + Iteration",
            description: "Going live with confidence.",
        },
    ];

    return (
        <>
            <section className="pt-20 pb-20 bg-black bg-dot-pattern-green text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl">
                        <ScrollReveal>
                            <h1 className="text-5xl md:text-6xl lg:text-7xl header-text-font">
                                Websites That Grow With You. Apps That Drive Results
                            </h1>
                            <p className="text-[#f1f1f1] mt-6">
                                We design and develop experiences engineered for speed, scale, and growth.
                            </p>
                        </ScrollReveal>
                        <div className="mt-12">
                            <ScrollReveal delay={0.2}>
                                <Link to="/contact">
                                    <button className="justify-center gap-2 whitespace-nowrap rounded-none-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 bg-white text-black hover:bg-[#f1f1f1] flex items-center space-x-2">
                                        <span>Build With Marobust</span>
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

            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto text-center mb-12">
                        <ScrollReveal>
                            <h2 className="text-3xl md:text-4xl header-text-font text-black font-bold mb-6">
                                Why Marobust for Development?
                            </h2>
                        </ScrollReveal>
                        <ScrollReveal delay={0.1}>
                            <p className="text-lg text-black">
                                We combine design thinking, powerful development, and AI intelligence — faster than most teams can finish their briefs.
                            </p>
                        </ScrollReveal>
                    </div>
                    <ScrollReveal delay={0.2}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                            {features.map((feature, index) => (
                                <div key={index} className="flex items-start gap-4">
                                    <Check className="text-black min-w-6" />
                                    <div>
                                        <h3 className="font-medium text-black text-lg mb-1">{feature.title}</h3>
                                        <p className="text-black">{feature.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <ScrollReveal delay={0.1}>
                        <h2 className="text-3xl md:text-4xl header-text-font text-black font-bold text-center mb-12">
                            What We Build
                        </h2>
                    </ScrollReveal>
                    <ScrollReveal delay={0.2}>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {services.map((service, index) => (
                                <div
                                    key={index}
                                    className="border border-lightgray p-6 hover:border-black transition-all duration-300 h-full"
                                >
                                    <div className="mb-4 text-black">
                                        <service.icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="font-medium text-black text-lg mb-2">{service.title}</h3>
                                    <p className="text-black">{service.description}</p>
                                </div>
                            ))}
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            <section className="py-16 bg-[#f1f1f1]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto text-center mb-12">
                        <ScrollReveal delay={0.1}>
                            <h2 className="text-3xl md:text-4xl text-black header-text-font font-bold mb-4">
                                Our Tech Arsenal
                            </h2>
                            <p className="text-lg text-[#222]">
                                From frontend finesse to backend power.
                            </p>
                        </ScrollReveal>
                    </div>
                    <ScrollReveal delay={0.2}>
                        <div className="space-y-12 max-w-4xl mx-auto">
                            {techArsenal.map((category, index) => (
                                <div key={index}>
                                    <h3 className="font-bold text-black text-xl mb-4">{category.category}</h3>
                                    <div className="flex flex-wrap gap-3">
                                        {category.techs.map((tech, idx) => (
                                            <span
                                                key={idx}
                                                className="text-[#222] border border-black px-4 py-2 hover:bg-black hover:text-white transition-colors cursor-default"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            <section className="py-16 bg-[#f1f1f1]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto text-center mb-12">
                        <ScrollReveal delay={0.1}>
                            <h2 className="text-3xl md:text-4xl header-text-font text-black font-bold mb-4">
                                How We Work With You
                            </h2>
                        </ScrollReveal>
                    </div>
                    <ScrollReveal delay={0.2}>
                        <div className="flex flex-col md:flex-row justify-between items-center md:items-start flex-wrap gap-8 md:gap-0 max-w-5xl mx-auto text-[#222]">
                            {steps.map(({ step, title, description }) => (
                                <div
                                    key={step}
                                    className="text-center md:max-w-[18%] flex-1 flex flex-col items-center"
                                >
                                    <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center mb-4">
                                        {step}
                                    </div>
                                    <h3 className="font-medium text-lg mb-2">{title}</h3>
                                    <p className="text-[#222]">{description}</p>
                                </div>
                            ))}
                        </div>

                    </ScrollReveal>
                    <div className="text-center mt-12">
                        <ScrollReveal delay={0.2}>
                            <p className="text-lg text-black font-medium">
                                Always collaborative. Always accountable.
                            </p>
                        </ScrollReveal>
                    </div>
                </div>
            </section>
        </>
    );
};

export default WebAppDevelop;