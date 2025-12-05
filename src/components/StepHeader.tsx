import React from 'react';

interface StepHeaderProps {
    step: number;
    title: string;
    description: string;
}

export const StepHeader: React.FC<StepHeaderProps> = ({ step, title, description }) => {
    return (
        <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600/20 text-blue-400 font-bold border border-blue-500/30">
                    {step}
                </div>
                <h2 className="text-xl font-semibold text-slate-100">{title}</h2>
            </div>
            <p className="text-slate-400 ml-11 text-sm">{description}</p>
        </div>
    );
};
