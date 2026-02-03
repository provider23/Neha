"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import FirstScreen from "@/components/FirstScreen"
import QuestionScreen from "@/components/QuestionScreen"
import BalloonsScreen from "@/components/BalloonsScreen"
import PhotoScreen from "@/components/PhotoScreen"
import FinalScreen from "@/components/FinalScreen"
import CuteLoader from "@/components/CuteLoader"

export default function ProposalSite() {
  // Shuruat loader se hogi
  const [currentScreen, setCurrentScreen] = useState("loader")

  useEffect(() => {
    // 3.5 seconds tak Panda loader dikhega, fir auto-switch to first screen
    if (currentScreen === "loader") {
      const timer = setTimeout(() => {
        setCurrentScreen("first")
      }, 3500)
      return () => clearTimeout(timer)
    }
  }, [currentScreen])

  const nextScreen = (screenName) => {
    setCurrentScreen(screenName)
  }

  return (
    <div className="min-h-screen bg-[#0a0a0c] relative overflow-hidden">
      {/* Background Gradient Layer */}
      <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-950/20 via-black/70 to-rose-950/40 pointer-events-none" />

      <AnimatePresence mode="wait">
        {/* STEP 0: CUTE LOADER */}
        {currentScreen === "loader" && (
          <CuteLoader key="loader" />
        )}

        {/* STEP 1: FIRST SCREEN (PANDA JUMP) */}
        {currentScreen === "first" && (
          <FirstScreen key="first" onNext={() => nextScreen("question1")} />
        )}

        {/* STEP 2: QUESTION 1 (SURPRISE) */}
        {currentScreen === "question1" && (
          <QuestionScreen
            key="question1"
            question="Do you like surprises, Neha?"
            isFirst={true}
            onYes={() => nextScreen("question2")}
          />
        )}

        {/* STEP 3: QUESTION 2 (FRIENDSHIP/LIKES) */}
        {currentScreen === "question2" && (
          <QuestionScreen
            key="question2"
            question="Do you like our conversations?"
            isFirst={false}
            onYes={() => nextScreen("balloons")}
          />
        )}

        {/* STEP 4: BALLOONS POPPING */}
        {currentScreen === "balloons" && (
          <BalloonsScreen key="balloons" onNext={() => nextScreen("photos")} />
        )}

        {/* STEP 5: PHOTO CAROUSEL */}
        {currentScreen === "photos" && (
          <PhotoScreen key="photos" onNext={() => nextScreen("final")} />
        )}

        {/* STEP 6: FINAL LETTER & HEART MERGE */}
        {currentScreen === "final" && (
          <FinalScreen key="final" />
        )}
      </AnimatePresence>

      {/* Watermark - Bottom Right */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 2 }}
        className="fixed bottom-4 right-4 text-[11px] text-white pointer-events-none z-50 font-light tracking-widest uppercase"
      >
        Made with ❤️ for Neha
      </motion.div>
    </div>
  )
}