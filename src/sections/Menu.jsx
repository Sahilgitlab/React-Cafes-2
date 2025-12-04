import React, { useState } from 'react';
import Section from '../components/Section';
import MenuItemCard from '../components/MenuItemCard';
import { menuData } from '../data/menuData';

const Menu = () => {
    const [activeCategory, setActiveCategory] = useState(menuData[0].id);

    const activeItems = menuData.find(cat => cat.id === activeCategory)?.items || [];

    return (
        <Section
            id="menu"
            title="Our Menu"
            subtitle="Explore our carefully curated selection of dishes and drinks."
            background="gray"
        >
            {/* Category Tabs */}
            <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
                {menuData.map((category) => (
                    <button
                        key={category.id}
                        onClick={() => setActiveCategory(category.id)}
                        className={`px-6 py-2 rounded-full text-sm md:text-base font-medium transition-all duration-200 ${activeCategory === category.id
                                ? 'bg-orange-600 text-white shadow-md transform scale-105'
                                : 'bg-white text-gray-600 hover:bg-gray-100 hover:text-orange-600 border border-gray-200'
                            }`}
                    >
                        {category.label}
                    </button>
                ))}
            </div>

            {/* Menu Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {activeItems.map((item) => (
                    <MenuItemCard key={item.id} item={item} />
                ))}
            </div>
        </Section>
    );
};

export default Menu;
