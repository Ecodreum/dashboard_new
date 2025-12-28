import React from 'react';
import { ArrowUpRightIcon } from '@heroicons/react/24/outline';

interface StatCardProps {
    title?: string;
    value?: string;
    trend?: string;
    active?: boolean;
}

const StatCard = ({ title, value, trend, active = false }: StatCardProps) => {
    if (active) {
        return (
            <div className="bg-dashboard-green text-white p-6 rounded-2xl relative overflow-hidden shadow-lg animate-fade-in group hover:bg-primary transition-colors cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                    <span className="text-sm font-medium text-white/90">{title}</span>
                    <div className="bg-white/20 p-1.5 rounded-full group-hover:bg-white/30 transition-colors">
                        <ArrowUpRightIcon className="w-4 h-4 text-white" />
                    </div>
                </div>

                <div className="text-4xl font-bold mb-4">{value}</div>

                <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-lg text-xs font-medium">
                    <span className="text-green-300">{trend}</span>
                    <span className="text-white/80">Active user</span>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 p-6 rounded-2xl relative border border-gray-100 animate-fade-in hover:border-gray-200 transition-colors cursor-pointer group">
            <div className="absolute top-6 right-6">
                <div className="bg-white p-1.5 rounded-full border border-gray-200 group-hover:border-gray-300 transition-colors">
                    <ArrowUpRightIcon className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                </div>
            </div>
            {/* Placeholder content */}
            <div className="h-full flex flex-col justify-end">
                <div className="w-1/2 h-8 bg-gray-200/50 rounded-lg mb-2"></div>
                <div className="w-1/3 h-4 bg-gray-200/50 rounded-lg"></div>
            </div>
        </div>
    );
};

export default StatCard;
