import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  BarChart3,
  Check,
  Clock3,
  Hexagon,
} from 'lucide-react'
import { BlurText } from '../components/ui/BlurText'

export type Theme = 'light' | 'dark'

type LandingProps = {
  onNavigate: (path: string) => void
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.8 3-4.4 3-7.4Z" />
      <path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1a5.9 5.9 0 0 1-5.5-4.1H3.2v2.6A10 10 0 0 0 12 22Z" />
      <path fill="#FBBC05" d="M6.5 14a6 6 0 0 1 0-4V7.4H3.2a10 10 0 0 0 0 9.2L6.5 14Z" />
      <path fill="#EA4335" d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.2 7.4L6.5 10A5.9 5.9 0 0 1 12 5.9Z" />
    </svg>
  )
}

function MicrosoftMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#f25022" d="M2 2h9v9H2z" />
      <path fill="#7fba00" d="M13 2h9v9h-9z" />
      <path fill="#00a4ef" d="M2 13h9v9H2z" />
      <path fill="#ffb900" d="M13 13h9v9h-9z" />
    </svg>
  )
}

function Landing({ onNavigate }: LandingProps) {
  const reduceMotion = useReducedMotion()

  return (
    <div className="landing-page">
      <header className="landing-header">
        <div className="landing-header-inner">
          <a
            className="landing-brand"
            href="/"
            aria-label="Cadence home"
            onClick={(event) => {
              event.preventDefault()
              onNavigate('/')
            }}
          >
            <Hexagon className="brand-mark" aria-hidden="true" />
            <span>Cadence</span>
          </a>

          <nav className="landing-nav" aria-label="Primary navigation">
            <a href="#overview">Overview</a>
            <a href="#booking">Booking</a>
            <a href="#clients">Clients</a>
            <a href="#insights">Insights</a>
          </nav>

          <div className="landing-actions">
            <a className="login-link" href="#login">
              Log In
            </a>
            <a
              className="landing-dashboard-link"
              href="/dashboard"
              onClick={(event) => {
                event.preventDefault()
                onNavigate('/dashboard')
              }}
            >
              Get Started
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section" id="overview" aria-labelledby="hero-title">
          <motion.div
            className="hero-copy"
            initial={reduceMotion ? undefined : { opacity: 0, y: 42 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          >
            <BlurText
              id="hero-title"
              text="The art of scheduling, perfected."
              className="hero-title"
            />
            <p>
              A calm, considered booking experience for salons and clinics.
              Every opening, appointment, and client stays beautifully in sync.
            </p>
            <a
              className="hero-action"
              href="/dashboard"
              onClick={(event) => {
                event.preventDefault()
                onNavigate('/dashboard')
              }}
            >
              Start Booking Now
              <ArrowRight aria-hidden="true" />
            </a>

            <div className="auth-buttons" aria-label="Sign in options">
              <button type="button">
                <GoogleMark />
                Sign in with Google
              </button>
              <button type="button">
                <MicrosoftMark />
                Sign in with Microsoft
              </button>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            aria-label="Booking overview"
            initial={reduceMotion ? undefined : { opacity: 0, x: 24, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="floating-card booking-card"
              animate={
                reduceMotion
                  ? undefined
                  : { y: [0, -9, 0], rotate: [-0.4, 0.4, -0.4] }
              }
              transition={{
                duration: 5.2,
                repeat: Number.POSITIVE_INFINITY,
                ease: 'easeInOut',
              }}
            >
              <div className="card-title-row">
                <span className="client-avatar">MT</span>
                <span>
                  <strong>New Booking</strong>
                  <small>Maya Thompson</small>
                </span>
              </div>
              <span className="booking-status">
                <Check aria-hidden="true" />
                Confirmed
              </span>
            </motion.div>

            <motion.div
              className="floating-card time-card"
              animate={
                reduceMotion
                  ? undefined
                  : { y: [0, 8, 0], rotate: [0.5, -0.5, 0.5] }
              }
              transition={{
                duration: 4.6,
                repeat: Number.POSITIVE_INFINITY,
                ease: 'easeInOut',
              }}
            >
              <span className="time-icon">
                <Clock3 aria-hidden="true" />
              </span>
              <span>
                <small>Time Selected</small>
                <strong>10:30 AM</strong>
              </span>
            </motion.div>

            <motion.div
              className="floating-card overview-card"
              animate={
                reduceMotion
                  ? undefined
                  : { y: [0, -7, 0], rotate: [-0.25, 0.25, -0.25] }
              }
              transition={{
                duration: 5.8,
                repeat: Number.POSITIVE_INFINITY,
                ease: 'easeInOut',
              }}
            >
              <div className="card-title-row">
                <span className="chart-icon">
                  <BarChart3 aria-hidden="true" />
                </span>
                <span>
                  <strong>Weekly Overview</strong>
                  <small>18 appointments</small>
                </span>
              </div>
              <div className="mini-chart" aria-hidden="true">
                {[42, 68, 54, 84, 63, 92, 76].map((height, index) => (
                  <span style={{ height: `${height}%` }} key={index} />
                ))}
              </div>
            </motion.div>
          </motion.div>
        </section>
      </main>
    </div>
  )
}

export default Landing
