import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Loader2 } from 'lucide-react';
import resumeUrl from '../assets/Dharmalingam_Nandakishore_Resume.pdf';

// Import projects data dynamically
const projectsData = [
  {
    title: "Portfolio Website",
    description: "A modern, responsive portfolio website built with React and Vite to showcase my skills, resume, and projects.",
    technologies: ["React", "Vite", "CSS", "JavaScript", "Tailwind"],
    github: "https://github.com/nanda561/New-portfolio",
    live: "https://dnk-portfolio.netlify.app/",
  },
  {
    title: "Enhancing Inventory Counting using Drone",
    description: "Final year project using Raspberry Pi-powered drones for automated inventory cycle counting with real-time QR scanning.",
    technologies: ["React", "Flask", "MySQL", "Python", "OpenCV"],
    github: "https://github.com/nanda0311/warehouse",
  },
  {
    title: "AIC-PECF Official Website",
    description: "Developed the official website frontend for Atal Incubation Centre – PEC Foundation with React and Tailwind CSS.",
    technologies: ["React", "Tailwind", "JavaScript"],
    github: "https://github.com/nanda0311/aic-pecf-website",
    live: "https://aic-project.netlify.app/",
  },
  {
    title: "Bug Tracking System",
    description: "Developed a web-based Bug Tracking System using Java, JSP, Servlets, and MySQL to streamline bug reporting and resolution in software projects.",
    technologies: ["Java", "JSP", "Servlets", "MySQL", "HTML", "CSS", "Bootstrap"],
    github: "https://github.com/nanda0311/BugTracking-System",
  },
  {
    title: "Nostra E-Commerce Website",
    description: "Designed and developed a modern e-commerce website using HTML, CSS, and JavaScript. Features include responsive design, smooth user experience, product pages, and interactive UI.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/nanda0311/Nostra-E-commerce",
  },
];

// Portfolio data
const portfolioData = {
  name: "NandaKishore Dharmalingam",
  role: "Full Stack Developer",
  roles: ["Full Stack Developer", "AI Enthusiast", "Java Developer", "Software Engineer"],
  about: "I am a passionate software developer with a strong drive to create innovative and impactful solutions. My journey in software development has been fueled by a deep curiosity and commitment to learning. I enjoy tackling challenges that require blending creativity with technical expertise to deliver user-centric designs and efficient systems.",
  skills: ["Java", "Python", "JavaScript", "HTML", "CSS", "React", "Git", "GitHub", "C", "Figma", "Docker", "SQL", "Tailwind CSS"],
  email: "nandakishoredharmalingam@example.com",
  phone: "+91 9347521480",
  linkedin: "https://www.linkedin.com/in/nandakishore-dharmalingam-8ba611292/",
  github: "https://github.com/nanda561",
  instagram: "https://www.instagram.com/naughty.nanda/",
  whatsapp: "https://wa.me/9347521480",
  education: "B.Tech in Mechatronics Engineering from Puducherry Technological University (2025)",
  location: "India",
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const [useAPI, setUseAPI] = useState(false);

  // Check if API key is available
  useEffect(() => {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY || import.meta.env.VITE_GEMINI_API_KEY;
    setUseAPI(!!apiKey);
  }, []);

  // Initial greeting when opened
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          text: "Hi 👋 I'm Nanda's Portfolio Assistant. Ask me anything about his projects, skills, or experience!",
          sender: 'bot',
          timestamp: new Date(),
        },
      ]);
    }
  }, [isOpen]);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Offline AI - Keyword matching
  const getOfflineResponse = (message) => {
    const msg = message.toLowerCase();

    // About commands
    if (!msg.includes('project') && (msg.includes('who') || msg.includes('about') || msg.includes('introduce'))) {
      return `${portfolioData.name} is a ${portfolioData.role} with a passion for creating innovative solutions. ${portfolioData.about}`;
    }

    // Skills
    if (msg.includes('skill') || msg.includes('tech') || msg.includes('technolog')) {
      return `Nanda is proficient in:\n\n${portfolioData.skills.join(', ')}\n\nHe specializes in Full Stack Development, AI, and Java-based applications.`;
    }

    // Projects command
    if (msg.includes('project') || msg.includes('work') || msg.includes('portfolio')) {
      let response = `Here are Nanda's top projects:\n\n`;
      projectsData.forEach((project, index) => {
        response += `${index + 1}. **${project.title}**\n   ${project.description}\n   Tech: ${project.technologies.join(', ')}\n`;
        if (project.live) response += `   🔗 Live: ${project.live}\n`;
        response += `   💻 GitHub: ${project.github}\n\n`;
      });
      return response;
    }

    // Specific project search
    if (msg.includes('drone') || msg.includes('inventory')) {
      const project = projectsData[1];
      return `**${project.title}**\n\n${project.description}\n\nTechnologies: ${project.technologies.join(', ')}\n\nGitHub: ${project.github}`;
    }

    if (msg.includes('bug tracking')) {
      const project = projectsData[3];
      return `**${project.title}**\n\n${project.description}\n\nTechnologies: ${project.technologies.join(', ')}\n\nGitHub: ${project.github}`;
    }

    // Contact
    if (msg.includes('contact') || msg.includes('email') || msg.includes('reach') || msg.includes('phone')) {
      return `You can reach Nanda through:\n\n📧 Email: ${portfolioData.email}\n📱 WhatsApp: ${portfolioData.phone}\n💼 LinkedIn: ${portfolioData.linkedin}\n🐙 GitHub: ${portfolioData.github}`;
    }

    // Experience
    if (msg.includes('experience') || msg.includes('background')) {
      return `Nanda is an experienced ${portfolioData.role} with expertise in ${portfolioData.roles.join(', ')}. He has worked on ${projectsData.length} major projects ranging from web development to AI-powered systems.`;
    }

    // Best project
    if (msg.includes('best') || msg.includes('favorite') || msg.includes('top')) {
      const project = projectsData[1]; // Drone project
      return `One of Nanda's most impressive projects is:\n\n**${project.title}**\n\n${project.description}\n\nThis was his final year project showcasing advanced skills in ${project.technologies.join(', ')}.\n\nGitHub: ${project.github}`;
    }

    // Greeting
    if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
      return `Hello! 👋 I'm here to help you learn more about ${portfolioData.name}. You can ask me about his projects, skills, education, or contact information!`;
    }

    // Thanks
    if (msg.includes('thank') || msg.includes('thanks')) {
      return `You're welcome! Feel free to ask me anything else about Nanda's work and experience. 😊`;
    }

    // Default response
    return `I'm Nanda's Portfolio Assistant! I can help you with:\n\n• Information about Nanda\n• His technical skills\n• His projects and work\n• Education background\n• Contact information\n• Resume download\n\nWhat would you like to know?`;
  };

  // Online AI - API integration
  const getOnlineResponse = async (message) => {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
    const geminiKey = import.meta.env.VITE_GEMINI_API_KEY;

    const context = `You are a helpful portfolio assistant for ${portfolioData.name}, a ${portfolioData.role}. 
    
About: ${portfolioData.about}

Skills: ${portfolioData.skills.join(', ')}

Projects:
${projectsData.map(p => `- ${p.title}: ${p.description} (Tech: ${p.technologies.join(', ')})`).join('\n')}

Education: ${portfolioData.education}

Contact: Email: ${portfolioData.email}, Phone: ${portfolioData.phone}

Answer questions about Nanda in a friendly, professional tone. Keep responses concise and helpful.`;

    try {
      if (apiKey) {
        // OpenAI API
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: 'gpt-3.5-turbo',
            messages: [
              { role: 'system', content: context },
              { role: 'user', content: message },
            ],
            max_tokens: 500,
            temperature: 0.7,
          }),
        });

        const data = await response.json();
        return data.choices[0].message.content;
      } else if (geminiKey) {
        // Google Gemini API
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${geminiKey}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `${context}\n\nUser question: ${message}`
              }]
            }]
          }),
        });

        const data = await response.json();
        return data.candidates[0].content.parts[0].text;
      }
    } catch (error) {
      console.error('API Error:', error);
      return getOfflineResponse(message); // Fallback to offline
    }

    return getOfflineResponse(message); // Fallback if no API
  };

  // Handle sending message
  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate typing delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const plainInput = inputValue.normalize('NFD').replace(/\p{M}/gu, '');
    const wantsResume = /\b(?:resume|cv)\b/i.test(plainInput);
    const wantsEducation = /\b(?:education|degree|study|studied|university|college|graduat\w*)\b/i.test(inputValue);
    const response = wantsResume
      ? "You can download Nanda's current résumé below."
      : wantsEducation
        ? `Nanda holds a ${portfolioData.education}.`
        : useAPI
          ? await getOnlineResponse(inputValue)
          : getOfflineResponse(inputValue);

    const botMessage = {
      text: response,
      sender: 'bot',
      timestamp: new Date(),
      showResumeLink: wantsResume,
    };

    setMessages((prev) => [...prev, botMessage]);
    setIsTyping(false);
  };

  // Quick suggestions
  const suggestions = [
    "Tell me about you",
    "Show your best projects",
    "What tech skills do you have?",
    "How can I contact you?",
  ];

  const handleSuggestion = (suggestion) => {
    setInputValue(suggestion);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-[#f9532d] text-white p-4 rounded-full shadow-lg hover:bg-[#e04525] transition-all duration-300 hover:scale-110"
        aria-label="Toggle Chat"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-[90vw] md:w-96 h-[500px] bg-[#1F252E] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-[#2c3a45] animate-slide-up">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#f9532d] to-[#e04525] text-white p-4 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-lg">Portfolio Assistant</h3>
              <p className="text-xs opacity-90">
                {useAPI ? '🟢 AI Mode' : '🔵 Offline Mode'}
              </p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 p-1 rounded transition"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#1a1f28]">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    msg.sender === 'user'
                      ? 'bg-[#f9532d] text-white rounded-br-none'
                      : 'bg-[#2c3a45] text-gray-100 rounded-bl-none'
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{msg.text}</p>
                  {msg.showResumeLink && (
                    <a href={resumeUrl} download className="mt-2 inline-block text-sm font-semibold underline">
                      Download Résumé
                    </a>
                  )}
                  <span className="text-xs opacity-70 mt-1 block">
                    {msg.timestamp.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-[#2c3a45] text-gray-100 p-3 rounded-2xl rounded-bl-none flex items-center space-x-2">
                  <Loader2 className="animate-spin" size={16} />
                  <span className="text-sm">Typing...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions */}
          {messages.length === 1 && (
            <div className="p-3 bg-[#1a1f28] border-t border-[#2c3a45]">
              <p className="text-xs text-gray-400 mb-2">Quick questions:</p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestion(suggestion)}
                    className="text-xs bg-[#2c3a45] text-gray-300 px-3 py-1.5 rounded-full hover:bg-[#f9532d] hover:text-white transition"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="p-4 bg-[#1F252E] border-t border-[#2c3a45]">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything..."
                className="flex-1 bg-[#2c3a45] text-white px-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-[#f9532d] placeholder-gray-500"
              />
              <button
                onClick={handleSend}
                disabled={!inputValue.trim()}
                className="bg-[#f9532d] text-white p-2 rounded-full hover:bg-[#e04525] transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CSS Animation */}
      <style jsx>{`
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </>
  );
};

export default Chatbot;
