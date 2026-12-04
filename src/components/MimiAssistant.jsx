import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { profileData } from '../data/profile';
import { skillsData } from '../data/skills';
import { projectsData } from '../data/projects';

const QUICK_PROMPTS = ['About Prasanna', 'Projects', 'Skills', 'Contact'];

/**
 * Fact-based predefined responder for MIMI.
 * Strictly grounded in data modules—never invents skills, repositories, or resumes.
 * Structured cleanly so a secure backend endpoint can replace this in the future.
 */
function buildMimiReply(rawQuery) {
  const q = rawQuery.toLowerCase().trim();

  if (
    q.includes('resume') ||
    q.includes('cv') ||
    q.includes('document') ||
    q.includes('download')
  ) {
    return {
      text: profileData.documents.resumeUrl
        ? 'You can view Prasanna’s resume in the Documents section!'
        : "Beep-boop! A resume isn't uploaded on the portfolio yet—Prasanna keeps things honest and only shares verified links. You can reach out directly via email or LinkedIn if you'd like to connect with him!",
      action: { label: 'Go to Contact', sectionId: 'contact' },
    };
  }

  if (
    q.includes('repo') ||
    q.includes('source code') ||
    q.includes('demo') ||
    q.includes('medi buddy') ||
    q.includes('medibuddy') ||
    q.includes('skyguard') ||
    q.includes('magnifai') ||
    q.includes('project')
  ) {
    if (q.includes('medi buddy') || q.includes('medibuddy')) {
      const p = projectsData[0];
      return {
        text: `${p.name} is currently ${p.status}. It is ${p.description.charAt(0).toLowerCase() + p.description.slice(1)} (Category: ${p.category}). Individual project links aren't listed yet, so feel free to ask Prasanna directly if you'd like to chat about it!`,
        action: { label: 'View Projects', sectionId: 'projects' },
      };
    }

    if (q.includes('skyguard')) {
      const p = projectsData[1];
      return {
        text: `${p.name} is currently ${p.status}. It's ${p.description.charAt(0).toLowerCase() + p.description.slice(1)} (Category: ${p.category}).`,
        action: { label: 'View Projects', sectionId: 'projects' },
      };
    }

    if (q.includes('magnifai')) {
      const p = projectsData[2];
      return {
        text: `${p.name} is ${p.status}. It's ${p.description.charAt(0).toLowerCase() + p.description.slice(1)} (Category: ${p.category}).`,
        action: { label: 'View Projects', sectionId: 'projects' },
      };
    }

    return {
      text: 'Prasanna has three featured projects right now:\n• MEDI BUDDY (AVAILABLE) — A meditation and wellness application for calmness, mindfulness and consistent practice.\n• SKYGUARD AI (UNDER DEVELOPMENT) — An AI-based weather anomaly and monitoring project.\n• MAGNIFAI (PLANNED) — Exploring detection of AI-generated and manipulated images.\nNote: Project repositories and live demos are not linked yet.',
      action: { label: 'Jump to Projects', sectionId: 'projects' },
    };
  }

  if (
    q.includes('skill') ||
    q.includes('tech') ||
    q.includes('stack') ||
    q.includes('language') ||
    q.includes('learn') ||
    q.includes('python') ||
    q.includes('java') ||
    q.includes('explore') ||
    q.includes('future')
  ) {
    const current = skillsData.currentSkills
      .map((s) => `${s.name} (${s.level})`)
      .join(', ');
    const exploring = skillsData.currentlyExploring.map((e) => e.name).join(', ');
    const future = skillsData.futureLearning.join(', ');

    return {
      text: `Here is Prasanna's honest learning toolkit:\n• Current Skills: ${current}.\n• Currently Exploring: ${exploring}.\n• Future Learning Goals: ${future}.`,
      action: { label: 'Explore Skills', sectionId: 'skills' },
    };
  }

  if (
    q.includes('contact') ||
    q.includes('email') ||
    q.includes('linkedin') ||
    q.includes('github') ||
    q.includes('hire') ||
    q.includes('intern') ||
    q.includes('reach') ||
    q.includes('connect')
  ) {
    return {
      text: `Prasanna is open to internship opportunities, collaborations and meaningful projects! Here is how to reach him:\n• Email: ${profileData.contact.email}\n• LinkedIn & GitHub are linked below and in the Contact section.`,
      links: [
        { label: 'LinkedIn', href: profileData.contact.linkedin },
        { label: 'GitHub', href: profileData.contact.github },
        { label: 'Email', href: `mailto:${profileData.contact.email}` },
      ],
      action: { label: 'Go to Contact', sectionId: 'contact' },
    };
  }

  if (
    q.includes('about') ||
    q.includes('who') ||
    q.includes('prasanna') ||
    q.includes('education') ||
    q.includes('college') ||
    q.includes('student') ||
    q.includes('bio') ||
    q.includes('gita') ||
    q.includes('quote')
  ) {
    return {
      text: `Prasanna Venkatesan is a second-year ${profileData.about.highlights[0].value} student focused on ${profileData.about.highlights[1].value}. He enjoys strengthening his foundations in programming, DSA, and AI/ML while connecting theory to real-world solutions. His guiding motto: "Continuous learning. Consistent progress. Meaningful creation."`,
      action: { label: 'Read About Me', sectionId: 'about' },
    };
  }

  if (
    q.includes('hi') ||
    q.includes('hello') ||
    q.includes('hey') ||
    q.includes('mimi') ||
    q.includes('who are you')
  ) {
    return {
      text: "Meow-llo! I'm MIMI, Prasanna's cheerful robotic cat companion! I can introduce Prasanna, walk you through his skills and projects (Medi Buddy, SkyGuard AI, MagnifAI), or share his contact links. What would you like to explore?",
    };
  }

  return {
    text: "Purr-fect question! I can share verified details about Prasanna's background, his skills & learning roadmap, his three projects (Medi Buddy, SkyGuard AI, MagnifAI), or his LinkedIn, GitHub, and Email. Try tapping one of the quick buttons below!",
  };
}

export default function MimiAssistant() {
  const shouldReduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'mimi',
      text: "Meow-llo! I'm MIMI, Prasanna's portfolio companion. Ask me about his learning journey, projects, skills, or how to connect!",
    },
  ]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSend = (textToSend) => {
    const query = (textToSend ?? input).trim();
    if (!query) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
    };

    const reply = buildMimiReply(query);
    const mimiMsg = {
      id: `mimi-${Date.now() + 1}`,
      sender: 'mimi',
      ...reply,
    };

    setMessages((prev) => [...prev, userMsg, mimiMsg]);
    if (textToSend === undefined) {
      setInput('');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    handleSend();
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end sm:bottom-7 sm:right-7">
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            aria-label="MIMI portfolio assistant chat"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 flex h-[470px] max-h-[75vh] w-[calc(100vw-2.5rem)] max-w-[370px] flex-col overflow-hidden rounded-2xl border border-[#283B53] bg-[#0d1d33]/92 shadow-[0_24px_60px_rgba(3,9,19,0.75)] backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#283B53] bg-[#13243A]/85 px-4 py-3.5">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { rotate: [0, -4, 4, 0] }
                  }
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative h-10 w-10 overflow-hidden rounded-full border border-[#D6B56D]/60 bg-[#071426]"
                >
                  <img
                    src="/images/mimi.png"
                    alt="MIMI robotic cat companion avatar"
                    className="h-full w-full object-cover"
                  />
                  <span
                    aria-hidden="true"
                    className="mimi-blink-overlay pointer-events-none absolute inset-x-2 top-3 h-1.5 rounded-full bg-[#071426]/40"
                  />
                </motion.div>

                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-display text-xs tracking-[0.2em] text-[#F5F0E6]">
                      MIMI
                    </h3>
                    <Sparkles className="h-3 w-3 text-[#D6B56D]" />
                  </div>
                  <p className="flex items-center gap-1.5 text-[11px] text-[#C4D0DE]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    <span>Online · Ready to help</span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close MIMI assistant"
                className="rounded-lg border border-transparent p-1.5 text-[#8FA8C8] transition-colors hover:border-[#283B53] hover:bg-[#071426]/60 hover:text-[#F5F0E6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              {messages.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      isUser ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[86%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                        isUser
                          ? 'rounded-br-sm border border-[#D6B56D]/45 bg-[#D6B56D]/15 text-[#F5F0E6]'
                          : 'rounded-bl-sm border border-[#283B53] bg-[#13243A]/90 text-[#C4D0DE]'
                      }`}
                    >
                      {msg.text}

                      {msg.links && (
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {msg.links.map((link) => (
                            <a
                              key={link.label}
                              href={link.href}
                              target={link.href.startsWith('http') ? '_blank' : undefined}
                              rel={
                                link.href.startsWith('http')
                                  ? 'noopener noreferrer'
                                  : undefined
                              }
                              className="inline-flex items-center rounded-full border border-[#D6B56D]/50 bg-[#071426]/70 px-2.5 py-1 text-[11px] font-medium text-[#D6B56D] transition-colors hover:bg-[#D6B56D] hover:text-[#071426]"
                            >
                              {link.label}
                            </a>
                          ))}
                        </div>
                      )}

                      {msg.action && (
                        <button
                          type="button"
                          onClick={() => scrollToSection(msg.action.sectionId)}
                          className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-[#283B53] bg-[#071426]/75 px-2.5 py-1 text-[11px] font-medium text-[#F5F0E6] transition-colors hover:border-[#D6B56D] hover:text-[#D6B56D]"
                        >
                          <span>{msg.action.label}</span>
                          <ArrowRight className="h-3 w-3 text-[#D6B56D]" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggested Buttons */}
            <div className="border-t border-[#283B53]/70 bg-[#071426]/65 px-3.5 py-2 flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  className="rounded-full border border-[#283B53] bg-[#13243A]/75 px-2.5 py-1 text-[11px] font-medium text-[#C4D0DE] transition-colors hover:border-[#D6B56D]/60 hover:text-[#D6B56D]"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-[#283B53] bg-[#071426]/90 px-3 py-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask MIMI anything..."
                aria-label="Ask MIMI anything"
                className="flex-1 bg-transparent px-2 py-1 text-xs sm:text-sm text-[#F5F0E6] placeholder-[#8FA8C8]/75 outline-none"
              />
              <button
                type="submit"
                aria-label="Send message to MIMI"
                className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#D6B56D]/60 bg-[#D6B56D]/15 text-[#D6B56D] transition-colors hover:bg-[#D6B56D] hover:text-[#071426]"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Assistant Trigger Button */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close MIMI assistant' : 'Chat with MIMI assistant'}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        animate={
          shouldReduceMotion || isOpen
            ? undefined
            : {
                y: [0, -5, 0],
                rotate: [0, 2, -2, 0],
              }
        }
        transition={{
          duration: 4.2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="group relative flex items-center gap-2.5 rounded-full border border-[#D6B56D]/65 bg-[#13243A]/90 p-1.5 pr-4 shadow-[0_14px_36px_rgba(3,9,19,0.7)] backdrop-blur-xl transition-all duration-300 hover:border-[#D6B56D] hover:shadow-gold-glow"
      >
        <div className="relative h-12 w-12 overflow-hidden rounded-full border border-[#D6B56D]/50 bg-[#071426]">
          <img
            src="/images/mimi.png"
            alt="MIMI robotic cat waving"
            className="h-full w-full object-cover"
          />
          <span
            aria-hidden="true"
            className="mimi-blink-overlay pointer-events-none absolute inset-x-2 top-3.5 h-1.5 rounded-full bg-[#071426]/35"
          />
        </div>

        <div className="text-left">
          <p className="font-display text-[11px] tracking-[0.2em] text-[#F5F0E6] group-hover:text-[#D6B56D] transition-colors">
            MIMI
          </p>
          <p className="flex items-center gap-1 text-[10px] text-[#8FA8C8]">
            <MessageCircle className="h-2.5 w-2.5 text-[#D6B56D]" />
            <span>{isOpen ? 'Close' : 'Ask me'}</span>
          </p>
        </div>
      </motion.button>
    </div>
  );
}
