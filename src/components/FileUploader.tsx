import React, { useRef } from 'react';

interface FileUploaderProps {
    onFileSelect: (file: File) => void;
    accept?: string;
    label?: string;
    className?: string;
}

export const FileUploader: React.FC<FileUploaderProps> = ({
    onFileSelect,
    accept = ".csv,.xlsx,.xls",
    label = "Upload Dataset"
}) => {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) onFileSelect(file);
    };

    return (
        <div
            className="border-2 border-dashed border-slate-700 hover:border-blue-500 bg-slate-800/20 hover:bg-slate-800/40 rounded-xl p-8 cursor-pointer transition-all group text-center"
            onClick={() => inputRef.current?.click()}
        >
            <input
                ref={inputRef}
                type="file"
                className="hidden"
                accept={accept}
                onChange={handleChange}
            />

            <div className="flex flex-col items-center gap-3">
                <div className="p-4 bg-slate-800 rounded-full group-hover:bg-blue-600/20 group-hover:text-blue-400 transition-colors">
                    <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                </div>
                <div>
                    <h3 className="text-lg font-semibold text-slate-200">{label}</h3>
                    <p className="text-sm text-slate-500">Click or drag & drop file</p>
                </div>
                <div className="text-xs text-slate-600 mt-2 font-mono">
                    Supports {accept.replace(/\./g, '').toUpperCase()}
                </div>
            </div>
        </div>
    );
};
