import React from 'react';

const iconProps = {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round" as "round",
    strokeLinejoin: "round" as "round",
};

export const PlayIcon: React.FC = () => <svg {...iconProps} className="w-6 h-6"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>;
export const PauseIcon: React.FC = () => <svg {...iconProps} className="w-6 h-6"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>;
export const GenerateIcon: React.FC = () => <svg {...iconProps} className="w-5 h-5"><path d="M9.5 2.5 12 5l2.5-2.5"/><path d="m12 5 2.5 2.5"/><path d="M12 5 9.5 7.5"/><path d="M5 12a7 7 0 1 0 14 0 7 7 0 1 0-14 0z"/><path d="M12 22v-2"/><path d="M22 12h-2"/><path d="M12 2v2"/><path d="M2 12h2"/></svg>;
export const ExportIcon: React.FC = () => <svg {...iconProps} className="w-5 h-5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>;
export const RewindIcon: React.FC = () => <svg {...iconProps} className="w-5 h-5"><polygon points="11 19 2 12 11 5 11 19"></polygon><polygon points="22 19 13 12 22 5 22 19"></polygon></svg>;
export const FastForwardIcon: React.FC = () => <svg {...iconProps} className="w-5 h-5"><polygon points="13 19 22 12 13 5 13 19"></polygon><polygon points="2 19 11 12 2 5 2 19"></polygon></svg>;
export const LoadingIcon: React.FC = () => <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>;

export const CursorIcon: React.FC = () => <svg {...iconProps} className="w-6 h-6"><path d="m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/><path d="m13 13 6 6"/></svg>;
export const ScissorIcon: React.FC = () => <svg {...iconProps} className="w-6 h-6"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" x2="8.12" y1="4" y2="15.88"/><line x1="14.47" x2="20" y1="14.48" y2="20"/><line x1="8.12" x2="12" y1="8.12" y2="12"/></svg>;
export const TextIcon: React.FC = () => <svg {...iconProps} className="w-6 h-6"><path d="M17 6.1H7v11.8h10V6.1zM7 19.9v-14c0-.5.4-.9.9-.9h8.2c.5 0 .9.4.9.9v14c0 .5-.4.9-.9.9H7.9c-.5 0-.9-.4-.9-.9z"/><path d="M12 11.4V9h-1.5v2.4H8v1.5h2.5V15h1.5v-2.4H16v-1.5z"/></svg>;
export const MusicIcon: React.FC = () => <svg {...iconProps} className="w-6 h-6"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>;
export const FilterIcon: React.FC = () => <svg {...iconProps} className="w-6 h-6"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>;
export const VideoIcon: React.FC = () => <svg {...iconProps} className="w-8 h-8"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/></svg>;
export const UploadCloudIcon: React.FC = () => <svg {...iconProps} width="64" height="64" strokeWidth="1"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>;