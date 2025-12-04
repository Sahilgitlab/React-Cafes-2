import React from 'react';
import Section from './Section';
import Button from './Button';

const SectionWithImage = ({
    id,
    title,
    subtitle,
    children,
    image,
    imageAlt = 'Section image',
    imagePosition = 'right',
    background = 'white'
}) => {
    return (
        <Section id={id} background={background}>
            <div className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-16 ${imagePosition === 'left' ? 'lg:flex-row-reverse' : ''}`}>
                {/* Text Content */}
                <div className="flex-1 text-center lg:text-left">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">{title}</h2>
                    {subtitle && <p className="text-lg text-orange-600 font-medium mb-6">{subtitle}</p>}
                    <div className="prose prose-lg text-gray-600 mb-8">
                        {children}
                    </div>
                </div>

                {/* Image */}
                <div className="flex-1 w-full">
                    <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
                        <img
                            src={image}
                            alt={imageAlt}
                            className="absolute inset-0 w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default SectionWithImage;
