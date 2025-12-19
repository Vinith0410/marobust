import { React, useState } from 'react';
import {
    Menu,
    X,
    Bot,
    Layout,
    Search,
    Share2,
    Palette
} from "lucide-react";
import Dropdown from './Dropdown';
import { Link } from 'react-router-dom';
import logo from "../assets/logo_marobust.png";

const Navbar = () => {

    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => setMenuOpen(!menuOpen);

    return (
        <>
            {/* Navbar */}
            <header className="flex justify-between items-center px-16 py-0 border-neutral-800 sticky top-0 z-50 bg-black">
                {/* Logo */}
                <div className="text-2xl flex items-center justify-between">
                    <a className="flex items-center z-50 relative" href="/">
                        <img
                            src={logo}
                            alt="Marobust-Logo"
                            className="h-24 md:h-18 transition-opacity duration-300 hover:opacity-90"
                        />
                    </a>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center space-x-8">
                    {/* Dropdown 2 */}
                    <div className="relative z-10 flex max-w-max flex-1 items-center justify-center">
                        <ul className="group flex flex-1 list-none items-center justify-center space-x-1">
                            <li>
                                <Dropdown
                                    title="What we Do?"
                                    links={[
                                        { label: "AI Agent Automation", href: "/ai-agent-automation", icon: Bot },
                                        { label: "Web Design & Development", href: "/web-app-development", icon: Layout },
                                        { label: "Search Engine Optimization", href: "/seo", icon: Search },
                                        { label: "Social Media Marketing", href: "/social-media-marketing", icon: Share2 },
                                        { label: "UI/UX Creative Design", href: "/ui-ux-design", icon: Palette },
                                    ]}
                                />
                            </li>
                        </ul>
                    </div>

                    <Link
                        className="text-sm px-4 py-2 font-medium text-white hover:opacity-80 transition-colors duration-300"
                        to="/about"
                    >
                        Who We Are?
                    </Link>

                    <Link
                        className="text-sm px-4 py-2 font-medium text-white hover:opacity-80 transition-colors duration-300"
                        to="/blogs"
                    >
                        Blogs
                    </Link>

                    <Link
                        className="text-sm px-4 py-2 font-medium text-white hover:opacity-80 transition-colors duration-300"
                        to="/ui-ux-design"
                    >
                        Projects
                    </Link>

                    <Link to="/contact">
                        <button className="inline-flex px-4 py-2 items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium h-10 px-4 py-2 transition-colors duration-300 bg-white text-black hover:bg-gray-200">
                            Let's Talk
                        </button>
                    </Link>
                </nav>

                {/* Mobile Hamburger */}
                <button
                    className="md:hidden text-white"
                    onClick={toggleMenu}
                    aria-label="Toggle Menu"
                >
                    {menuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Mobile Menu */}
                {menuOpen && (
                    <div className="absolute top-full left-0 w-full bg-black border-t border-neutral-800 flex flex-col items-start p-6 space-y-4 md:hidden">
                        <Link to="/about" className="text-white text-sm" onClick={toggleMenu}>Who we are?</Link>
                        <h3 className="font-medium mb-4 text-sm text-gray-400">Services</h3>
                        <Link to="/ai-agent-automation" className="flex items-center gap-2 px-4 py-2 text-white text-sm" onClick={toggleMenu}> <Bot /> AI Agent Automation</Link>
                        <Link to="/web-app-development" className="flex items-center gap-2 px-4 py-2 text-white text-sm" onClick={toggleMenu}> <Layout /> Web App Development</Link>
                        <Link to="/social-media-marketing" className="flex items-center gap-2 px-4 py-2 text-white text-sm" onClick={toggleMenu}><Share2 /> Social Media Marketing</Link>
                        <Link to="/ui-ux-design" className="flex items-center gap-2 px-4 py-2 text-white text-sm" onClick={toggleMenu}><Palette /> UI/UX Design</Link>
                        <Link to="/seo" className="flex items-center gap-2 px-4 py-2 text-white text-sm" onClick={toggleMenu}><Search /> SEO</Link>
                        
                        <Link to="/contact">
                            <button
                                className="bg-white text-black px-4 py-2 rounded hover:bg-neutral-200 text-sm"
                                onClick={toggleMenu}
                            >
                                Let's Talk
                            </button>
                        </Link>
                    </div>
                )}
            </header>
        </>
    );
};

export default Navbar;