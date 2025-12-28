import React from 'react';
import {
    Squares2X2Icon,
    UserIcon,
    ShoppingCartIcon,
    Cog6ToothIcon,
    QuestionMarkCircleIcon,
    ArrowRightOnRectangleIcon,
    MagnifyingGlassIcon,
    ChevronLeftIcon
} from '@heroicons/react/24/outline';

const Sidebar = () => {
    return (
        <div className="flex h-screen animate-fade-in">
            {/* Primary Sidebar (Green Strip) */}
            <div className="w-16 bg-dashboard-green flex flex-col items-center py-6 text-white justify-between">
                <div className="flex flex-col items-center gap-8">
                    <div className="font-bold text-xl mb-4">Eco</div>

                    <nav className="flex flex-col gap-6">
                        <button className="p-2 rounded-lg hover:bg-white/10 transition-colors border-l-4 border-white">
                            <Squares2X2Icon className="w-6 h-6" />
                        </button>
                        <button className="p-2 rounded-lg hover:bg-white/10 transition-colors text-white/70 hover:text-white">
                            <UserIcon className="w-6 h-6" />
                        </button>
                        <button className="p-2 rounded-lg hover:bg-white/10 transition-colors text-white/70 hover:text-white">
                            <ShoppingCartIcon className="w-6 h-6" />
                        </button>
                        <button className="p-2 rounded-lg hover:bg-white/10 transition-colors text-white/70 hover:text-white">
                            <Cog6ToothIcon className="w-6 h-6" />
                        </button>
                        <button className="p-2 rounded-lg hover:bg-white/10 transition-colors text-white/70 hover:text-white">
                            <QuestionMarkCircleIcon className="w-6 h-6" />
                        </button>
                    </nav>
                </div>

                <button className="p-2 rounded-lg hover:bg-white/10 transition-colors text-white/70 hover:text-white">
                    <ArrowRightOnRectangleIcon className="w-6 h-6" />
                </button>
            </div>

            {/* Secondary Sidebar (Menu) */}
            <div className="w-64 bg-white border-r border-gray-100 flex flex-col relative">
                <div className="p-6">
                    <div className="relative mb-8">
                        <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            placeholder="Search"
                            className="w-full pl-10 pr-4 py-2 bg-gray-50 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-dashboard-green"
                        />
                    </div>

                    <nav className="space-y-1">
                        <a href="#" className="block px-4 py-2 text-sm font-medium text-dashboard-green bg-green-50 rounded-lg">
                            Dashboard
                        </a>
                        <a href="#" className="block px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-lg">
                            Analytics
                        </a>
                        <div className="my-4 border-t border-gray-100"></div>
                        <a href="#" className="block px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-lg">
                            Partners
                        </a>
                        <a href="#" className="block px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-lg">
                            Customers
                        </a>
                        <a href="#" className="block px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-lg">
                            Elixir
                        </a>
                        <div className="my-4 border-t border-gray-100"></div>
                        <a href="#" className="block px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-lg">
                            Tasks
                        </a>
                        <a href="#" className="block px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-lg">
                            Team
                        </a>
                        <a href="#" className="block px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-lg">
                            Account
                        </a>
                        <a href="#" className="block px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-lg">
                            Settings
                        </a>
                    </nav>
                </div>

                {/* Collapse button */}
                <button className="absolute -right-3 top-1/2 -translate-y-1/2 bg-dashboard-green text-white p-1 rounded-full shadow-lg hover:bg-primary transition-colors">
                    <ChevronLeftIcon className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
