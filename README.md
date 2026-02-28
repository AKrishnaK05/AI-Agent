# Antigravity AI Agent

An interactive, visually stunning AI Agent system prototype inspired by orbital mechanics and sci-fi aesthetics. Powered by **React**, **Framer Motion**, and **Ollama**.

![Antigravity Preview](https://github.com/user-attachments/assets/your-preview-image-link)

## 🌌 Overview

Antigravity is a concept-driven AI interface that visualizes tool-augmented AI reasoning. It simulates a "satellite swarm" where different tool capabilities (Search, Weather, Math) orbit a central AI core.

### Key Features
- **Orbital UI**: Dynamic React components that visualize the agent's thought process.
- **Local AI Integration**: Seamlessly connects to **Ollama** (`llama3.2` or configurable).
- **Tool-Augmented Reasoning**: Prototypes how an agent decides to call tools (Search Web, Math Core, Weather).
- **Prototype Mode**: A unique "Zero-G" simulation mode that allows the UI to be demonstrated even when the AI core is offline.
- **Responsive HUD**: A heads-up display showing system status, coordinates, and active model telemetry.

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [Ollama](https://ollama.com/) (Optional, for live AI reasoning)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/antigravity-ai-agent.git
   cd antigravity-ai-agent
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

### Connecting Ollama
Ensure Ollama is serving on port `11434`:
```bash
ollama serve
# In another terminal, pull the default model
ollama pull llama3.2
```

## 🛠️ Architecture

- **React + Vite**: For a high-performance, reactive frontend.
- **Framer Motion**: Powering the orbital animations and smooth state transitions.
- **Lucide React**: Premium icon set for the tool swarm.
- **Zero-Gravity Bubbles**: A custom notification system mimicking floating gas bubbles in orbit.

## 🎨 Aesthetic Design
Antigravity follows the "Orbital Sci-Fi" design system:
- **Primary Color**: Cyan (`#00f5d4`)
- **Secondary Color**: Electric Purple (`#9b5de5`)
- **Background**: Deep Space Black (`#04060f`) with animated Star Field.
- **Font**: Orbitron (Headings) and Space Mono (HUD/Telemetry).

## 📄 License
MIT License. See `LICENSE` for details.
