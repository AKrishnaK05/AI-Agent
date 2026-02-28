import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Cloud, Calculator, Send, Cpu, AlertTriangle, Monitor } from 'lucide-react';
import StarField from './components/StarField';
import CentralOrb from './components/CentralOrb';
import SatelliteNode from './components/SatelliteNode';
import ToolBubble from './components/ToolBubble';

const TOOLS = [
    { id: 'search', icon: Search, label: 'WEB SEARCH', description: 'Search the galactic web', keywords: ['search', 'find', 'lookup'] },
    { id: 'weather', icon: Cloud, label: 'WEATHER', description: 'Atmos-readings for sectors', keywords: ['weather', 'temperature', 'climate', 'forecast'] },
    { id: 'calc', icon: Calculator, label: 'MATH CORE', description: 'Recursive math processing', keywords: ['calculate', 'math', 'plus', 'minus', 'times', 'divided', 'sum'] },
];

function App() {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isThinking, setIsThinking] = useState(false);
    const [modelName, setModelName] = useState('llama3.2');
    const [isEditingModel, setIsEditingModel] = useState(false);
    const [activeTool, setActiveTool] = useState(null);
    const [bubbles, setBubbles] = useState([]);
    const [ollamaError, setOllamaError] = useState(null);
    const [availableModels, setAvailableModels] = useState([]);
    const [isPrototypeMode, setIsPrototypeMode] = useState(false);
    const scrollRef = useRef(null);

    // Auto-scroll chat
    useEffect(() => {
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }, [messages]);

    // Check Ollama connectivity on mount
    useEffect(() => {
        checkOllama();
    }, []);

    const checkOllama = async () => {
        try {
            const res = await fetch('http://localhost:11434/api/tags');
            if (res.ok) {
                const data = await res.json();
                const names = data.models.map(m => m.name);
                setAvailableModels(names);
                setOllamaError(null);

                // If current model not in list, pick the first one
                if (names.length > 0 && !names.includes(modelName)) {
                    setModelName(names[0]);
                }
            }
        } catch (err) {
            setOllamaError('Ollama offline. Run `ollama serve` to connect AI core.');
            setIsPrototypeMode(true); // Fallback to prototype mode if offline
        }
    };

    const mockToolExecution = (toolId, query) => {
        if (toolId === 'search') return `Search results for "${query}": Found 3 relevant nodes in sector 7G.`;
        if (toolId === 'weather') return `Weather in current sector: 45°K, Heavy asteroid shower expected.`;
        if (toolId === 'calc') return `Calculation resolved: 42.00000001 (Refining precision...)`;
        return "Operation completed with status 200.";
    };

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim() || isThinking) return;

        const userMessage = input;
        setInput('');
        setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
        setIsThinking(true);
        setOllamaError(null);

        try {
            let aiResponse = "";

            if (isPrototypeMode) {
                // Mock response logic for visual demonstration
                await new Promise(r => setTimeout(r, 1500));
                const lowerMsg = userMessage.toLowerCase();
                if (lowerMsg.includes('weather')) aiResponse = "Calculating atmospheric data for the sector. I will check the weather sensors.";
                else if (lowerMsg.includes('calculate') || lowerMsg.includes('math') || userMessage.match(/\d/)) aiResponse = "Engaging math core to solve the expression.";
                else if (lowerMsg.includes('search')) aiResponse = "Scanning the deep web for relevant data nodes.";
                else aiResponse = "I have processed your command. How else can I assist with the swarm today?";
            } else {
                const response = await fetch("http://localhost:11434/api/chat", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        model: modelName,
                        messages: [{ role: "user", content: userMessage }],
                        stream: false
                    })
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error || `Ollama Error ${response.status}`);
                }

                aiResponse = data.message.content;
            }

            // Detect Tool Calls
            let detectedTool = TOOLS.find(t =>
                t.keywords.some(kw => aiResponse.toLowerCase().includes(kw)) ||
                t.keywords.some(kw => userMessage.toLowerCase().includes(kw))
            );

            if (detectedTool) {
                setActiveTool(detectedTool.id);

                // Wait for animation
                await new Promise(r => setTimeout(r, 1000));

                const result = mockToolExecution(detectedTool.id, userMessage);

                // Add floating bubble
                const bubbleId = Date.now();
                setBubbles(prev => [...prev, { id: bubbleId, content: result, type: 'success' }]);
                setTimeout(() => setBubbles(prev => prev.filter(b => b.id !== bubbleId)), 4000);

                // Step 2: Send tool result back for final synthesis
                const finalRes = await fetch("http://localhost:11434/api/chat", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        model: modelName,
                        messages: [
                            { role: "user", content: userMessage },
                            { role: "assistant", content: `I will use ${detectedTool.label} to help you.` },
                            { role: "user", content: `Tool result: ${result}` }
                        ],
                        stream: false
                    })
                });

                const finalData = await finalRes.json();
                setMessages(prev => [...prev, { role: 'assistant', content: finalData.message.content }]);
            } else {
                setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
            }
        } catch (err) {
            setOllamaError('Link Severed: ' + err.message);
        } finally {
            setIsThinking(false);
            setActiveTool(null);
        }
    };

    return (
        <div className="relative w-full h-full flex flex-col items-center justify-center p-8 overflow-hidden">
            <StarField />

            {/* HUD: Top Bar */}
            <div className="absolute top-6 left-6 right-6 flex justify-between items-start pointer-events-none">
                <div className="hud-text flex items-center gap-2">
                    <Cpu size={16} className="animate-pulse" />
                    <span>ANTIGRAVITY v1.0.4 // SYSTEM STABLE</span>
                </div>

                <div className="pointer-events-auto flex flex-col items-end gap-2">
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setIsPrototypeMode(!isPrototypeMode)}
                            className={`text-[10px] px-2 py-1 rounded border transition-all ${isPrototypeMode ? 'bg-purple/20 border-purple text-purple' : 'bg-white/5 border-white/10 text-white/40'}`}
                        >
                            {isPrototypeMode ? 'PROTOTYPE MODE: ON' : 'PROTOTYPE MODE: OFF'}
                        </button>
                    </div>
                    <div>
                        <div className="flex items-center gap-2 text-[10px] text-white/40 mb-1">
                            <Monitor size={12} /> ACTIVE MODEL
                        </div>
                        {isEditingModel ? (
                            <div className="relative">
                                <input
                                    autoFocus
                                    className="bg-transparent border-b border-cyan text-cyan font-mono outline-none text-right"
                                    value={modelName}
                                    onChange={(e) => setModelName(e.target.value)}
                                    onBlur={() => setIsEditingModel(false)}
                                    onKeyDown={(e) => e.key === 'Enter' && setIsEditingModel(false)}
                                />
                                {availableModels.length > 0 && (
                                    <div className="absolute top-full right-0 mt-1 glass-panel p-1 z-50 text-[10px] text-white/60">
                                        Suggest: {availableModels.slice(0, 3).join(', ')}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <button
                                onClick={() => setIsEditingModel(true)}
                                className="text-cyan font-mono hover:text-white transition-colors"
                            >
                                {modelName}
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Central Interactive Zone */}
            <div className="relative mb-24">
                <CentralOrb isThinking={isThinking} />

                {TOOLS.map((tool, idx) => (
                    <SatelliteNode
                        key={tool.id}
                        {...tool}
                        orbitRadius={200 + idx * 75}
                        orbitDuration={25 + idx * 10}
                        delay={idx * 5}
                        isCalling={activeTool === tool.id}
                    />
                ))}

                <AnimatePresence>
                    {bubbles.map(b => (
                        <div key={b.id} className="absolute top-0 left-0">
                            <ToolBubble {...b} />
                        </div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Chat HUD */}
            <div className="absolute bottom-8 w-full max-w-2xl px-4 flex flex-col items-center gap-4">
                {ollamaError && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="w-full glass-panel border-red-500/50 p-3 flex gap-3 items-center text-red-400 text-xs"
                    >
                        <AlertTriangle size={16} />
                        <span>{ollamaError}</span>
                    </motion.div>
                )}

                {/* Messages List */}
                <div
                    ref={scrollRef}
                    className="w-full h-48 overflow-y-auto space-y-4 mb-2 pr-4 scrollbar-hide"
                    style={{ scrollMask: 'linear-gradient(transparent, black 20%, black 80%, transparent)' }}
                >
                    {messages.map((m, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
                        >
                            <div className="text-[9px] text-white/30 mb-1">{m.role.toUpperCase()} // AUTH_USR_01</div>
                            <div className={`p-3 glass-panel max-w-[80%] text-sm ${m.role === 'user' ? 'border-purple/30' : 'border-cyan/30'}`}>
                                {m.content}
                            </div>
                        </motion.div>
                    ))}
                    {isThinking && (
                        <div className="flex gap-2 items-center text-cyan text-[10px] animate-pulse">
                            <div className="w-1.5 h-1.5 bg-cyan rounded-full" />
                            THINKING...
                        </div>
                    )}
                </div>

                {/* Input Field */}
                <form onSubmit={handleSend} className="w-full">
                    <div className="relative w-full">
                        <input
                            className="w-full bg-white/5 border border-white/10 rounded-full py-4 px-6 pr-16 outline-none focus:border-cyan/50 text-white font-mono placeholder:text-white/20 transition-all"
                            placeholder="Command the swarm..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                        />
                        <button
                            type="submit"
                            disabled={isThinking}
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-cyan text-black flex items-center justify-center hover:scale-110 active:scale-95 disabled:opacity-30 transition-all z-10"
                        >
                            <Send size={18} />
                        </button>
                    </div>
                </form>
            </div>

            {/* Corner UI Decoration */}
            <div className="fixed bottom-6 left-6 text-[8px] opacity-20 hud-text uppercase leading-relaxed pointer-events-none">
                Lat: 45.9082<br />
                Lon: -122.3421<br />
                Elev: 450,000m
            </div>
        </div>
    );
}

export default App;
