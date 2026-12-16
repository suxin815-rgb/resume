import { motion } from 'framer-motion'

export const EDITORIAL_EASE = [0.16, 1, 0.3, 1]

export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/**
 * Inspired by react-bits BlurText / SplitText entrance for editorial serif titles.
 */
export function BlurHeading({ text, className = '' }) {
  return (
    <motion.h1
      initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
      className={className}
    >
      {text}
    </motion.h1>
  )
}
