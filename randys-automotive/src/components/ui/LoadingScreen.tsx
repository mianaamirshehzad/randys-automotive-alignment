import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface LoadingScreenProps {
  onComplete: () => void
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer)
          setIsVisible(false)
          setTimeout(onComplete, 300)
          return 100
        }
        return prev + Math.random() * 35 + 10
      })
    }, 100)

    return () => clearInterval(timer)
  }, [onComplete])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative flex flex-col items-center">
            <motion.div
              className="mb-8 flex items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative h-12 w-12">
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-transparent"
                  initial={{ borderColor: 'rgba(0,212,255,0.3)' }}
                  animate={{
                    borderColor: ['rgba(0,212,255,0.3)', 'rgba(0,212,255,0.8)', 'rgba(0,212,255,0.3)'],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <motion.div
                    className="absolute inset-2 rounded-full bg-[#00d4ff]"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.div>
                <motion.div
                  className="absolute inset-0 rounded-full"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                >
                  <svg
                    className="h-full w-full"
                    viewBox="0 0 100 100"
                    fill="none"
                  >
                    <motion.path
                      d="M20 50 L40 70 L80 30"
                      stroke="#00d4ff"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray="100"
                      initial={{ strokeDashoffset: 100 }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  </svg>
                </motion.div>
              </div>
              <span className="font-display text-3xl font-bold text-white">
                RANDYS
              </span>
            </motion.div>

            <motion.div
              className="w-64"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="mb-2 flex justify-between text-xs text-gray-500">
                <span>Initializing Workshop</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-1 w-64 overflow-hidden rounded-full bg-gray-800">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#00d4ff] to-[#0066cc]"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>

            <motion.p
              className="mt-4 text-sm text-gray-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Precision Engineering · Luxury Automotive Experience
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
