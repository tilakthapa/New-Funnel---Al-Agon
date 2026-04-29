import React from 'react';
import { Navbar, Footer } from '../components';
import GoToTop from './GoToTop';

function Layout({ children, className = "" }) {
    return (
        <div className={`relative w-full h-full ${className} z-0 overflow-hidden font-poppin font-[400] text-grey bg-white`}>
            <Navbar />
            {children}
            <GoToTop />
            <Footer />
        </div>
    )
}

export default Layout;