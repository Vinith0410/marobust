import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const RefundPolicy = () => {
    return (
        <div className="pt-24 md:pt-32 bg-white">
            <div className="py-8">
                {/* Header */}
                <div className="mb-12 text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-[#222]">
                        Our Policies. Your Peace of Mind.
                    </h1>
                    <div className="w-24 h-1 bg-black mx-auto mb-6"></div>
                    <p className="text-[#222] text-lg">Last Updated: July 10, 2025</p>
                </div>

                {/* Privacy Content */}
                <div className="max-w-4xl mx-auto">
                    <div className="prose prose-lg max-w-none">
                        <p className="text-xl mb-8 text-center text-[#222]">
                            We are committed to your satisfaction. Here's how our refunds and cancellation process works.
                        </p>

                        <div className="space-y-10">                            
                            {[
                                {
                                    title: "1. Project Nature",
                                    text: "All services are project-based and tailored. We do not offer recurring subscriptions."
                                },
                                {
                                    title: "2. Refund Eligibility",
                                    text: "Partial refunds are available if a project is cancelled before meaningful work has begun. Refunds are not provided for completed milestones."
                                },
                                {
                                    title: "3. Cancellation Policy",
                                    text: "Either party may cancel via written notice. Work completed until date of cancellation will be billed, and deliverables will be handed over accordingly."
                                },
                                {
                                    title: "4. Exceptions & Dispute Resolution",
                                    text: "If a client is unsatisfied despite fair effort and the project hasn't met the defined scope, we offer a review meeting. Possible outcomes: refinement, additional revisions, or partial refund."
                                },
                                {
                                    title: "5. Refund Timeline",
                                    text: "Refunds, if approved, will be processed within 7–10 business days to the original payment method."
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
                                Need assistance or clarity?
                            </h3>
                            <p className="text-[#222]">
                                Reach us directly at{" "}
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

export default RefundPolicy;