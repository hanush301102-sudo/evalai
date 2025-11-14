
"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface Feature {
  step: string
  title?: string
  content: string
  image: string
}

interface FeatureStepsProps {
  features: Feature[]
  className?: string
  title?: string
  autoPlayInterval?: number
  imageHeight?: string
}

export function FeatureSteps({
  features,
  className,
  title = "How to get Started",
  autoPlayInterval = 5000,
  imageHeight = "h-[400px]",
}: FeatureStepsProps) {
  const [currentFeature, setCurrentFeature] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      if (progress < 100) {
        setProgress((prev) => prev + 100 / (autoPlayInterval / 100))
      } else {
        setCurrentFeature((prev) => (prev + 1) % features.length)
        setProgress(0)
      }
    }, 100)

    return () => clearInterval(timer)
  }, [progress, features.length, autoPlayInterval])

  const handleFeatureClick = (index: number) => {
    setCurrentFeature(index);
    setProgress(0);
  };

  return (
    <div className={cn("py-16 md:py-24", className)}>
      <div className="max-w-7xl mx-auto w-full px-4 md:px-8">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12 text-center text-foreground">
          {title}
        </h2>

        <div className="flex flex-col md:grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="order-2 md:order-1 space-y-6 md:space-y-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-4 md:gap-6 cursor-pointer"
                initial={{ opacity: 0.5, y: 10 }}
                animate={{ 
                  opacity: index === currentFeature ? 1 : 0.5,
                  y: index === currentFeature ? 0 : 10,
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                onClick={() => handleFeatureClick(index)}
              >
                <motion.div
                  className={cn(
                    "w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center border-2 flex-shrink-0 mt-1",
                    index === currentFeature
                      ? "bg-primary border-primary text-primary-foreground"
                      : "bg-muted border-border",
                  )}
                  transition={{ duration: 0.3 }}
                >
                    <span className="text-lg font-bold">{index + 1}</span>
                </motion.div>

                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-semibold text-foreground">
                    {feature.title || feature.step}
                  </h3>
                  <p className="text-base md:text-lg text-muted-foreground mt-1">
                    {feature.content}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div
            className={cn(
              "order-1 md:order-2 relative w-full",
              "h-[250px] sm:h-[300px] md:h-auto md:aspect-[4/3]",
              "overflow-hidden rounded-xl shadow-2xl shadow-primary/10"
            )}
          >
            <AnimatePresence mode="wait">
              {features.map(
                (feature, index) =>
                  index === currentFeature && (
                    <motion.div
                      key={index}
                      className="absolute inset-0"
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -50, opacity: 0 }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                    >
                      <Image
                        src={feature.image}
                        alt={feature.title || feature.step}
                        className="w-full h-full object-cover"
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
                    </motion.div>
                  ),
              )}
            </AnimatePresence>
            <div className="absolute bottom-2 left-2 right-2 h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                    className="h-full bg-primary"
                    style={{ width: `${progress}%` }}
                    transition={{ duration: 0.1, ease: "linear" }}
                />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
