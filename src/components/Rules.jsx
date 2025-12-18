import React from 'react';
import { motion } from 'framer-motion';

const Rules = ({ onClose }) => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
            onClick={onClose}
        >
            <div className="bg-black border border-gray-700 p-8 max-w-2xl text-center font-gothic text-gray-300" onClick={e => e.stopPropagation()}>
                <h2 className="text-4xl mb-6 border-b border-gray-700 pb-4">How to Use It</h2>
                <ul className="text-left space-y-4 text-lg">
                    <li>1. The human whose name is written in this note shall die.</li>
                    <li>2. This note will not take effect unless the writer has the person's face in their mind when writing his/her name.</li>
                    <li>3. If the cause of death is written within 10 seconds of writing the person's name, it will happen.</li>
                    <li>4. If the cause of death is not specified, the person will simply die of a heart attack.</li>
                    <li>5. After writing the cause of death, details of the death should be written in the next 10 seconds.</li>
                </ul>
                <button
                    onClick={onClose}
                    className="mt-8 px-6 py-2 border border-gray-600 hover:bg-gray-800 transition-colors"
                >
                    I Understand
                </button>
            </div>
        </motion.div>
    );
};

export default Rules;
