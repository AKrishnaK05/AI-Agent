import React from 'react';
import { motion } from 'framer-motion';

const CentralOrb = ({ isThinking }) => {
    return (
        <div className="relative flex items-center justify-center" style={{ width: '200px', height: '200px' }}>
            {/* Outer Pulse */}
            <motion.div
                className="absolute rounded-full"
                style={{
                    width: '100%',
                    height: '100%',
                    border: '2px solid var(--cyan)',
                    opacity: 0.3,
                }}
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.1, 0.3],
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />

            {/* Core Orb */}
            <motion.div
                className="relative rounded-full z-10 overflow-hidden"
                style={{
                    width: '120px',
                    height: '120px',
                    background: 'radial-gradient(circle at 30% 30%, var(--cyan) 0%, #008f82 100%)',
                    boxShadow: '0 0 50px var(--cyan)',
                }}
                animate={isThinking ? {
                    scale: [1, 1.1, 1],
                    boxShadow: ['0 0 30px var(--cyan)', '0 0 60px var(--cyan)', '0 0 30px var(--cyan)'],
                } : {}}
                transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            >
                {/* Inner Glare */}
                <div className="absolute top-1/4 left-1/4 w-1/3 h-1/3 bg-white opacity-20 rounded-full blur-md" />
            </motion.div>

            {/* Orbital Rings (Visual only) */}
            <div className="absolute w-[400px] h-[400px] border border-white/5 rounded-full pointer-events-none" />
            <div className="absolute w-[550px] h-[550px] border border-white/5 rounded-full pointer-events-none" />
        </div>
    );
};

export default CentralOrb;
