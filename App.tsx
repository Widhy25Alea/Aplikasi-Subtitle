import React, { useState, useRef, useCallback, useEffect, DragEvent } from 'react';
import { Subtitle, Tool } from './types';
import { generateSubtitles } from './services/geminiService';
import { exportToSrt } from './utils/srtUtils';
import VideoPlayer from './components/VideoPlayer';
import Timeline from './components/Timeline';
import Controls from './components/Controls';
import Toolbar from './components/Toolbar';
import MediaBin from './components/MediaBin';
import SubtitleEditor from './components/SubtitleEditor';
import { LoadingIcon } from './components/icons';

const App: React.FC = () => {
    const [videoFile, setVideoFile] = useState<File | null>(null);
    const [videoUrl, setVideoUrl] = useState<string | null>(null);
    const [subtitles, setSubtitles] = useState<Subtitle[]>([]);
    const [selectedSubtitle, setSelectedSubtitle] = useState<Subtitle | null>(null);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [activeTool, setActiveTool] = useState<Tool>('select');
    const [isDragging, setIsDragging] = useState(false);

    const videoRef = useRef<HTMLVideoElement>(null);

    const processFile = (file: File) => {
        if (file && file.type.startsWith('video/')) {
            setVideoFile(file);
            setVideoUrl(URL.createObjectURL(file));
            setSubtitles([]);
            setSelectedSubtitle(null);
            setCurrentTime(0);
            setIsPlaying(false);
            setError(null);
        } else {
            setError("Tipe file tidak valid. Silakan unggah file video.");
        }
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            processFile(file);
        }
    };

    const handleDrop = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
        setIsDragging(false);
        const file = event.dataTransfer.files?.[0];
        if (file) {
            processFile(file);
        }
    };

    const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
    };
    
    const handleDragEnter = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
        setIsDragging(false);
    };

    const handleGenerateSubtitles = useCallback(async () => {
        if (!videoFile) {
            setError('Silakan unggah video terlebih dahulu.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setSubtitles([]);
        setSelectedSubtitle(null);
        try {
            const generatedJsonString = await generateSubtitles(videoFile);
            
            const cleanedJsonString = generatedJsonString.replace(/^```json\s*|```$/g, '').trim();

            if (!cleanedJsonString) {
                throw new Error("Respons dari AI kosong.");
            }

            const rawSubtitles = JSON.parse(cleanedJsonString);

            if (!Array.isArray(rawSubtitles)) {
                throw new Error("Format subtitle tidak valid: Respons AI bukanlah sebuah array.");
            }
            
            if (rawSubtitles.length === 0) {
                setError("AI tidak dapat mendeteksi ucapan apa pun di dalam video.");
                setIsLoading(false);
                return;
            }

            const newSubtitles: Subtitle[] = rawSubtitles.map((sub: any, index: number) => {
                const start = parseFloat(sub.start);
                const end = parseFloat(sub.end);

                if (typeof sub.text !== 'string' || sub.text.trim() === '' || isNaN(start) || isNaN(end) || start < 0 || end <= start) {
                    console.warn('Melewatkan objek subtitle yang tidak valid:', sub);
                    return null;
                }
                
                return {
                    id: index,
                    start: start,
                    end: end,
                    text: sub.text.trim(),
                };
            }).filter((sub): sub is Subtitle => sub !== null);

            if (newSubtitles.length === 0 && rawSubtitles.length > 0) {
                throw new Error("Data subtitle yang diterima dari AI tidak dapat diproses. Coba lagi.");
            }
            
            setSubtitles(newSubtitles);

        } catch (e) {
            console.error(e);
            let errorMessage = 'Gagal membuat subtitle. Silakan coba lagi.';
            if (e instanceof SyntaxError) {
                errorMessage = 'Gagal mem-parsing respons dari AI. Format tidak valid.';
            } else if (e instanceof Error) {
                errorMessage = e.message;
            }
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    }, [videoFile]);

    const handleExportSrt = () => {
        if (subtitles.length === 0) {
            setError('Tidak ada subtitle untuk diekspor. Silakan buat terlebih dahulu.');
            return;
        }
        const fileName = videoFile ? `${videoFile.name.split('.')[0]}.srt` : 'subtitles.srt';
        exportToSrt(subtitles, fileName);
    };
    
    const handleSubtitleUpdate = (updatedSubtitle: Subtitle) => {
        setSubtitles(prevSubtitles => 
            prevSubtitles.map(sub => 
                sub.id === updatedSubtitle.id ? updatedSubtitle : sub
            )
        );
    };

    useEffect(() => {
      return () => {
        if (videoUrl) {
          URL.revokeObjectURL(videoUrl);
        }
      };
    }, [videoUrl]);

    return (
        <div className="flex flex-col h-screen bg-gray-900 text-gray-200 font-sans">
            <header className="bg-gray-800 border-b border-gray-700 p-2 flex items-center justify-between z-20">
                <div className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4 12H2"/><path d="M10 12H8"/><path d="M16 12h-2"/><path d="M22 12h-2"/><path d="m5 17 3-3"/><path d="m16 7 3 3"/></svg>
                    <h1 className="text-xl font-bold">AI Video Editor</h1>
                </div>
                 <label htmlFor="file-upload" className="cursor-pointer bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded-md transition-colors duration-200">
                    Unggah Video
                </label>
                <input id="file-upload" type="file" accept="video/*" className="hidden" onChange={handleFileChange} />
            </header>

            <main className="flex flex-1 overflow-hidden">
                <Toolbar activeTool={activeTool} onSelectTool={setActiveTool} />
                <div 
                    className="flex-1 flex flex-col p-4 gap-4 overflow-hidden"
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragEnter={handleDragEnter}
                    onDragLeave={handleDragLeave}
                >
                    <div className="flex-1 bg-black rounded-lg flex items-center justify-center relative overflow-hidden shadow-lg border border-gray-700">
                        <VideoPlayer
                            ref={videoRef}
                            videoUrl={videoUrl}
                            subtitles={subtitles}
                            currentTime={currentTime}
                            setCurrentTime={setCurrentTime}
                            setDuration={setDuration}
                            isPlaying={isPlaying}
                            setIsPlaying={setIsPlaying}
                            isDragging={isDragging}
                        />
                    </div>
                    <div className="h-48 flex flex-col bg-gray-800 rounded-lg p-3 shadow-inner border border-gray-700">
                        <Controls
                            videoRef={videoRef}
                            isPlaying={isPlaying}
                            setIsPlaying={setIsPlaying}
                            onGenerate={handleGenerateSubtitles}
                            onExport={handleExportSrt}
                            hasVideo={!!videoFile}
                            hasSubtitles={subtitles.length > 0}
                            isLoading={isLoading}
                        />
                        <Timeline
                            videoRef={videoRef}
                            currentTime={currentTime}
                            duration={duration}
                            subtitles={subtitles}
                            selectedSubtitle={selectedSubtitle}
                            onSelectSubtitle={setSelectedSubtitle}
                        />
                    </div>
                </div>
                <div className="w-80 bg-gray-800 border-l border-gray-700 p-4 overflow-y-auto flex flex-col gap-4">
                    <MediaBin videoFile={videoFile} />
                    <SubtitleEditor 
                        subtitle={selectedSubtitle}
                        onUpdate={handleSubtitleUpdate}
                    />
                    {error && (
                        <div className="bg-red-800/50 border border-red-600 text-red-200 p-3 rounded-md text-sm">
                            <p className="font-semibold">Kesalahan</p>
                            <p>{error}</p>
                        </div>
                    )}
                    {isLoading && (
                       <div className="flex items-center gap-2 text-cyan-300">
                           <LoadingIcon />
                           <span>Membuat subtitle... Ini mungkin perlu waktu.</span>
                       </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default App;