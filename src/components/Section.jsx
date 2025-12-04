import React from 'react';

const Section = ({
    id,
    title,
    subtitle,
    children,
    className = '',
    background = 'white'
}) => {
    const bgColors = {
        white: 'bg-white',
        gray: 'bg-gray-50',
        dark: 'bg-gray-900 text-white',
        accent: 'bg-orange-50',
    };

    return (
        <section id={id} className={`py-16 md:py-24 ${bgColors[background]} ${className}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {(title || subtitle) && (
                    <div className="text-center mb-12 md:mb-16">
                        {title && (
                            <h2 className={`text-3xl md:text-4xl font-bold tracking-tight mb-4 ${background === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                                {title}
                            </h2>
                        )}
                        {subtitle && (
                            <p className={`text-lg md:text-xl max-w-2xl mx-auto ${background === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                                {subtitle}
                            </p>
                        )}
                    </div>
                )}
                {children}
            </div>
        </section>
    );
};

export default Section;
