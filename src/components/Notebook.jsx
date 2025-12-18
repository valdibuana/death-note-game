import React, { useState, useEffect, useRef } from 'react';
import Entry from './Entry';
import useSound from 'use-sound';

// Placeholder for sound (we'd need actual files, but for now we'll handle logic)
// In a real scenario, we'd import sounds. For this demo, we'll assume they exist or fail gracefully.

const Notebook = ({ entries, onAddEntry }) => {
    const [name, setName] = useState('');
    const [cause, setCause] = useState('');
    const [showTypingStroke, setShowTypingStroke] = useState(false);
    const [showPencil, setShowPencil] = useState(false);
    const [pencilPosition, setPencilPosition] = useState({ x: 0, y: 0 });
    const inputRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim()) return;

        onAddEntry({ name, cause: cause || 'Heart Attack' });
        setName('');
        setCause('');
        setShowPencil(false);
        // Play writing sound here if available
    };

    const handleTyping = (e, setter) => {
        setter(e.target.value);

        // Trigger stroke effect on typing
        setShowTypingStroke(true);
        setTimeout(() => setShowTypingStroke(false), 400);

        // Show and position pencil
        setShowPencil(true);

        // Get cursor position
        const input = e.target;
        const rect = input.getBoundingClientRect();

        // Create temporary span to measure text width
        const span = document.createElement('span');
        span.style.font = window.getComputedStyle(input).font;
        span.style.visibility = 'hidden';
        span.style.position = 'absolute';
        span.textContent = input.value;
        document.body.appendChild(span);
        const textWidth = span.offsetWidth;
        document.body.removeChild(span);

        // Position pencil at cursor (adjusted for hand image)
        setPencilPosition({
            x: rect.left + textWidth - 50, // Offset for hand image tip
            y: rect.top - 150 // Offset to place hand above text
        });

        // Hide pencil after a delay
        setTimeout(() => setShowPencil(false), 500);
    };

    return (
        <div className="w-full max-w-3xl mx-auto h-screen flex flex-col pt-10 px-4 md:px-0 relative">
            {/* Animated Pencil */}
            {showPencil && (
                <div
                    className="typing-pencil active"
                    style={{
                        position: 'fixed',
                        left: `${pencilPosition.x}px`,
                        top: `${pencilPosition.y}px`
                    }}
                />
            )}

            <div className={`flex-grow bg-black notebook-page p-8 overflow-y-auto custom-scrollbar relative shadow-[0_0_50px_rgba(0,0,0,0.8)] border-l-2 border-gray-800 ${showTypingStroke ? 'typing-stroke-effect' : ''}`}>

                {/* Entries */}
                <div className="space-y-2 relative z-10">
                    {entries.map((entry) => (
                        <Entry key={entry.id} {...entry} />
                    ))}
                </div>

                {/* Input Area - styled to look like part of the page */}
                <form onSubmit={handleSubmit} className="mt-4 border-b-2 border-gray-400 pb-1 flex flex-col md:flex-row gap-4 relative z-10">
                    <input
                        ref={inputRef}
                        type="text"
                        value={name}
                        onChange={(e) => handleTyping(e, setName)}
                        placeholder="Name..."
                        className="bg-transparent font-handwriting text-3xl text-black placeholder-gray-400 focus:outline-none flex-grow pen-cursor"
                        autoFocus
                        autoComplete="off"
                    />
                    <input
                        type="text"
                        value={cause}
                        onChange={(e) => handleTyping(e, setCause)}
                        placeholder="Cause (optional)..."
                        className="bg-transparent font-handwriting text-2xl text-gray-700 placeholder-gray-500 focus:outline-none md:w-1/3 pen-cursor"
                        autoComplete="off"
                    />
                    <button type="submit" className="hidden">Write</button>
                </form>
            </div>

            <div className="text-center py-4 text-gray-700 font-gothic text-sm tracking-widest">
                DEATH NOTE
            </div>
        </div>
    );
};

export default Notebook;
