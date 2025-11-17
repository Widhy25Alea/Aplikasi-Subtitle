import React, { forwardRef, useImperativeHandle, useRef, useEffect, useState } from 'react';
import { Subtitle } from '../types';
import { UploadCloudIcon } from './icons';

interface VideoPlayerProps {
    videoUrl: string | null;
    subtitles: Subtitle[];
    currentTime: number;
    setCurrentTime: (time: number) => void;
    setDuration: (duration: number) => void;
    isPlaying: boolean;
    setIsPlaying: (playing: boolean) => void;
    isDragging: boolean;
}

const VideoPlayer = forwardRef<HTMLVideoElement, VideoPlayerProps>(({
    videoUrl,
    subtitles,
    currentTime,
    setCurrentTime,
    setDuration,
    isPlaying,
    setIsPlaying,
    isDragging
}, ref) => {
    const internalVideoRef = useRef<HTMLVideoElement>(null);
    useImperativeHandle(ref, () => internalVideoRef.current as HTMLVideoElement);
    const [activeSubtitle, setActiveSubtitle] = useState<string>('');

    useEffect(() => {
        const video = internalVideoRef.current;
        if (!video) return;

        const handleTimeUpdate = () => setCurrentTime(video.currentTime);
        const handleDurationChange = () => {
             if (video.duration && isFinite(video.duration)) {
                setDuration(video.duration);
            }
        };
        const handlePlay = () => setIsPlaying(true);
        const handlePause = () => setIsPlaying(false);

        if (video.readyState > 0 && isFinite(video.duration)) {
            setDuration(video.duration);
        }

        video.addEventListener('timeupdate', handleTimeUpdate);
        video.addEventListener('durationchange', handleDurationChange);
        video.addEventListener('loadedmetadata', handleDurationChange);
        video.addEventListener('play', handlePlay);
        video.addEventListener('pause', handlePause);
        
        return () => {
            video.removeEventListener('timeupdate', handleTimeUpdate);
            video.removeEventListener('durationchange', handleDurationChange);
            video.removeEventListener('loadedmetadata', handleDurationChange);
            video.removeEventListener('play', handlePlay);
            video.removeEventListener('pause', handlePause);
        };
    }, [videoUrl, setCurrentTime, setDuration, setIsPlaying]);

    useEffect(() => {
        const currentSubtitle = subtitles.find(
            sub => currentTime >= sub.start && currentTime <= sub.end
        );
        setActiveSubtitle(currentSubtitle ? currentSubtitle.text : '');
    }, [currentTime, subtitles]);

    useEffect(() => {
        if(internalVideoRef.current) {
            if (isPlaying) {
                internalVideoRef.current.play().catch(console.error);
            } else {
                internalVideoRef.current.pause();
            }
        }
    }, [isPlaying]);


    if (!videoUrl) {
        return (
            <div className={`w-full h-full flex flex-col items-center justify-center text-gray-500 border-2 border-dashed  rounded-lg transition-colors duration-200 ${isDragging ? 'border-cyan-400 bg-gray-800/50' : 'border-gray-600'}`}>
                 <UploadCloudIcon />
                <p className="mt-4 text-lg font-semibold">Seret & lepas video di sini</p>
                <p className="text-sm">atau klik "Unggah Video" untuk memilih file</p>
            </div>
        );
    }

    return (
        <div className="w-full h-full relative">
            <video
                ref={internalVideoRef}
                src={videoUrl}
                className="w-full h-full object-contain"
                onLoadedMetadata={() => {
                    if (internalVideoRef.current && isFinite(internalVideoRef.current.duration)) {
                        setDuration(internalVideoRef.current.duration);
                    }
                }}
                onClick={() => setIsPlaying(!isPlaying)}
            />
            {activeSubtitle && (
                 <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full px-4 text-center pointer-events-none">
                    <p className="inline-block bg-black/60 text-white text-2xl md:text-3xl lg:text-4xl font-semibold px-4 py-2 rounded-lg" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.8)'}}>
                        {activeSubtitle}
                    </p>
                </div>
            )}
        </div>
    );
});

export default VideoPlayer;