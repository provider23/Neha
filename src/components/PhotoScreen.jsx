"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Heart, ArrowRight, Sparkles } from "lucide-react"
import { Swiper, SwiperSlide } from "swiper/react"
import { EffectCoverflow, Pagination, Autoplay } from "swiper/modules"
import Image from "next/image"

import "swiper/css"
import "swiper/css/effect-coverflow"
import "swiper/css/pagination"

export default function PhotoScreen({ onNext }) {
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShowButton(true), 3500)
    return () => clearTimeout(timer)
  }, [])

  const photos = [
    { id: 1, src: "/images/1.jpg", caption: "Imagine us here... ✨" },
    { id: 2, src: "/images/2.jpg", caption: "Our future adventures 🌍" },
    { id: 3, src: "/images/3.jpg", caption: "Making memories like this ❤️" },
    { id: 4, src: "/images/4.jpg", caption: "Just you and me, someday 🌸" },
  ]

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-10 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* DREAMY BACKGROUND */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900 via-slate-950 to-black" />
      
      {/* ANIMATED STARS/SPARKLES */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            initial={{ opacity: 0.2, scale: 0.5 }}
            animate={{ opacity: [0.2, 0.8, 0.2], scale: [0.5, 1.2, 0.5] }}
            transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, delay: i * 0.5 }}
            style={{ top: Math.random() * 100 + "%", left: Math.random() * 100 + "%" }}
          />
        ))}
      </div>

      {/* HEADER SECTION */}
      <motion.div
        className="text-center max-w-2xl mx-auto mb-12 z-20 px-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.div 
           animate={{ scale: [1, 1.1, 1] }} 
           transition={{ duration: 3, repeat: Infinity }}
           className="inline-block mb-4"
        >
          <Sparkles className="text-pink-400 w-8 h-8 mx-auto" />
        </motion.div>
        <h1 className="text-2xl md:text-4xl text-white font-bold mb-4 tracking-tight leading-tight">
          Neha, I often dream about <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
            the memories we'll make...
          </span>
        </h1>
        <p className="text-purple-200/60 text-base md:text-lg italic">
          "A beautiful future starts with a beautiful friendship."
        </p>
      </motion.div>

      {/* PHOTO CAROUSEL */}
      <motion.div
        className="w-full max-w-5xl mx-auto z-10"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
      >
        <Swiper
          effect={"coverflow"}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={"auto"}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          coverflowEffect={{
            rotate: 10,
            stretch: 0,
            depth: 150,
            modifier: 1.5,
            slideShadows: false,
          }}
          pagination={{ clickable: true }}
          modules={[EffectCoverflow, Pagination, Autoplay]}
          className="pb-16"
        >
          {photos.map((photo) => (
            <SwiperSlide key={photo.id} style={{ width: "280px", height: "400px" }}>
              <div className="bg-white/10 backdrop-blur-md p-3 pb-12 rounded-2xl border border-white/20 shadow-2xl overflow-hidden group">
                <div className="relative w-full h-[320px] rounded-xl overflow-hidden">
                  <Image
                    fill
                    src={photo.src}
                    alt="Future Memory"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="280px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <p className="text-white font-medium text-center mt-5 font-serif italic text-lg tracking-wide">
                  {photo.caption}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>

      {/* FOOTER ACTION */}
      <div className="mt-6 h-24 flex flex-col items-center">
        <AnimatePresence>
          {showButton && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center"
            >
              <motion.button
                onClick={onNext}
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(168, 85, 247, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-slate-900 px-10 py-4 rounded-full font-bold flex items-center gap-3 shadow-xl text-lg hover:bg-pink-50 transition-colors"
              >
                <Heart className="w-5 h-5 text-pink-500 fill-pink-500" />
                Wait, one more thing...
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}