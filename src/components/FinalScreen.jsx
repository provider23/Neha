"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Heart, Send } from "lucide-react"
import confetti from "canvas-confetti"

export default function FinalScreen() {
  const [cardOpen, setCardOpen] = useState(false)
  const [displayedText, setDisplayedText] = useState("")
  const [typingComplete, setTypingComplete] = useState(false)
  const [showOverlay, setShowOverlay] = useState(false)
  
  // Extra elements for the reply feature
  const [showReplyBox, setShowReplyBox] = useState(false)
  const [userMsg, setUserMsg] = useState("")
  const [isSending, setIsSending] = useState(false)
  
  const messageRef = useRef(null)

  const proposalMessage = `Hey Neha,

I know it’s only been a few days since we connected, but I felt like doing something special to say thanks for the great conversations.

It's rare to find someone who is so easy to talk to. Even though we’re just getting to know each other, you’ve already managed to make me smile quite a bit! 

I’m really glad we met. I don’t know where this vibe will lead us, but I definitely want to keep this friendship growing. 

You’re a really cool person, and I’m looking forward to many more talks with you.`

  useEffect(() => {
    if (cardOpen && !typingComplete) {
      let currentIndex = 0
      const typingInterval = setInterval(() => {
        if (currentIndex < proposalMessage.length) {
          setDisplayedText(proposalMessage.slice(0, currentIndex + 1))
          currentIndex++
          if (messageRef.current) {
            messageRef.current.scrollTop = messageRef.current.scrollHeight
          }
        } else {
          setTypingComplete(true)
          clearInterval(typingInterval)
        }
      }, 35)
      return () => clearInterval(typingInterval)
    }
  }, [cardOpen, typingComplete])

  // Formspree logic - Sends the mail and then triggers the heart merge
  const handleFinalSubmit = async () => {
    if (!userMsg.trim() || isSending) return;
    setIsSending(true);
    try {
      await fetch("https://formspree.io/f/xykpwjyb", {
        method: "POST",
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ name: "Neha", message: userMsg })
      });
      setIsSending(false);
      setShowReplyBox(false);
      handleYesForever(); 
    } catch (error) {
      setIsSending(false);
      setShowReplyBox(false);
      handleYesForever();
    }
  };

  const handleYesForever = () => {
    setShowOverlay(true);
    const colors = ["#ff4d6d", "#ff80b5", "#c084fc", "#a855f7", "#f472b6", "#fb7185"];
    const count = 200;
    const defaults = { origin: { y: 0.8 }, colors };

    function fire(particleRatio, opts) {
      confetti({ ...defaults, ...opts, particleCount: Math.floor(count * particleRatio) });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  };

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-6 relative z-10"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
    >
      <div className="max-w-xl w-full mx-auto text-center">
        <AnimatePresence mode="wait">
          {!cardOpen ? (
            <motion.div key="closed" exit={{ opacity: 0 }}>
              <motion.div className="mb-8 flex justify-center" animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }} transition={{ duration: 3, repeat: Infinity }}>
                <img src="/gif/msg.gif" className="w-28" alt="envelope" />
              </motion.div>
              <h1 className="text-3xl md:text-4xl text-pink-200 mb-8 leading-tight font-semibold">
                This is just for <span className="text-pink-400 font-bold font-serif italic">Neha...</span>
              </h1>
              <div className="cursor-pointer bg-pink-950/20 backdrop-blur-md border border-pink-500/30 rounded-3xl p-8 w-full mx-auto max-w-84 shadow-lg hover:bg-pink-900/20 transition-all" onClick={() => setCardOpen(true)}>
                <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }}>
                  <Heart className="w-12 h-12 text-pink-500 mx-auto mb-4 fill-current" />
                </motion.div>
                <p className="text-lg text-pink-300">Tap to see the message</p>
              </div>
            </motion.div>
          ) : !showReplyBox && !showOverlay ? (
            <motion.div key="open" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, type: "spring" }}>
              <motion.div className="bg-pink-950/20 backdrop-blur-md border border-pink-500/30 shadow-2xl rounded-3xl p-8">
                <div ref={messageRef} className="h-80 overflow-y-auto text-left pr-2.5 custom-scrollbar">
                  <div className="text-pink-100/90 leading-relaxed font-serif italic text-lg whitespace-pre-line">
                    {displayedText}
                    {!typingComplete && <span className="text-pink-400 animate-pulse ml-1">|</span>}
                  </div>
                </div>
              </motion.div>
              {typingComplete && (
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mt-10">
                  <h2 className="text-2xl md:text-3xl text-white mb-8 font-semibold italic">"So, let's keep this vibe going?"</h2>
                  <motion.button onClick={() => setShowReplyBox(true)} className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-10 py-4 text-xl font-bold rounded-full shadow-2xl flex items-center justify-center mx-auto hover:scale-105 transition-transform">
                    <Heart className="w-5 h-5 mr-2 fill-current" /> YES! ✨
                  </motion.button>
                </motion.div>
              )}
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* STEP: CUSTOM REPLY BOX (Added seamlessly) */}
        <AnimatePresence>
          {showReplyBox && !showOverlay && (
             <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/10 backdrop-blur-xl p-8 rounded-[2rem] border border-white/20 w-full max-w-md shadow-2xl mx-auto">
               <h3 className="text-pink-100 text-xl mb-4 italic font-medium">Your thoughts? ✨</h3>
               <p className="text-pink-200/60 text-sm mb-6 leading-relaxed">
                I'd love to hear from you. This message is just a small way to know if you're happy to stay connected. No pressure, just be yourself.
               </p>
               <textarea 
                 value={userMsg}
                 onChange={(e) => setUserMsg(e.target.value)}
                 placeholder="Type your reply here..."
                 className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-pink-500 transition-all resize-none h-32 mb-4"
               />
               <button 
                 onClick={handleFinalSubmit}
                 disabled={isSending || !userMsg.trim()}
                 className={`w-full bg-gradient-to-r from-pink-500 to-purple-600 py-4 rounded-2xl font-bold text-white flex items-center justify-center gap-3 transition-all ${(!userMsg.trim() || isSending) ? 'opacity-50' : 'hover:scale-105'}`}
               >
                 {isSending ? "Sending..." : "Send & Confirm"} <Send size={20} />
               </button>
             </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* HEART MERGE OVERLAY (Exactly as you wanted) */}
      {showOverlay && (
        <motion.div className="fixed inset-0 bg-black/95 backdrop-blur-3xl flex items-center justify-center z-50">
          <motion.div className="text-center px-6">
            <div className="mb-8 relative w-32 h-32 mx-auto">
              <motion.div className="absolute inset-0" initial={{ x: -45, rotate: -35 }} animate={{ x: 1, rotate: 0 }} transition={{ delay: 0.5, duration: 1.5 }}>
                <Heart className="w-32 h-32 text-pink-500 fill-current" style={{ clipPath: "inset(0 50% 0 0)" }} />
              </motion.div>
              <motion.div className="absolute inset-0" initial={{ x: 45, rotate: 35 }} animate={{ x: 0, rotate: 0 }} transition={{ delay: 0.5, duration: 1.5 }}>
                <Heart className="w-32 h-32 text-pink-500 fill-current" style={{ clipPath: "inset(0 0 0 50%)" }} />
              </motion.div>
              <motion.div className="absolute inset-0" initial={{ scale: 0 }} animate={{ scale: [1, 1.2, 1], opacity: 1 }} transition={{ delay: 1.8, scale: { delay: 2.3, duration: 1.5, repeat: Infinity } }}>
                <Heart className="w-32 h-32 text-pink-500 fill-current" />
              </motion.div>
            </div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }}>
              <h1 className="text-4xl font-bold text-white mb-2 text-center">Awesome! ✨</h1>
              <p className="text-pink-300 text-xl font-medium uppercase tracking-widest text-center">Glad we met, Neha!</p>
            </motion.div>
          </motion.div>
        </motion.div>
      )}

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(236, 72, 153, 0.3); border-radius: 10px; }
      `}</style>
    </motion.div>
  )
}