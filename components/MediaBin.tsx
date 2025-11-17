import React, { useState, useEffect } from 'react';
import { VideoIcon } from './icons';

interface MediaBinProps {
    videoFile: File | null;
}

const MediaBin: React.FC<MediaBinProps> = ({ videoFile }) => {
    const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
    const [videoInfo, setVideoInfo] = useState<{ duration: string, size: string } | null>(null);

    useEffect(() => {
        if (videoFile) {
            const video = document.createElement('video');
            const url = URL.createObjectURL(videoFile);
            video.src = url;
            video.preload = 'metadata';

            video.onloadedmetadata = () => {
                video.currentTime = 1; // Seek to 1s to capture a frame
            };

            video.onseeked = () => {
                const canvas = document.createElement('canvas');
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;
                const ctx = canvas.getContext('2d');
                if(ctx){
                    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                    setThumbnailUrl(canvas.toDataURL());
                }
                const duration = video.duration;
                const minutes = Math.floor(duration / 60);
                const seconds = Math.floor(duration % 60);

                setVideoInfo({
                    duration: `${minutes}:${seconds.toString().padStart(2, '0')}`,
                    size: `${(videoFile.size / 1024 / 1024).toFixed(2)} MB`
                });

                URL.revokeObjectURL(url);
            };

        } else {
            setThumbnailUrl(null);
            setVideoInfo(null);
        }
        
        return () => {
            if (thumbnailUrl) {
                URL.revokeObjectURL(thumbnailUrl);
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [videoFile]);

    return (
        <div>
            <h2 className="text-lg font-semibold text-gray-300 border-b border-gray-600 pb-2 mb-2">Panel Media</h2>
            {videoFile ? (
                <div className="bg-gray-700/50 rounded-lg p-2 flex items-start gap-3 cursor-pointer border-2 border-cyan-500 shadow-md">
                    <div className="w-24 h-16 bg-black rounded-md flex-shrink-0">
                        {thumbnailUrl ? (
                            <img src={thumbnailUrl} alt={videoFile.name} className="w-full h-full object-cover rounded-md" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-500"><VideoIcon /></div>
                        )}
                    </div>
                    <div className="overflow-hidden">
                        <p className="text-sm font-medium text-white truncate" title={videoFile.name}>{videoFile.name}</p>
                        {videoInfo && <p className="text-xs text-gray-400">{videoInfo.duration} | {videoInfo.size}</p>}
                    </div>
                </div>
            ) : (
                <p className="text-sm text-gray-500">Tidak ada file media.</p>
            )}
        </div>
    );
};

export default MediaBin;