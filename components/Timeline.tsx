import React, { useRef, MouseEvent } from 'react';
import { Subtitle } from '../types';

interface TimelineProps {
    videoRef: React.RefObject<HTMLVideoElement>;
    currentTime: number;
    duration: number;
    subtitles: Subtitle[];
    selectedSubtitle: Subtitle | null;
    onSelectSubtitle: (subtitle: Subtitle | null) => void;
}

const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};

const Timeline: React.FC<TimelineProps> = ({ videoRef, currentTime, duration, subtitles, selectedSubtitle, onSelectSubtitle }) => {
    const timelineRef = useRef<HTMLDivElement>(null);

    const handleTimelineClick = (e: MouseEvent<HTMLDivElement>) => {
        if (!timelineRef.current || !videoRef.current || !duration) return;
        
        // Deselect if clicking on the background, not on a subtitle clip
        if ((e.target as HTMLElement).classList.contains('timeline-bg')) {
             onSelectSubtitle(null);
        }

        const timelineRect = timelineRef.current.getBoundingClientRect();
        const clickPosition = e.clientX - timelineRect.left;
        const clickRatio = clickPosition / timelineRect.width;
        videoRef.current.currentTime = clickRatio * duration;
    };
    
    const playheadPosition = duration > 0 ? (currentTime / duration) * 100 : 0;

    return (
        <div className="flex-1 flex flex-col justify-end pt-2">
            <div 
                ref={timelineRef}
                className="w-full h-16 bg-gray-900 rounded-md cursor-pointer relative overflow-hidden"
                onClick={handleTimelineClick}
            >
                {/* Track Background */}
                <div className="absolute top-0 left-0 w-full h-full bg-gray-700/50 timeline-bg"></div>

                {/* Subtitle Clips */}
                {subtitles.map(sub => {
                    const left = duration > 0 ? (sub.start / duration) * 100 : 0;
                    const width = duration > 0 ? ((sub.end - sub.start) / duration) * 100 : 0;
                    if (width <= 0) return null;
                    const isSelected = selectedSubtitle?.id === sub.id;

                    return (
                        <div
                            key={sub.id}
                            className={`absolute top-1/2 -translate-y-1/2 h-10 border-l-2 border-r-2 rounded-sm flex items-center px-2 overflow-hidden transition-all duration-150 ease-in-out ${
                                isSelected 
                                ? 'bg-amber-500/80 border-amber-300 ring-2 ring-amber-300' 
                                : 'bg-cyan-500/70 border-cyan-300'
                            }`}
                            style={{ left: `${left}%`, width: `${width}%` }}
                            title={sub.text}
                            onClick={(e) => {
                                e.stopPropagation(); // Prevent timeline click from deselecting
                                onSelectSubtitle(sub);
                            }}
                        >
                            <span className="text-white text-xs whitespace-nowrap truncate pointer-events-none">{sub.text}</span>
                        </div>
                    );
                })}

                {/* Playhead */}
                <div 
                    className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-10 pointer-events-none"
                    style={{ left: `${playheadPosition}%` }}
                >
                  <div className="absolute -top-1 -left-1.5 w-4 h-4 bg-red-500 rounded-full"></div>
                </div>
            </div>
            <div className="flex justify-between text-xs text-gray-400 mt-1 px-1">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
            </div>
        </div>
    );
};

export default Timeline;