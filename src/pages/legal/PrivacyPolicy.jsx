import React from 'react';

const PrivacyPolicy = () => {
    return (
        <div className="pt-24 md:pt-32 bg-white">
            <div className="py-8">
                {/* Header */}
                <div className="mb-12 text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-[#222]">
                        We Respect Your Data. And Your Inbox.
                    </h1>
                    <div className="w-24 h-1 bg-black mx-auto mb-6"></div>
                    <p className="text-[#222] text-lg">Last Updated: July 10, 2025</p>
                </div>

                {/* Privacy Content */}
                <div className="max-w-4xl mx-auto">
                    <div className="prose prose-lg max-w-none">
                        <p className="text-xl mb-8 text-center text-[#222]">
                            Marobust values your privacy. This policy outlines what we collect, how we use it, and how we protect it.
                        </p>

                        <div className="space-y-10">
                            {[
                                {
                                    title: "1. What We Collect",
                                    points: [
                                        "Name, email, and contact details via forms",
                                        "Project-related information",
                                        "Analytics data via cookies"
                                    ]
                                },
                                {
                                    title: "2. How We Use It",
                                    points: [
                                        "To communicate and collaborate on projects",
                                        "To improve our website and services",
                                        "To share occasional updates (only if you opt in)"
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
                                    title: "3. Sharing of Data",
                                    text: "We do not sell your data. We may share necessary data with third-party platforms like analytics tools, CRM, or payment gateways — only to serve you better."
                                },
                                {
                                    title: "4. Data Protection",
                                    text: "Your data is secured with encrypted systems and limited access. We prioritize digital safety."
                                },
                                {
                                    title: "5. Cookies & Analytics",
                                    text: "We use basic cookies to track site behavior and performance. You can control cookie permissions via your browser."
                                },
                                {
                                    title: "6. Your Rights",
                                    text: <>You can request access, updates, or deletion of your personal data by writing to <a href="mailto:info@marobust.com" className="text-black hover:underline font-medium">info@marobust.com</a>.</>
                                },
                                {
                                    title: "7. Updates to This Policy",
                                    text: "We may revise this policy periodically. The most current version will always be posted here."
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
                                Questions about your data?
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

export default PrivacyPolicy;