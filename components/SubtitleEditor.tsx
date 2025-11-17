import React, { useState, useEffect } from 'react';
import { Subtitle } from '../types';

interface SubtitleEditorProps {
    subtitle: Subtitle | null;
    onUpdate: (updatedSubtitle: Subtitle) => void;
}

const SubtitleEditor: React.FC<SubtitleEditorProps> = ({ subtitle, onUpdate }) => {
    const [text, setText] = useState('');

    useEffect(() => {
        if (subtitle) {
            setText(subtitle.text);
        }
    }, [subtitle]);

    const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const newText = e.target.value;
        setText(newText);
        if (subtitle) {
            onUpdate({ ...subtitle, text: newText });
        }
    };
    
    if (!subtitle) {
        return (
             <div>
                <h2 className="text-lg font-semibold text-gray-300 border-b border-gray-600 pb-2 mb-2">Editor Subtitle</h2>
                <div className="text-sm text-gray-500 text-center py-8">
                    <p>Pilih sebuah klip subtitle di timeline untuk mulai mengedit.</p>
                </div>
            </div>
        )
    }

    return (
        <div>
            <h2 className="text-lg font-semibold text-gray-300 border-b border-gray-600 pb-2 mb-2">Editor Subtitle</h2>
            <div className="flex flex-col gap-3">
                <textarea
                    value={text}
                    onChange={handleTextChange}
                    className="w-full h-32 bg-gray-900 border border-gray-600 rounded-md p-2 text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors"
                    placeholder="Teks subtitle..."
                />
                <div className="flex gap-4 text-sm">
                   <div className="flex-1">
                        <label htmlFor="start-time" className="block text-gray-400 mb-1">Waktu Mulai</label>
                         <input
                            type="text"
                            id="start-time"
                            readOnly
                            value={subtitle.start.toFixed(2)}
                            className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 text-gray-300 cursor-not-allowed"
                        />
                   </div>
                   <div className="flex-1">
                        <label htmlFor="end-time" className="block text-gray-400 mb-1">Waktu Selesai</label>
                        <input
                            type="text"
                            id="end-time"
                            readOnly
                            value={subtitle.end.toFixed(2)}
                            className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 text-gray-300 cursor-not-allowed"
                        />
                   </div>
                </div>
            </div>
        </div>
    );
};

export default SubtitleEditor;
