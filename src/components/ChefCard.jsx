import React from 'react';

const ChefCard = ({ chef }) => {
    const { name, role, bio, photo, specialty } = chef;

    return (
        <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group text-center">
            <div className="relative h-80 overflow-hidden">
                <img
                    src={photo}
                    alt={name}
                    className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                    <span className="text-white font-medium px-4 py-2 border border-white/30 rounded-full backdrop-blur-sm">
                        {specialty}
                    </span>
                </div>
            </div>
            <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{name}</h3>
                <p className="text-orange-600 font-medium text-sm mb-4">{role}</p>
                <p className="text-gray-600 text-sm">{bio}</p>
            </div>
        </div>
    );
};

export default ChefCard;
