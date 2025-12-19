import React from 'react';
import ScrollReveal from '../../components/ScrollReveal';

import semrush from "../../assets/tools/semrush.png";
import aher from "../../assets/tools/aher.png";
import gsearch from "../../assets/tools/gsearch.webp";
import surfer from "../../assets/tools/surfer.png";
import screaming from "../../assets/tools/screaming.jpeg";
import chatgpt from "../../assets/tools/chatgpt.png";
import datastudio from "../../assets/tools/datastudio.png";

import { Link } from 'react-router-dom';

const Seo = () => {

    const seoPoints = [
        {
            title: "From keyword research to competitive analysis",
            description: "We pinpoint the search terms that connect you with your customers",
        },
        {
            title: "On-Page SEO, Powered by Data",
            description: "Every on-page element, fine-tuned for maximum search impact",
        },
        {
            title: "Technical SEO & Site Health",
            description: "Repairing the backend issues that block your growth.",
        },
        {
            title: "High-Authority Link Building",
            description: "Securing quality backlinks with smart outreach and valuable content.",
        },
        {
            title: "SEO Content that Converts",
            description: "Producing valuable content designed to win rankings and conversions.",
        },
        {
            title: "Growth Analytics + Reporting",
            description: "Real-time visibility into all key performance indicators.",
        },
    ];

    const processSteps = [
        {
            step: "1",
            title: "Site Audit",
            description: "A detailed SEO audit identifying strengths, weaknesses, and opportunities.",
        },
        {
            step: "2",
            title: "Performance Blueprint",
            description: "Personalized roadmap aligned with your goals and market realities.",
        },
        {
            step: "3",
            title: "Content Roadmap",
            description: "Strategic content calendar optimized for keywords and search intent.",
        },
        {
            step: "4",
            title: "SEO Page Tune-Up",
            description: "Technical and content SEO optimizations, expertly executed.",
        },
        {
            step: "5",
            title: "Authority-Building Strategy",
            description: "Establishing authority through targeted, high-value link acquisition.",
        },
        {
            step: "6",
            title: "Metrics & Insights",
            description: "Consistent evaluation and refinement for long-term success.",
        },
    ];

    const tools = [
        { name: "SEMrush", img: semrush},
        { name: "Ahrefs", img: aher},
        { name: "Google Search Console", img: gsearch},
        { name: "Surfer SEO", img: surfer},
        { name: "Screaming Frog", img: screaming},
        { name: "ChatGPT for SEO Content", img: chatgpt},
        { name: "Google Data Studio", img: datastudio},
    ];

    return (
        <>
            <section className="pt-20 pb-20 bg-black bg-dot-pattern-yellow text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl">
                        <ScrollReveal>
                        <h1 className="text-5xl md:text-6xl lg:text-7xl header-text-font">
                            Outrank Competitors. Outperform Expectations. Own Search
                        </h1>
                        <p className="text-[#f1f1f1] mt-6">
                            SEO isn’t a guess. At Marobust, it’s engineered with data, content, and strategy.
                        </p>
                        </ScrollReveal>
                        <ScrollReveal>
                        <div className="mt-12">
                            <Link to="/contact">
                                <button className="justify-center gap-2 whitespace-nowrap rounded-none-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 bg-white text-black hover:bg-[#f1f1f1] flex items-center space-x-2">
                                    <span>Boost My Ranking</span>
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
                        </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            <section className="py-16 border-t bg-[#f1f1f1] text-[#222] border-[#f1f1f1]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <ScrollReveal>
                    <h2 className="text-3xl header-text-font font-bold mb-12 text-center">
                        Why SEO with Marobust?
                    </h2>
                    </ScrollReveal>
                    <ScrollReveal delay={0.2}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {seoPoints.map((point, idx) => (
                            <div key={idx} className="flex items-start gap-4">
                                <div className="mt-1 flex-shrink-0 w-6 h-6 bg-black text-white rounded-full flex items-center justify-center">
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
                                        className="lucide lucide-check"
                                    >
                                        <path d="M20 6 9 17l-5-5"></path>
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-2">{point.title}</h3>
                                    <p className="">{point.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    </ScrollReveal>
                </div>
            </section>

            <section className="py-16 border-t bg-[#f1f1f1] text-[#222] border-[#f1f1f1]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <ScrollReveal delay={0.1}>
                    <h2 className="text-3xl header-text-font font-bold mb-12 text-center">
                        Our SEO Process
                    </h2>
                    </ScrollReveal>
                    <ScrollReveal delay={0.2}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">
                        {processSteps.map((step, idx) => (
                            <div key={idx} className="flex items-start gap-4">
                                <div className="mt-1 flex-shrink-0 w-8 h-8 bg-black text-white flex items-center justify-center font-medium">
                                    {step.step}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                                    <p className="">{step.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    </ScrollReveal>
                </div>
            </section>

            <section className="py-16 border-t bg-white text-[#222] border-[#f1f1f1]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <ScrollReveal delay={0.1}>
                    <h2 className="text-3xl header-text-font font-bold mb-12 text-center">
                        Tools We Use
                    </h2>
                    </ScrollReveal>
                    <ScrollReveal delay={0.2}>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-4">
                        {tools.map((tool, idx) => (
                            <div
                                key={idx}
                                className="border border-[#f1f1f1] p-4 hover:border-black transition-all duration-300 flex flex-col items-center justify-center h-24"
                            >
                                <img
                                    src={tool.img}
                                    alt={`${tool.name} logo`}
                                    className="w-8 h-8 mb-2 object-contain"
                                    loading="lazy"
                                />
                                <h3 className="font-bold text-center text-xs sm:text-sm">{tool.name}</h3>
                            </div>
                        ))}
                    </div>
                    </ScrollReveal>
                </div>
            </section>

            <section className="py-16 border-t bg-white text-[#222] border-[#f1f1f1]">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <ScrollReveal delay={0.1}>
                    <h2 className="text-3xl header-text-font font-bold mb-8">
                        AI in SEO
                    </h2>
                    </ScrollReveal>
                    <ScrollReveal delay={0.2}>
                    <div className="bg-[#f1f1f1] p-6 sm:p-8 rounded-md">
                        <p className="text-lg mb-0">
                            We use LLMs to generate optimized content drafts, structured snippets, meta descriptions,
                            and run content gap analysis faster than manual teams.
                        </p>
                    </div>
                    </ScrollReveal>
                </div>
            </section>

            <section className="py-10 bg-[#f1f1f1] text-[#222]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto text-center">
                        <ScrollReveal delay={0.2}>
                        <div className="text-3xl md:text-5xl header-text-font font-bold leading-tight">
                            "Your Competitors Are Ranking Higher. Let's Change That."
                        </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Seo;
