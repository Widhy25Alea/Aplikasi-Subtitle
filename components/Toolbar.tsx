import React from 'react';
import { CursorIcon, ScissorIcon, TextIcon, MusicIcon, FilterIcon } from './icons';
import { Tool } from '../types';

const ToolButton: React.FC<{ children: React.ReactNode; title: string; active?: boolean; onClick: () => void; }> = ({ children, title, active, onClick }) => (
    <button
        title={title}
        onClick={onClick}
        className={`p-3 rounded-lg transition-colors duration-200 ${active ? 'bg-cyan-500 text-white' : 'hover:bg-gray-700 text-gray-400'}`}
    >
        {children}
    </button>
);

interface ToolbarProps {
    activeTool: Tool;
    onSelectTool: (tool: Tool) => void;
}

const Toolbar: React.FC<ToolbarProps> = ({ activeTool, onSelectTool }) => {
    return (
        <div className="w-16 bg-gray-800 border-r border-gray-700 flex flex-col items-center py-4 gap-4">
            <ToolButton title="Select Tool" active={activeTool === 'select'} onClick={() => onSelectTool('select')}>
                <CursorIcon />
            </ToolButton>
            <ToolButton title="Cut Tool" active={activeTool === 'cut'} onClick={() => onSelectTool('cut')}>
                <ScissorIcon />
            </ToolButton>
            <ToolButton title="Text Tool" active={activeTool === 'text'} onClick={() => onSelectTool('text')}>
                <TextIcon />
            </ToolButton>
            <ToolButton title="Audio Tool" active={activeTool === 'audio'} onClick={() => onSelectTool('audio')}>
                <MusicIcon />
            </ToolButton>
            <ToolButton title="Effects & Filters" active={activeTool === 'filter'} onClick={() => onSelectTool('filter')}>
                <FilterIcon />
            </ToolButton>
        </div>
    );
};

export default Toolbar;