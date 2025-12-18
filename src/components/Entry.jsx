import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Entry = ({ name, cause, time, isDead }) => {
    const [displayedName, setDisplayedName] = useState('');
    const [displayedCause, setDisplayedCause] = useState('');
    const [isWriting, setIsWriting] = useState(true);
    const [showStroke, setShowStroke] = useState(false);
    const [showDeath, setShowDeath] = useState(false);

    useEffect(() => {
        let nameIndex = 0;
        let causeIndex = 0;

        const nameInterval = setInterval(() => {
            if (nameIndex <= name.length) {
                setDisplayedName(name.slice(0, nameIndex));
                // Trigger stroke effect
                setShowStroke(true);
                setTimeout(() => setShowStroke(false), 600);
                nameIndex++;
            } else {
                clearInterval(nameInterval);
                // Start cause animation after name is done
                const causeInterval = setInterval(() => {
                    if (causeIndex <= cause.length) {
                        setDisplayedCause(cause.slice(0, causeIndex));
                        // Trigger stroke effect
                        setShowStroke(true);
                        setTimeout(() => setShowStroke(false), 600);
                        causeIndex++;
                    } else {
                        clearInterval(causeInterval);
                        setIsWriting(false);
                    }
                }, 50);
            }
        }, 80);

        return () => clearInterval(nameInterval);
    }, [name, cause]);

    // Show DEATH text when entry becomes dead
    useEffect(() => {
        if (isDead && !showDeath) {
            setShowDeath(true);
            // Hide DEATH text after 2 seconds
            setTimeout(() => setShowDeath(false), 2000);
        }
    }, [isDead]);

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={`entry-row font-handwriting text-3xl mb-4 border-b-2 border-gray-300 pb-1 flex justify-between items-center relative ${isDead ? 'text-red-600 entry-dead' : 'text-black'} ${showStroke ? 'stroke-effect' : ''}`}
        >
            {/* DEATH text with sword slash effect */}
            {showDeath && (
                <>
                    <div className="slash-flash" />
                    <div className="sword-slash" />
                    <div className="death-text">DEATH</div>
                </>
            )}

            <span className="ink-effect relative">
                {displayedName}
                {isWriting && displayedName.length < name.length && (
                    <span className="animate-pulse">|</span>
                )}
            </span>
            <span className="text-xl text-gray-600 ink-effect">
                {displayedCause} {displayedCause && '- ' + time}
            </span>
        </motion.div>
    );
};

export default Entry;
