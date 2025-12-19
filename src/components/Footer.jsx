import React from "react";
import { Link, useLocation } from 'react-router-dom';
import ScrollReveal from "./ScrollReveal";
import marobust_logo from "../assets/logo_marobust.png";

export default function Footer() {
  const location = useLocation();

  return (
    <footer className="bg-black text-white pt-16 pb-8">
      {location.pathname !== '/contact' && (
        <section className="pb-20 pt-10 bg-black text-white">
          <div className="max-w-full">
            <ScrollReveal>
              <div className="text-center">
                <h2 className="text-3xl md:text-4xl header-text-font text-white font-bold mb-8">If you're ready to lead, we're ready to build.</h2>
                <Link to="/contact">
                  <button className="justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 h-10 px-4 py-2 bg-white text-black hover:bg-lightgray flex items-center space-x-2 mx-auto">
                    <span className="text-black">Talk to Marobust</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="text-black lucide lucide-arrow-right">
                      <path d="M5 12h14"></path>
                      <path d="m12 5 7 7-7 7"></path>
                    </svg>
                  </button>
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12">
          {/* Logo & Social */}
          <div className="lg:col-span-2">
            <ScrollReveal delay={0.4}>
              <img src={marobust_logo} alt="Marobust" className="mb-2 w-24 " />
              <p className="mb-6 text-gray-300 max-w-sm">
                We blend creativity and technology to build experiences that inspire action.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.4}>
              <div className="flex space-x-4">
                <a
                  href="https://www.instagram.com/marobust_tech_solution/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-gray-300 transition-colors"
                >
                  Instagram
                </a>
                <a
                  href="https://wa.me/917708040687?text=Hi%2C%0AI%E2%80%99m%20interested%20in%20your%20services%20and%20would%20like%20to%20explore%20potential%20business%20opportunities.%20Could%20you%20please%20share%20more%20details%3F%20Let%E2%80%99s%20connect."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-gray-300 transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Services */}
          <div>
            <ScrollReveal delay={0.4}>
              <h3 className="font-medium mb-4 text-sm text-gray-400">
                <h3 className="font-medium mb-4 text-sm text-gray-400">Services</h3>
              </h3>
            </ScrollReveal>
            <ScrollReveal delay={0.6}>
              <ul className="space-y-3">
                <li><Link to="/ai-agent-automation" className="hover:text-gray-300 transition-colors">AI Agent Automation</Link></li>
                <li><Link to="/web-app-development" className="hover:text-gray-300 transition-colors">Web/App Development</Link></li>
                <li><Link to="/social-media-marketing" className="hover:text-gray-300 transition-colors">Social Media Marketing</Link></li>
                <li><Link to="/ui-ux-design" className="hover:text-gray-300 transition-colors">UI/UX Design</Link></li>
                <li><Link to="/seo" className="hover:text-gray-300 transition-colors">SEO</Link></li>
              </ul>
            </ScrollReveal>
          </div>

          {/* Company */}
          <div>
            <ScrollReveal delay={0.4}>
              <h3 className="font-medium mb-4 text-sm text-gray-400">Company</h3>
            </ScrollReveal>
            <ScrollReveal delay={0.6}>
              <ul className="space-y-3">
                <li><Link to="/about" className="hover:text-gray-300 transition-colors">About Us</Link></li>
                <li><Link to="/contact" className="hover:text-gray-300 transition-colors">Contact</Link></li>
              </ul>
            </ScrollReveal>
          </div>

          {/* Resources & Legal */}
          <div>
            <div className="mb-8">
              <ScrollReveal delay={0.4}>
                <h3 className="font-medium mb-4 text-sm text-gray-400">Legal</h3>
              </ScrollReveal>
              <ScrollReveal delay={0.6}>
                <ul className="space-y-3">
                  <li><Link to="/privacy-policy" className="hover:text-gray-300 transition-colors">Privacy Policy</Link></li>
                  <li><Link to="/terms-and-conditions" className="hover:text-gray-300 transition-colors">Terms &amp; Conditions</Link></li>
                  <li><Link to="/refunds-policy" className="hover:text-gray-300 transition-colors">Refunds Policy</Link></li>
                </ul>
              </ScrollReveal>
            </div>
            {/* <div>              
              <h3 className="font-medium mb-4 text-sm text-gray-400">Resources</h3>
              <ul className="space-y-3">
                <li><a href="/resources/insights" className="hover:text-gray-300 transition-colors">Insights</a></li>
                <li><a href="/resources/press-releases" className="hover:text-gray-300 transition-colors">Press Releases</a></li>
              </ul>
            </div> */}
          </div>
        </div>

        {/* Footer bottom */}
        <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
          <p className="text-sm text-gray-500">© 2025 Marobust. All rights reserved.</p>
          <p className="text-sm text-gray-500">Salem • Tamilnadu • India</p>
        </div>
      </div>
    </footer>
  );
}
