import React from 'react';
import SectionWithImage from '../components/SectionWithImage';

const About = () => {
    return (
        <SectionWithImage
            id="about"
            title="Our Story"
            subtitle="Passion on a Plate"
            image="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop"
            imageAlt="Interior of our restaurant"
            imagePosition="left"
            background="white"
        >
            <p className="mb-4">
                Founded in 2015, <strong>Flavor Haven</strong> started with a simple mission: to bring people together through the joy of exceptional food.
                We believe that every meal should be a celebration of fresh ingredients, culinary craftsmanship, and warm hospitality.
            </p>
            <p className="mb-4">
                Our chefs work closely with local farmers and artisans to source the finest organic produce, ensuring that every dish we serve
                not only tastes incredible but also supports our community and the environment.
            </p>
            <p>
                Whether you're here for a quick morning coffee, a leisurely brunch, or a romantic dinner, we invite you to relax,
                savor the moment, and make yourself at home.
            </p>
        </SectionWithImage>
    );
};

export default About;
