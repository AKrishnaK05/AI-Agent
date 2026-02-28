import React from 'react';
import { motion } from 'framer-motion';

const ToolBubble = ({ id, content, type }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            animate={{ opacity: 1, y: -100, scale: 1 }}
            exit={{ opacity: 0, y: -200, scale: 0.5 }}
            transition={{ duration: 4, ease: "easeOut" }}
            className="absolute glass-panel p-4 max-w-[200px] z-40 shadow-2xl"
            style={{
                borderLeft: `4px solid ${type === 'success' ? 'var(--cyan)' : 'var(--purple)'}`
            }}
        >
            <div className="text-[10px] uppercase text-white/50 mb-1">Result Exported</div>
            <pre className="font-mono text-xs whitespace-pre-wrap text-cyan">
                {content}
            </pre>
        </motion.div>
    );
};

export default ToolBubble;
