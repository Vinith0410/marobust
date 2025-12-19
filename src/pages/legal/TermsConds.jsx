import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const TermsConds = () => {
    return (
        <div className="pt-24 md:pt-32 bg-white">
            <div className="py-8">
                {/* Header */}
                <div className="mb-12 text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-[#222]">
                        Terms That Build Trust
                    </h1>
                    <div className="w-24 h-1 bg-black mx-auto mb-6"></div>
                    <p className="text-[#222] text-lg">Last Updated: July 10, 2025</p>
                </div>

                {/* Privacy Content */}
                <div className="max-w-4xl mx-auto">
                    <div className="prose prose-lg max-w-none">
                        <p className="text-xl mb-8 text-center text-[#222]">
                            Welcome Marobust. By accessing our website or engaging with our services, you agree to the terms outlined below.
                        </p>

                        <div className="space-y-10">
                            <section>
                                <h2 class="text-3xl font-bold mb-6 text-black">1. Introduction</h2>
                                <p class="text-[#222] leading-relaxed">These Terms and Conditions govern your use of the marobust website and services. By using our services, you confirm that you accept these terms.</p>
                            </section>

                            {[
                                {
                                    title: "2. Services We Offer",
                                    points: [
                                        "Branding and Logo design",
                                        "UI/UX design for digital platforms",
                                        "Web and mobile app development",
                                        "Search Engine Optimization (SEO)"
                                    ]
                                }
                            ].map((section, idx) => (
                                <section key={idx}>
                                    <h2 className="text-3xl font-bold mb-6 text-black">
                                        {section.title}
                                    </h2>
                                    <ul className="list-disc pl-6 space-y-3 text-[#222]">
                                        {section.points.map((point, i) => (
                                            <li key={i}>{point}</li>
                                        ))}
                                    </ul>
                                </section>
                            ))}

                            {[
                                {
                                    title: "3. Client Responsibilities",
                                    text: "Clients agree to provide timely feedback, assets, and payments. Collaboration is key to successful delivery."
                                },
                                {
                                    title: "4. Intellectual Property",
                                    text: "All custom designs are owned by the client upon full payment. marobust retains rights to internal systems, codebases, and proprietary frameworks unless otherwise agreed."
                                },
                                {
                                    title: "5. Payment Terms",
                                    text: "Projects are billed in phases/milestones. Delayed payments may result in halted progress. Payment methods will be outlined in the proposal."
                                },
                                {
                                    title: "6. Project Timeline",
                                    text: "Timelines are estimates. Delays caused by client inaction may extend deadlines. We strive for prompt, high-quality delivery."
                                },
                                {
                                    title: "7. Termination",
                                    text: "Either party may terminate the project with written notice. Work completed until date of termination will be billed accordingly."
                                },
                                {
                                    title: "8. Limitation of Liability",
                                    text: "We're not liable for indirect damages, third-party platform issues, or force majeure events."
                                },
                                {
                                    title: "9. Changes to These Terms",
                                    text: "We reserve the right to update terms. Continued use after updates implies acceptance."
                                },
                                {
                                    title: "10. Governing Law",
                                    text: "These terms are governed by the laws of India."
                                }
                            ].map((section, idx) => (
                                <section key={idx}>
                                    <h2 className="text-3xl font-bold mb-6 text-black">
                                        {section.title}
                                    </h2>
                                    <p className="text-[#222] leading-relaxed">
                                        {section.text}
                                    </p>
                                </section>
                            ))}
                        </div>

                        {/* Contact Section */}
                        <div className="mt-16 p-8 bg-[#f1f1f1] rounded-lg">
                            <h3 className="text-2xl font-bold mb-4 text-black">
                                Questions?
                            </h3>
                            <p className="text-[#222]">
                                Email us at{" "}
                                <a href="mailto:info@marobust.com" className="text-black hover:underline font-medium">
                                    info@marobust.com
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TermsConds;