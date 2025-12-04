import React from 'react';
import { siteConfig } from '../data/siteConfig';
import Button from '../components/Button';

const Hero = () => {
    return (
        <section id="hero" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src={siteConfig.heroImage}
                    alt="Hero Background"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 md:bg-black/30"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight drop-shadow-lg">
                    {siteConfig.tagline}
                </h1>
                <p className="text-lg md:text-2xl text-gray-100 mb-10 max-w-2xl mx-auto font-light drop-shadow-md">
                    {siteConfig.description}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button
                        variant="primary"
                        size="lg"
                        className="w-full sm:w-auto text-lg px-8 py-4 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
                        onClick={() => document.getElementById('menu')?.scrollIntoView()}
                    >
                        {siteConfig.cta.primary}
                    </Button>
                    <Button
                        variant="outline"
                        size="lg"
                        className="w-full sm:w-auto text-lg px-8 py-4 bg-white/10 text-white border-white/30 hover:bg-white/20 backdrop-blur-sm"
                        onClick={() => document.getElementById('contact')?.scrollIntoView()}
                    >
                        {siteConfig.cta.secondary}
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
