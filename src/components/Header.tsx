import React from 'react';
import { MagnifyingGlassIcon, PlusIcon } from '@heroicons/react/24/outline';

const Header = () => {
    return (
        <div className="flex flex-col gap-6 mb-8 animate-fade-in">
            {/* Top Row: User & Search */}
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-xl"></div>
                    <div>
                        <div className="text-sm font-bold text-gray-900">@Username</div>
                        <div className="text-xs text-gray-500">Admin</div>
                    </div>
                </div>

                <div className="relative w-96">
                    <MagnifyingGlassIcon className="w-5 h-5 text-gray-900 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                        type="text"
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-2xl text-sm focus:outline-none focus:ring-1 focus:ring-dashboard-green"
                    />
                </div>
            </div>

            {/* Bottom Row: Title & Action */}
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>

                <button className="flex items-center gap-2 bg-dashboard-green hover:bg-primary text-white px-6 py-2.5 rounded-xl transition-colors shadow-sm">
                    <PlusIcon className="w-5 h-5" />
                    <span className="font-medium">Add Widget</span>
                </button>
            </div>
        </div>
    );
};

export default Header;
