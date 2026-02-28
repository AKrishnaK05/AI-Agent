import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SatelliteNode = ({ id, icon: Icon, label, description, orbitRadius, orbitDuration, isCalling, delay = 0 }) => {
    const [isHovered, setIsHovered] = React.useState(false);

    return (
        <div className="absolute top-1/2 left-1/2" style={{ transform: 'translate(-50%, -50%)' }}>
            <motion.div
                style={{ width: orbitRadius * 2, height: orbitRadius * 2 }}
                className="rounded-full flex items-center justify-center pointer-events-none"
                animate={{ rotate: 360 }}
                transition={{ duration: orbitDuration, repeat: Infinity, ease: "linear", delay }}
            >
                <motion.div
                    className="relative pointer-events-auto cursor-pointer"
                    style={{ width: '50px', height: '50px' }}
                    animate={isCalling ? {
                        x: -orbitRadius + 40, // Move towards center
                        scale: 1.2,
                        rotate: -360 // Counter-rotate to stay upright
                    } : {
                        x: -orbitRadius,
                        rotate: -360 // Counter-rotate to stay upright
                    }}
                    transition={isCalling ? {
                        duration: 0.5,
                        type: "spring",
                        bounce: 0.5
                    } : {
                        duration: 0
                    }}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    {/* Node Visual */}
                    <div className={`w-full h-full rounded-xl flex items-center justify-center glass-panel shadow-lg ${isHovered ? 'border-cyan-400 border-2' : ''}`}>
                        <Icon size={24} className={isHovered ? 'text-cyan-400' : 'text-white/70'} />
                    </div>

                    {/* Tooltip */}
                    <AnimatePresence>
                        {isHovered && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                className="absolute top-full left-1/2 -translate-x-1/2 mt-4 glass-panel p-2 min-w-[120px] text-center z-50 pointer-events-none"
                            >
                                <div className="text-cyan font-bold text-xs">{label}</div>
                                <div className="text-[10px] text-white/60">{description}</div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Glowing Aura on Hover */}
                    {isHovered && (
                        <motion.div
                            layoutId={`glow-${id}`}
                            className="absolute inset-0 rounded-xl bg-cyan/20 blur-md -z-10"
                        />
                    )}
                </motion.div>
            </motion.div>
        </div>
    );
};

export default SatelliteNode;
