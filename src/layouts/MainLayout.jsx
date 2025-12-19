import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const MainLayout = ({ children }) => {
    return (

        <div className="bg-black bg-dot-pattern text-white font-sans">
            {/* Navbar */}
            <Navbar />

            {/* Render Page */}
            {children}

            {/* Footer */}
            <Footer />
        </div>

    );
};

export default MainLayout;