import React from 'react';
import {
    SquareActivity,
    Smartphone,
    PanelsTopLeft,
    Check,
    Framer,
    ArrowDown
} from "lucide-react";

import { Link } from 'react-router-dom';
import ScrollReveal from '../../components/ScrollReveal';
import ui_ux_design from "../../assets/images/ui_design_img.jpg";
import saas from "../../assets/images/saas_img.jpg";
import portfolio from "../../assets/images/portfolio_img.jpg";
import ecommerce from "../../assets/images/ecommerce_img.jpg";
import landing from "../../assets/images/landing_img.jpg";
import app_inter from "../../assets/images/app_inter_img.jpg";
import marketing_material from "../../assets/images/marketing_material_img.jpg";

import app_inst_up from "../../assets/images/app_inst_up.jpg";
import up_bar_chart from "../../assets/images/up_bar_chart.jpg";
import down_bar_chart from "../../assets/images/down_bar_chart.jpg";

import adobexd from "../../assets/tools/adobexd.png";
import figma from "../../assets/tools/figma.png";
import framer from "../../assets/tools/framer.png";
import miro from "../../assets/tools/miro.webp";
import uxpin from "../../assets/tools/uxpin.png";
import whimsical from "../../assets/tools/whimsical.png";

const UiUxDesign = () => {

    const features = [
        {
            icon: <SquareActivity className="w-6 h-6" />,
            title: "Research-Backed. User-Focused",
            description: "Every design choice is driven by research, user behavior, and data-backed insights.",
        },
        {
            icon: <Smartphone className="w-6 h-6" />,
            title: "Mobile-Ready. Web-Perfect",
            description: "Flawless, conversion-ready designs built to adapt to any device or screen size.",
        },
        {
            icon: <PanelsTopLeft className="w-6 h-6" />,
            title: "Built to Drive Results",
            description: "UX patterns designed to turn user actions into business wins.",
        },
        {
            icon: <Check className="w-6 h-6" />,
            title: "Accessibility Built-In",
            description: "Fully WCAG-compliant interfaces built to work for all users, in every context.",
        },
        {
            icon: <Framer className="w-6 h-6" />,
            title: "Delight in Every Interaction",
            description: "Lightweight animations that enhance engagement and user delight without slowing performance.",
        },
    ];

    const stepsTop = [
        "Discovery Workshop",
        "User Personas & Journey Mapping",
        "Wireframes & Interaction Plans",
    ];

    const stepsBottom = [
        "Hi-Fi UI Design (Web & Mobile)",
        "Clickable Prototypes",
        "Dev Handoff & QA",
    ];

    const tools = [
        { name: "Figma", src: figma },
        { name: "Adobe XD", src: adobexd },
        { name: "Framer", src: framer },
        { name: "Miro", src: miro },
        { name: "UXPin", src: uxpin },
        { name: "Whimsical", src: whimsical },
    ];

    const specialties = [
        { title: "SaaS Dashboards", src: saas },
        { title: "Portfolio Sites", src: portfolio },
        { title: "E-commerce UX", src: ecommerce },
        { title: "Product Landing Pages", src: landing },
        { title: "App Interfaces", src: app_inter },
        { title: "Marketing Materials", src: marketing_material },
    ];

    const proofs = [
        {
            percentage: "50%",
            description: "bounce rate drop after UI redesign",
            imgSrc: down_bar_chart,
            alt: "Impact proof 1",
        },
        {
            percentage: "40%",
            description: "user retention rate increase",
            imgSrc: up_bar_chart,
            alt: "Impact proof 2",
        },
        {
            percentage: "3X",
            description: "app downloads grew in 2 months post-redesign",
            imgSrc: app_inst_up,
            alt: "Impact proof 3",
        },
    ];

    return (
        <>
            <section className="pt-20 pb-20 bg-black bg-dot-pattern-rose text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl">
                        <ScrollReveal>
                            <h1 className="text-5xl md:text-6xl lg:text-7xl header-text-font">
                                Beautiful Designs, Built to Perform.
                            </h1>
                        </ScrollReveal>
                        <ScrollReveal delay={0.2}>
                            <p className="text-[#f1f1f1] mt-6">
                                We build human-first digital interfaces that combine aesthetics, usability, and impact.
                            </p>
                        </ScrollReveal>
                        <div className="mt-12">
                            <ScrollReveal delay={0.4}>
                                <Link to="/contact">
                                    <button className="justify-center gap-2 whitespace-nowrap rounded-none-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 bg-white text-black hover:bg-[#f1f1f1] flex items-center space-x-2">
                                        <span>Let's Design Together</span>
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

            <section className="py-16 md:py-24 bg-[#f1f1f1]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <ScrollReveal>
                        <h2 className="text-3xl md:text-4xl header-text-font text-black font-bold mb-12 text-center">
                            Why Marobust for UI/UX?
                        </h2>
                    </ScrollReveal>
                    <ScrollReveal delay={0.2}>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {features.map((feature, idx) => (
                                <div
                                    key={idx}
                                    className="bg-white p-8 border border-black flex flex-col"
                                >
                                    <div className="mb-4 text-black">{feature.icon}</div>
                                    <h3 className="text-xl text-[#222] font-bold mb-3">{feature.title}</h3>
                                    <p className="text-[#222]">{feature.description}</p>
                                </div>
                            ))}
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            <section className="py-16 md:py-24 bg-white text-black">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <ScrollReveal delay={0.2}>
                        <h2 className="text-3xl md:text-4xl header-text-font font-bold mb-6 text-center">
                            Design & Build
                        </h2>
                        <p className="text-center text-[#222] mb-16 max-w-2xl mx-auto">
                            Our process turns research and strategy into interfaces your users love — and your business grows from.
                        </p>
                    </ScrollReveal>

                    <div className="max-w-5xl mx-auto">
                        <ScrollReveal delay={0.2}>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                                {stepsTop.map((step, idx) => (
                                    <div
                                        key={idx}
                                        className="border border-black p-6 text-center flex flex-col items-center"
                                    >
                                        <div className="w-12 h-12 flex items-center justify-center border border-black rounded-full mb-4">
                                            {idx + 1}
                                        </div>
                                        <h3 className="font-bold">{step}</h3>
                                    </div>
                                ))}
                            </div>
                        </ScrollReveal>
                        <ScrollReveal delay={0.2}>
                            <div className="flex justify-center my-4">
                                <ArrowDown className="w-6 h-6" />
                            </div>
                        </ScrollReveal>
                        <ScrollReveal delay={0.2}>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {stepsBottom.map((step, idx) => (
                                    <div
                                        key={idx + 3}
                                        className="border border-black p-6 text-center flex flex-col items-center"
                                    >
                                        <div className="w-12 h-12 flex items-center justify-center border border-black rounded-full mb-4">
                                            {idx + 4}
                                        </div>
                                        <h3 className="font-bold">{step}</h3>
                                    </div>
                                ))}
                            </div>
                        </ScrollReveal>
                        <ScrollReveal delay={0.2}>
                            <div className="mt-12 flex justify-center">
                                <img
                                    src={ui_ux_design}
                                    alt="UI/UX Design Process"
                                    className="max-w-xl w-full"
                                    loading="lazy"
                                />
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            <section className="py-16 md:py-24 bg-black text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <ScrollReveal>
                        <h2 className="text-3xl md:text-4xl font-display font-bold mb-12 text-center">
                            Tools We Use
                        </h2>
                    </ScrollReveal>
                    <ScrollReveal delay={0.2}>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                            {tools.map((tool, idx) => (
                                <div
                                    key={idx}
                                    className="border border-white p-8 flex flex-col items-center"
                                >
                                    <div className="mb-4 flex items-center justify-center w-16 h-16 rounded-full bg-white">
                                        <img
                                            src={tool.src}
                                            alt={`${tool.name} logo`}
                                            className="w-10 h-10 object-contain"
                                            loading='lazy'
                                        />
                                    </div>
                                    <h3 className="text-center">{tool.name}</h3>
                                </div>
                            ))}
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            <section className="py-16 bg-white text-black md:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <ScrollReveal>
                        <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-center">
                            Expertise That Shows
                        </h2>
                        <p className="text-center mb-16 max-w-2xl mx-auto">
                            We design with precision, expertise, and impact—specializing in these core areas.
                        </p>
                    </ScrollReveal>
                    <ScrollReveal delay={0.2}>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {specialties.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="border border-[#222] hover:border-black transition-all duration-300"
                                >
                                    <div className="aspect-video overflow-hidden">
                                        <img
                                            src={item.src}
                                            alt={item.title}
                                            className="hover:scale-105 transition-transform duration-500 w-full h-full object-cover"
                                            loading='lazy'
                                        />
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold">{item.title}</h3>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            <section className="py-10 md:py-24 bg-[#f1f1f1] text-[#222]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <ScrollReveal delay={0.1}>
                        <h2 className="text-3xl md:text-4xl header-text-font font-bold mb-6 text-center">
                            Proven Impact
                        </h2>
                        <p className="text-center mb-16 max-w-2xl mx-auto">
                            Real Clients. Real Results. Backed by Impact Studies.
                        </p>
                    </ScrollReveal>
                    <ScrollReveal delay={0.2}>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {proofs.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="bg-white border border-black p-8 flex flex-col"
                                >
                                    <div className="aspect-video overflow-hidden mb-6 w-full">
                                        <img
                                            src={item.imgSrc}
                                            alt={item.alt}
                                            className="w-full h-full object-cover"
                                            loading='lazy'
                                        />
                                    </div>
                                    <div className="text-3xl font-bold mb-2">{item.percentage}</div>
                                    <p className=''>{item.description}</p>
                                </div>
                            ))}
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            <section className="py-10 bg-[#f1f1f1] text-[#222]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto text-center">
                        <ScrollReveal delay={0.1}>
                            <div className="text-3xl md:text-5xl header-text-font font-bold leading-tight">
                                "Your Idea Deserves a Beautiful, Functional Experience."
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>
        </>

    );
};

export default UiUxDesign;
