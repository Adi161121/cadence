import { motion, useReducedMotion } from 'framer-motion'

type BlurTextProps = {
  text: string
  className?: string
  id?: string
}

export function BlurText({ text, className = '', id }: BlurTextProps) {
  const reduceMotion = useReducedMotion()
  const words = text.split(/\s+/).filter(Boolean)

  return (
    <h1
      id={id}
      className={`m-0 max-w-[700px] text-left text-[clamp(54px,6vw,82px)] font-[720] leading-[0.94] tracking-[-0.055em] text-balance text-[var(--text-primary)] ${className}`}
    >
      {words.map((word, index) => (
        <motion.span
          className="mr-[0.22em] inline-block"
          key={`${word}-${index}`}
          initial={
            reduceMotion ? undefined : { filter: 'blur(10px)', opacity: 0 }
          }
          animate={{ filter: 'blur(0px)', opacity: 1 }}
          transition={{
            duration: 0.72,
            delay: reduceMotion ? 0 : index * 0.09,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {word}
        </motion.span>
      ))}
    </h1>
  )
}
