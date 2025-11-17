
import { Subtitle } from '../types';

const toSrtTime = (time: number): string => {
    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = Math.floor(time % 60);
    const milliseconds = Math.round((time - Math.floor(time)) * 1000);

    const pad = (num: number, size = 2) => num.toString().padStart(size, '0');
    
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)},${pad(milliseconds, 3)}`;
};

export const exportToSrt = (subtitles: Subtitle[], fileName: string) => {
    let srtContent = '';
    subtitles.forEach((subtitle, index) => {
        srtContent += `${index + 1}\n`;
        srtContent += `${toSrtTime(subtitle.start)} --> ${toSrtTime(subtitle.end)}\n`;
        srtContent += `${subtitle.text}\n\n`;
    });

    const blob = new Blob([srtContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
};
