import React from 'react';
import {
    Video,
    FileSpreadsheet,
    Workflow,
    Cpu,
    Bot,
    Handshake,
    FileText,
    ChartNoAxesColumnIncreasing,
    Brain,
    TrendingUp,
    Users,
    Clock,
    Target,
    Banknote,
    Rocket,
} from "lucide-react";

import { Link } from 'react-router-dom';
import ScrollReveal from '../../components/ScrollReveal';

import OpenAI from "../../assets/ai/openai.png";
import n8n from "../../assets/ai/n8n.png";
import GoogleAIStudio from "../../assets/ai/gai.png";
import StabilityAI from "../../assets/ai/sai.jpeg";
import NotebookLM from "../../assets/ai/notebooklm.png";
import ComfyUI from "../../assets/ai/comp.png";
import MicrosoftCopilot from "../../assets/ai/copilot.png";
import Cursor from "../../assets/ai/cursor.png";
import Claude from "../../assets/ai/claude.png";
import Lovable from "../../assets/ai/lovable.ico";
import Bolt from "../../assets/ai/bolt.jpg";
import Replit from "../../assets/ai/replit.png";
import Madgicx from "../../assets/ai/Madgicx.jpeg";
import HeadAI from "../../assets/ai/headai.png";
import Zapier from "../../assets/ai/zapier.png";
import Make from "../../assets/ai/make.jpeg";

const AiAgentAutomation = () => {
    const aiTools = [
        { name: "OpenAI", img: OpenAI, width: 24, height: 24 },
        { name: "n8n", img: n8n, width: 24, height: 24 },
        { name: "Google AI Studio", img: GoogleAIStudio, width: 24, height: 24 },
        { name: "Stability AI", img: StabilityAI, width: 24, height: 24 },
        { name: "NotebookLM", img: NotebookLM, width: 24, height: 24 },
        { name: "ComfyUI", img: ComfyUI, width: 24, height: 24 },
        { name: "Microsoft Copilot", img: MicrosoftCopilot, width: 24, height: 24 },
        { name: "Cursor", img: Cursor, width: 24, height: 24 },
        { name: "Claude", img: Claude, width: 24, height: 24 },
        { name: "Lovable", img: Lovable, width: 24, height: 24 },
        { name: "Bolt", img: Bolt, width: 24, height: 24 },
        { name: "Replit", img: Replit, width: 24, height: 24 },
        { name: "Madgicx", img: Madgicx, width: 24, height: 24 },
        { name: "Head AI", img: HeadAI, width: 24, height: 24 },
        { name: "Zapier", img: Zapier, width: 45, height: 24 },
        { name: "Make", img: Make, width: 24, height: 24 },
    ];

    const stats = [
        {
            icon: TrendingUp,
            value: "+560%",
            label: "Efficiency Boost",
        },
        {
            icon: Clock,
            value: "24/7",
            label: "Agent Availability",
        },
        {
            icon: Target,
            value: "90%",
            label: "Accuracy in AI Qualification",
        },
        {
            icon: Banknote,
            value: "$72,000+",
            label: "Saved in Ops in 3 Months",
        },
        {
            icon: Rocket,
            value: "7.2×",
            label: "Faster Lead Conversions",
        },
        {
            icon: Users,
            value: "80+",
            label: "Hours Saved per Team/Month",
        },
    ];

    const automations = [
        {
            icon: Bot,
            title: "Automatic Lead Capture",
            description: "Unify forms, chat, and calendars into a single lead engine.",
        },
        {
            icon: Handshake,
            title: "Automated Client Welcome",
            description:
                "Seamless onboarding from email to e-signature.",
        },
        {
            icon: TrendingUp,
            title: "Smart Campaigns",
            description: "Real-time AI optimization for every call-to-action you launch.",
        },
        {
            icon: FileText,
            title: "From draft to deal",
            description: "Smart document creation, powered by GPT agents.",
        },
        {
            icon: ChartNoAxesColumnIncreasing,
            title: "Smart Dashboards. Real Results",
            description: "From Insight to Action—Automatically.",
        },
        {
            icon: Brain,
            title: "AI-Powered Sales Decision Trees",
            description: "LLM-powered decision trees for smarter, faster closes.",
        },
    ];

    const categories = [
        {
            icon: Brain,
            title: "AI Prompt Engineering",
            description: "Design and optimize GPT-powered prompts that align with your brand voice, goals, and industry.",
        },
        {
            icon: Video,
            title: "AI-Powered Video & Image Creation",
            description: "Generate high-quality marketing videos, product visuals, and branded graphics instantly using AI.",
        },
        {
            icon: FileSpreadsheet,
            title: "AI for Excel & Presentation Design",
            description: "Automate reports, dashboards, and investor-ready presentations with AI-driven data visualization.",
        },
        {
            icon: Workflow,
            title: "Intelligent Workflow Automation",
            description: "Streamline operations by connecting tools and automating tasks from email to CRM to chat.",
        },
        {
            icon: Cpu,
            title: "Custom AI Agent Development",
            description: "Build autonomous AI agents that execute tasks, make decisions, and integrate seamlessly with your tech stack.",
        },
    ];

    return (
        <>
            <section className="pt-20 pb-20 bg-black bg-dot-pattern-red text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl">
                        <ScrollReveal>
                            <h1 className="text-5xl md:text-6xl lg:text-7xl header-text-font">
                                Run Your Business on Autopilot. Driven by AI Agents
                            </h1>
                            <p className="text-[#f1f1f1] mt-6">
                                Save hours. Slash costs. AI agents that think like your best people.
                            </p>
                        </ScrollReveal>
                        <div className="mt-12">
                            <ScrollReveal delay={0.2}>
                                <Link to="/contact">
                                    <button className="justify-center gap-2 whitespace-nowrap rounded-none-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 bg-white text-black hover:bg-[#f1f1f1] flex items-center space-x-2">
                                        <span>Build With AI</span>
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

            <section className="py-20 bg-gray-50">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
                            Powered by 20+ AI Tools
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Your stack, powered by the world’s top AI infrastructure.
                            <br />
                            Built with trusted tools. Tailored workflows. Seamless outcomes.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
                        {aiTools.map((tool, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow aspect-square flex flex-col items-center justify-center gap-3"
                            >
                                <div className="text-black">
                                    <img
                                        src={tool.img}
                                        alt={tool.name}
                                        loading='lazy'
                                        style={{ width: `${tool.width}px`, height: `${tool.height}px` }}
                                    />
                                </div>
                                <span className="text-xs font-medium text-center text-gray-700">
                                    {tool.name}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
                            Results That Pay Off
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {stats.map((stat, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow text-center"
                            >
                                <div className="flex justify-center mb-4 text-black">
                                    <stat.icon size={24} />
                                </div>
                                <div className="text-3xl md:text-4xl font-bold mb-2 text-black">
                                    {stat.value}
                                </div>
                                <div className="text-gray-600 font-medium">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 bg-gray-50">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
                            What We Automate
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {automations.map((item, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
                            >
                                <div className="flex justify-center mb-4 text-black">
                                    <item.icon size={24} />
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-center text-black">
                                    {item.title}
                                </h3>
                                <p className="text-gray-600 text-center leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
                            AI Automation Categories
                        </h2>
                    </div>

                    <div className="pb-4">
                        <div className="flex flex-col space-y-6 md:grid md:grid-cols-5 md:gap-6 md:space-y-0">
                            {categories.map((item, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
                                >
                                    <div className="flex justify-center mb-4 text-black">
                                        <item.icon size={32} />
                                    </div>
                                    <h3 className="text-lg font-bold mb-3 text-center text-black">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-gray-600 text-center leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>


            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto text-center">
                        <ScrollReveal delay={0.2}>
                            <h2 className="text-3xl md:text-4xl header-text-font text-black font-bold mb-6">
                                Turn Time Savings Into Profit.
                            </h2>
                            <p className="text-lg md:text-xl text-[#222]">
                                Discover exactly how AI can streamline your operations, cut costs, and free up your team’s bandwidth. Book your Custom AI Automation Audit today.
                            </p>
                        </ScrollReveal>
                    </div>
                </div>
            </section>
        </>
    );
};

export default AiAgentAutomation;