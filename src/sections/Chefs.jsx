import React from 'react';
import Section from '../components/Section';
import ChefCard from '../components/ChefCard';
import { chefsData } from '../data/chefsData';

const Chefs = () => {
    return (
        <Section
            id="chefs"
            title="Meet Our Chefs"
            subtitle="The culinary artists behind your favorite dishes."
            background="white"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {chefsData.map((chef) => (
                    <ChefCard key={chef.id} chef={chef} />
                ))}
            </div>
        </Section>
    );
};

export default Chefs;
