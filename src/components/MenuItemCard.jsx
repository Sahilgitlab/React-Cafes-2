import React from 'react';

const MenuItemCard = ({ item }) => {
    const { name, description, price, badge, image } = item;

    return (
        <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-gray-100 group">
            {image && (
                <div className="h-48 overflow-hidden relative">
                    <img
                        src={image}
                        alt={name}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    {badge && (
                        <span className="absolute top-4 right-4 bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                            {badge}
                        </span>
                    )}
                </div>
            )}
            <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors">{name}</h3>
                    <span className="text-lg font-bold text-orange-600">{price}</span>
                </div>
                {!image && badge && (
                    <span className="inline-block bg-orange-100 text-orange-800 text-xs font-bold px-2 py-1 rounded-full mb-3">
                        {badge}
                    </span>
                )}
                <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
            </div>
        </div>
    );
};

export default MenuItemCard;
