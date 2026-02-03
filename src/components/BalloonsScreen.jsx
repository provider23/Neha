"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, Heart } from "lucide-react"

export default function BalloonsScreen({ onNext }) {
  const totalBalloons = 5
  const [popped, setPopped] = useState(Array(totalBalloons).fill(false))
  
  const messages = [
    "You're amazing!",
    "Always smiling ✨",
    "Stay the same ❤️",
    "Most special person",
    "Neha, you're the best!"
  ]

  const pop = (i) => {
    if (!popped[i]) {
      const copy = [...popped]
      copy[i] = true
      setPopped(copy)
    }
  }

  const allPopped = popped.every(Boolean)

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-10 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950" />

      {/* HEADING */}
      <motion.div className="text-center mb-16" initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl md:text-5xl text-white font-bold">
          Hey Neha... ✨
        </h1>
        {!allPopped && (
          <p className="text-white/50 mt-4 italic">Tap each balloon to see what's inside</p>
        )}
      </motion.div>

      {/* BALLOONS GRID */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-10">
        {Array.from({ length: totalBalloons }).map((_, i) => (
          <div key={i} className="flex flex-col items-center gap-4 min-w-[120px]">
            <motion.div
              className="relative cursor-pointer"
              animate={!popped[i] ? { y: [0, -10, 0], rotate: [-2, 2, -2] } : { scale: 0, opacity: 0 }}
              transition={!popped[i] ? { duration: 4, repeat: Infinity, ease: "easeInOut" } : { duration: 0.2 }}
              onClick={() => pop(i)}
            >
              {!popped[i] && (
                <div className="relative w-20 h-20 md:w-28 md:h-28">
                  <Heart className="w-full h-full fill-pink-500/80 stroke-pink-300 drop-shadow-[0_0_15px_rgba(236,72,153,0.5)]" />
                </div>
              )}
            </motion.div>

            {/* MESSAGE BELOW BALLOON */}
            <div className="h-6">
              <AnimatePresence>
                {popped[i] && (
                  <motion.p
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-pink-200 font-medium text-sm text-center italic shadow-pink-500"
                  >
                    {messages[i]}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        ))}
      </div>

      {/* FINAL QUESTION (No more odd box) */}
      <AnimatePresence>
        {allPopped && (
          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <motion.h2 
              className="text-3xl md:text-5xl text-white font-bold mb-10 drop-shadow-lg"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Will you be my best friend? 🙂
            </motion.h2>
            
            <motion.button
              onClick={onNext}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="bg-white text-indigo-900 px-10 py-4 rounded-full font-bold flex items-center gap-3 mx-auto shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all"
            >
              Let's do it!
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}