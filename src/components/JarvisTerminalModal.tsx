import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Terminal, X, Send, Volume2, VolumeX, Mic, Sparkles, Cpu, Camera, Check, RefreshCw, Bot } from 'lucide-react';
import { PROFILE_DATA, SKILLS_DATA, PROJECTS_DATA } from '../data/portfolioData';
import { playNinjaSound } from '../utils/audio';

interface JarvisTerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandLog {
  id: string;
  sender: 'user' | 'jarvis' | 'system';
  text: string;
  timestamp: string;
  isToolCall?: boolean;
}

export const JarvisTerminalModal: React.FC<JarvisTerminalModalProps> = ({ isOpen, onClose }) => {
  const [inputCommand, setInputCommand] = useState<string>('');
  const [speechEnabled, setSpeechEnabled] = useState<boolean>(true);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [logs, setLogs] = useState<CommandLog[]>([
    {
      id: '1',
      sender: 'system',
      text: 'JARVIS SHINOBI OS v2.4 initialized. Connected to Prayaskanti Lenka Neural Core.',
      timestamp: new Date().toLocaleTimeString()
    },
    {
      id: '2',
      sender: 'jarvis',
      text: 'Greetings, visitor. I am JARVIS, Prayaskanti Lenka\'s AI Shinobi Assistant. Type "help" or click quick action buttons below to query skills, projects, or background.',
      timestamp: new Date().toLocaleTimeString()
    }
  ]);

  const logEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, isOpen]);

  if (!isOpen) return null;

  // Speak response using Web Speech Synthesis if enabled
  const speakText = (text: string) => {
    if (!speechEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text.slice(0, 180));
    utterance.rate = 1.0;
    utterance.pitch = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  const handleExecuteCommand = (cmd: string) => {
    const raw = cmd.trim();
    if (!raw) return;

    playNinjaSound('click');

    const userLog: CommandLog = {
      id: Date.now().toString(),
      sender: 'user',
      text: raw,
      timestamp: new Date().toLocaleTimeString()
    };

    setLogs((prev) => [...prev, userLog]);
    setInputCommand('');

    // Process Command Logic
    const lowerCmd = raw.toLowerCase();

    setTimeout(() => {
      let responseText = '';
      let isTool = false;

      if (lowerCmd === 'help') {
        responseText = `[AVAILABLE JARVIS COMMANDS]
• about     : Display Prayaskanti's bio & NIT Rourkela details
• skills    : List mastered Jutsu & technical proficiencies
• projects  : View top projects (Jarvis, Guider, AI Vision)
• contact   : Get email, LinkedIn & GitHub coordinates
• vision    : Simulate OpenCV camera frame scan
• clear     : Clear terminal console
• quote     : Shinobi wisdom snippet`;
      } else if (lowerCmd === 'about' || lowerCmd === 'whoami') {
        responseText = `[SUBJECT IDENTIFICATION]
Name: ${PROFILE_DATA.name}
Role: ${PROFILE_DATA.tagline}
Institution: ${PROFILE_DATA.location} (CGPA: 7.18)
Objective: ${PROFILE_DATA.careerObjective}`;
      } else if (lowerCmd === 'skills' || lowerCmd === 'jutsu') {
        const topSkills = SKILLS_DATA.slice(0, 6).map((s) => `${s.name} (${s.level}%)`).join(', ');
        responseText = `[TECHNICAL SKILL MATRIX]
Mastered Jutsu includes: ${topSkills}...
Full categories: Python, ML, LangChain, OpenCV, SQL, C++, Web Dev, & Blender 3D.`;
      } else if (lowerCmd === 'projects' || lowerCmd === 'missions') {
        responseText = `[NINJA MISSION ARCHIVES]
1. 🤖 Jarvis AI Assistant (Python, LangChain, Speech, OpenCV)
2. 🌐 Guider - Travel Guide Website (HTML, CSS, Web Dev)
3. 📷 AI Vision System (Python, OpenCV, Real-time Camera)`;
      } else if (lowerCmd === 'contact') {
        responseText = `[TRANSMISSION COORDINATES]
📧 Email: ${PROFILE_DATA.email}
📞 Phone: ${PROFILE_DATA.phone}
📍 Location: ${PROFILE_DATA.location}
🔗 LinkedIn: ${PROFILE_DATA.linkedin}
💻 GitHub: ${PROFILE_DATA.github}`;
      } else if (lowerCmd === 'vision' || lowerCmd === 'camera') {
        isTool = true;
        responseText = `[TOOL CALL: OPENCV_FRAME_SCANNER]
Initializing Webcam Stream (DEV_VID_0)...
[OK] Frame Dimensions: 1920x1080 @ 60FPS
[OK] Object Detection: Human Shinobi Developer Identified (Confidence: 99.8%)
[OK] Status: Active coding session at NIT Rourkela.`;
      } else if (lowerCmd === 'quote') {
        responseText = `Shinobi Proverb: "A Ninja does not choose victory based on shortcuts, but on relentless practice and code execution."`;
      } else if (lowerCmd === 'clear') {
        setLogs([]);
        return;
      } else {
        responseText = `JARVIS Intelligence Engine: Prayaskanti is a 2nd-year Food Process Engineering student at NIT Rourkela skilled in Python, AI Agents, Machine Learning, and Computer Vision. (Type "help" for a list of predefined commands).`;
      }

      const jarvisLog: CommandLog = {
        id: (Date.now() + 1).toString(),
        sender: 'jarvis',
        text: responseText,
        timestamp: new Date().toLocaleTimeString(),
        isToolCall: isTool
      };

      setLogs((prev) => [...prev, jarvisLog]);
      speakText(responseText);
    }, 250);
  };

  // Web Speech Recognition Trigger
  const toggleSpeechListen = () => {
    if (typeof window === 'undefined') return;
    const SpeechRecognitionClass = (window as unknown as { SpeechRecognition?: any; webkitSpeechRecognition?: any }).SpeechRecognition ||
                                   (window as unknown as { webkitSpeechRecognition?: any }).webkitSpeechRecognition;

    if (!SpeechRecognitionClass) {
      alert('Speech recognition is not supported in this browser. Please type commands directly.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognitionClass();
      recognition.lang = 'en-US';
      recognition.interimResults = false;

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          handleExecuteCommand(transcript);
        }
      };

      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="bg-slate-950 border border-red-500/50 rounded-2xl w-full max-w-3xl shadow-2xl overflow-hidden flex flex-col h-[82vh] md:h-[700px] relative"
      >
        {/* Terminal Header Bar */}
        <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
              <Bot className="w-4 h-4 text-red-400" />
              <span className="font-bold">JARVIS AI SHINOBI TERMINAL</span>
              <span className="text-slate-600">|</span>
              <span className="text-emerald-400">ONLINE</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSpeechEnabled(!speechEnabled)}
              className={`p-1.5 rounded transition-colors ${
                speechEnabled ? 'text-red-400 hover:bg-slate-800' : 'text-slate-600 hover:bg-slate-800'
              }`}
              title={speechEnabled ? 'Speech Output Enabled' : 'Speech Output Muted'}
            >
              {speechEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick Action Chips Bar */}
        <div className="px-4 py-2 bg-slate-900/60 border-b border-slate-800/80 flex items-center gap-1.5 overflow-x-auto text-xs font-mono shrink-0">
          <span className="text-slate-500 text-[10px] shrink-0 uppercase">QUICK COMMANDS:</span>
          {['about', 'skills', 'projects', 'contact', 'vision', 'quote', 'clear'].map((chip) => (
            <button
              key={chip}
              onClick={() => handleExecuteCommand(chip)}
              className="px-2.5 py-1 rounded bg-slate-900 hover:bg-red-950/80 border border-slate-800 hover:border-red-500/40 text-slate-300 hover:text-red-300 transition-colors whitespace-nowrap cursor-pointer"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Console Log Stream */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 font-mono text-xs text-slate-200">
          {logs.map((log) => (
            <div key={log.id} className="space-y-1">
              <div className="flex items-center gap-2 text-[10px] text-slate-500">
                <span>[{log.timestamp}]</span>
                <span className={`uppercase font-bold ${
                  log.sender === 'user' ? 'text-cyan-400' : log.sender === 'jarvis' ? 'text-red-400' : 'text-amber-400'
                }`}>
                  {log.sender}
                </span>
              </div>
              <div
                className={`p-3 rounded-xl leading-relaxed whitespace-pre-wrap ${
                  log.sender === 'user'
                    ? 'bg-cyan-950/30 border border-cyan-500/30 text-cyan-200 ml-4'
                    : log.isToolCall
                    ? 'bg-amber-950/30 border border-amber-500/40 text-amber-300'
                    : log.sender === 'jarvis'
                    ? 'bg-slate-900/90 border border-slate-800 text-slate-200'
                    : 'bg-slate-900/50 text-slate-400 italic'
                }`}
              >
                {log.text}
              </div>
            </div>
          ))}
          <div ref={logEndRef} />
        </div>

        {/* Terminal Input Box */}
        <div className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2 shrink-0">
          <span className="text-red-400 font-mono font-bold pl-2 text-sm">&gt;</span>
          <input
            type="text"
            value={inputCommand}
            onChange={(e) => setInputCommand(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleExecuteCommand(inputCommand)}
            placeholder="Type command ('help', 'about', 'skills') or ask JARVIS..."
            className="flex-1 bg-transparent border-none text-xs font-mono text-slate-100 placeholder-slate-500 focus:outline-none"
          />

          <button
            onClick={toggleSpeechListen}
            className={`p-2 rounded-lg border transition-colors ${
              isListening ? 'bg-red-600 text-white animate-pulse border-red-400' : 'bg-slate-800 text-slate-400 hover:text-slate-200 border-slate-700'
            }`}
            title="Speak Command"
          >
            <Mic className="w-4 h-4" />
          </button>

          <button
            onClick={() => handleExecuteCommand(inputCommand)}
            className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white font-mono text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>RUN</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
