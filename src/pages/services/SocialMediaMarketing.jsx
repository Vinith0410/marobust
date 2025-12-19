import React from 'react';
import {
    Check,
    TrendingUp,
    Zap,
    MessageSquare,
    Users,
} from "lucide-react";

import { Link } from 'react-router-dom';
import ScrollReveal from '../../components/ScrollReveal';

const SocialMediaMarketing = () => {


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

    const scoreMark = [
        {
            icon: <TrendingUp className="w-8 h-8 text-lightgray" />,
            stat: "24x",
            description: "Aggregate ROI for Social Campaigns"
        },
        {
            icon: <MessageSquare className="w-8 h-8 text-lightgray" />,
            stat: "150%",
            description: "Improved Engagement Within 90 Days — B2B Sector"
        },
        {
            icon: <Zap className="w-8 h-8 text-lightgray" />,
            stat: "30%",
            description: "AI That Repurposes Content for Every Platform"
        },
        {
            icon: <Users className="w-8 h-8 text-lightgray" />,
            stat: "52.M+",
            description: "Quarterly Client Impressions Delivered"
        }
    ];

    const offerings = [
        {
            title: "Social Funnels Built for Growth",
            description:
                "Tailored audience mapping, data-driven platform selection, and funnel optimization for peak conversion performance.",
        },
        {
            title: "AI-Powered Content Creation",
            description:
                "Harnessing the best of human creativity and AI to create content that engages and converts.",
        },
        {
            title: "Custom AI Solutions",
            description:
                "Consistent, intelligent engagement that reflects your brand perfectly.",
        },
        {
            title: "Intelligent Timing & Scheduling",
            description:
                "Performance-backed scheduling that maximizes reach during peak engagement hours.",
        },
        {
            title: "Human + AI Synergy",
            description:
                "Data-backed insights with clear optimization recommendations.",
        },
        {
            title: "Test, Compare, and Perfect",
            description:
                "Relentless optimization through split testing to capture more clicks and customers.",
        },
        {
            title: "From concept to screen",
            description:
                "Strategically planned, high-impact short-form video content that commands attention.",
        },
    ];

    return (
        <>
            <section className="bg-black bg-dot-pattern-orange text-white py-20 md:py-20 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-4xl">
                        <ScrollReveal>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl header-text-font font-bold mb-6 leading-tight">
                                Beyond Management
                                <br />
                                We Multiply Your Brand’s Reach and Results
                            </h1>
                            <p className="text-xl md:text-2xl mb-12 text-[#f1f1f1]">
                                Social media success isn’t about quantity — it’s about strategic presence, powerful storytelling, and streamlined systems.
                            </p>
                        </ScrollReveal>
                        <ScrollReveal>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link to="/contact" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-none-md font-medium h-10 px-4 py-2 bg-white text-black hover:bg-[#f1f1f1] transition-colors text-base">
                                    Get My Custom Strategy
                                </Link>
                                <Link to="/ui-ux-design" className="text-white flex items-center gap-2 hover:text-[#f1f1f1] transition-colors">
                                    <span>See Impact Studies</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path d="M5 12h14" />
                                        <path d="m12 5 7 7-7 7" />
                                    </svg>
                                </Link>
                            </div>
                        </ScrollReveal>
                    </div>

                    <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-8">
                        {/* Engagement */}
                        <ScrollReveal delay={0.2}>
                            <div className="flex items-center gap-3">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                                </svg>
                                <div>
                                    <div className="text-3xl font-bold">+560%</div>
                                    <div className="text-sm text-lightgray">Engagement</div>
                                </div>
                            </div>
                        </ScrollReveal>
                        {/* Lead Generation */}
                        <ScrollReveal delay={0.3}>
                            <div className="flex items-center gap-3">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                                    <rect width="4" height="12" x="2" y="9" />
                                    <circle cx="4" cy="4" r="2" />
                                </svg>
                                <div>
                                    <div className="text-3xl font-bold">+230%</div>
                                    <div className="text-sm text-lightgray">Lead Generation</div>
                                </div>
                            </div>
                        </ScrollReveal>
                        {/* ROI */}
                        <ScrollReveal delay={0.4}>
                            <div className="flex items-center gap-3">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                    <polyline points="16 7 22 7 22 13" />
                                </svg>
                                <div>
                                    <div className="text-3xl font-bold">+340%</div>
                                    <div className="text-sm text-lightgray">ROI</div>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto text-center">
                        <ScrollReveal delay={0.2}>
                            <h2 className="text-3xl md:text-4xl header-text-font text-black font-bold mb-6">
                                Posting is easy. Performing takes strategy.
                            </h2>
                            <p className="text-lg md:text-xl text-[#222]">
                                Brands that post without a plan get no narrative, no consistency, and no conversion.
                                <br />
                                We bring focus with content that’s intentional, strategies built for each platform, and creativity powered by data.
                            </p>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-[#f1f1f1]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="mb-12 text-center">
                        <ScrollReveal delay={0.2}>
                            <h2 className="text-3xl md:text-4xl header-text-font text-black font-bold mb-4">
                                Driven by Data. Proven by Results.
                            </h2>
                        </ScrollReveal>
                    </div>

                    {/* Statistics Grid */}
                    <ScrollReveal delay={0.2}>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {scoreMark.map((item, idx) => (
                                <div key={idx} className="bg-black text-white p-8 border border-[#222]">
                                    <div className="flex items-center gap-4 mb-4">
                                        {item.icon}
                                    </div>
                                    <h3 className="text-3xl md:text-4xl font-bold mb-2">
                                        <span className="inline-block header-text-font">{item.stat}</span>
                                    </h3>
                                    <p className="text-[#f1f1f1]">{item.description}</p>
                                </div>
                            ))}
                        </div>
                    </ScrollReveal>                    
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <ScrollReveal delay={0.1}>
                        <h2 className="text-3xl md:text-4xl header-text-font text-black font-bold mb-12 text-center">
                            Scope of Work
                        </h2>
                    </ScrollReveal>
                    <ScrollReveal delay={0.2}>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {offerings.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="p-6 border border-[#222] hover:border-[#f1f1f1] transition-all duration-300"
                                >
                                    <div className="flex items-center gap-3 mb-4">
                                        <Check className="w-5 h-5 text-black" />
                                        <h3 className="text-xl text-black font-bold">{item.title}</h3>
                                    </div>
                                    <p className="text-[#222]">{item.description}</p>
                                </div>
                            ))}
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            <section className="py-16 bg-[#f1f1f1]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto text-center mb-12">
                        <ScrollReveal delay={0.2}>
                            <h2 className="text-3xl md:text-4xl header-text-font text-black font-bold mb-4">
                                How We Work With You
                            </h2>
                        </ScrollReveal>
                    </div>
                    <ScrollReveal delay={0.4}>
                        <div className="flex flex-col md:flex-row justify-between items-start flex-wrap gap-8 md:gap-0 max-w-5xl mx-auto text-[#222]">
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

export default SocialMediaMarketing;