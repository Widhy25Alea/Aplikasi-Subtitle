
import React from 'react';
import { PlayIcon, PauseIcon, GenerateIcon, ExportIcon, RewindIcon, FastForwardIcon, LoadingIcon } from './icons';

interface ControlsProps {
    videoRef: React.RefObject<HTMLVideoElement>;
    isPlaying: boolean;
    setIsPlaying: (playing: boolean) => void;
    onGenerate: () => void;
    onExport: () => void;
    hasVideo: boolean;
    hasSubtitles: boolean;
    isLoading: boolean;
}

const Controls: React.FC<ControlsProps> = ({ videoRef, isPlaying, setIsPlaying, onGenerate, onExport, hasVideo, hasSubtitles, isLoading }) => {
    
    const handlePlayPause = () => {
        if (hasVideo) {
            setIsPlaying(!isPlaying);
        }
    };
    
    const handleSeek = (amount: number) => {
        if (videoRef.current) {
            videoRef.current.currentTime += amount;
        }
    }

    return (
        <div className="flex items-center justify-center gap-4 py-2">
            <button 
                onClick={() => handleSeek(-5)}
                disabled={!hasVideo}
                className="p-2 rounded-full bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                title="Rewind 5s"
            >
                <RewindIcon />
            </button>
            <button
                onClick={handlePlayPause}
                disabled={!hasVideo}
                className="p-3 rounded-full bg-cyan-500 hover:bg-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed transition-transform transform active:scale-95"
                title={isPlaying ? 'Pause' : 'Play'}
            >
                {isPlaying ? <PauseIcon /> : <PlayIcon />}
            </button>
            <button 
                onClick={() => handleSeek(5)}
                disabled={!hasVideo}
                className="p-2 rounded-full bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                title="Forward 5s"
            >
                <FastForwardIcon />
            </button>

            <div className="w-px h-8 bg-gray-600 mx-4"></div>
            
            <button
                onClick={onGenerate}
                disabled={!hasVideo || isLoading}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900/50 disabled:cursor-wait text-white font-semibold py-2 px-4 rounded-md transition-colors"
                title="Generate subtitles with AI"
            >
                {isLoading ? <LoadingIcon /> : <GenerateIcon />}
                <span>Generate Subtitles</span>
            </button>

            <button
                onClick={onExport}
                disabled={!hasSubtitles}
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-900/50 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-md transition-colors"
                title="Export subtitles as .srt file"
            >
                <ExportIcon />
                <span>Export SRT</span>
            </button>
        </div>
    );
};

export default Controls;
