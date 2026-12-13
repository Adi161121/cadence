import { useEffect, useMemo, useState } from 'react'
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Moon,
  Settings,
  Sun,
  UsersRound,
} from 'lucide-react'
import Landing, { type Theme } from './pages/Landing'
import './App.css'

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const SLOT_OPTIONS = [
  ['09:00', '09:30', '10:00', '10:30'],
  ['11:00', '11:30', '13:00', '13:30'],
  ['14:00', '14:30', '15:00', '15:30'],
]

const appointments = [
  {
    time: '09:30',
    duration: '45 min',
    title: 'Consultation',
    client: 'Client 01',
    status: 'Confirmed',
  },
  {
    time: '11:00',
    duration: '30 min',
    title: 'Follow-up',
    client: 'Client 02',
    status: 'Confirmed',
  },
  {
    time: '14:30',
    duration: '60 min',
    title: 'Appointment',
    client: 'Client 03',
    status: 'Pending',
  },
]

function getInitialTheme(): Theme {
  const queryTheme = new URLSearchParams(window.location.search).get('theme')
  if (queryTheme === 'light' || queryTheme === 'dark') {
    return queryTheme
  }

  const savedTheme = window.localStorage.getItem('cadence-theme')
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

function getRoute() {
  const route = window.location.pathname.replace(/\/$/, '')
  return route || '/'
}

function ThemeToggle({
  theme,
  onToggle,
}: {
  theme: Theme
  onToggle: () => void
}) {
  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      onClick={onToggle}
    >
      {theme === 'light' ? (
        <Moon aria-hidden="true" />
      ) : (
        <Sun aria-hidden="true" />
      )}
    </button>
  )
}

function Dashboard({
  theme,
  onToggleTheme,
  onNavigate,
}: {
  theme: Theme
  onToggleTheme: () => void
  onNavigate: (path: string) => void
}) {
  const [today] = useState(() => new Date())
  const [selectedDay, setSelectedDay] = useState(today.getDate())
  const [selectedSlot, setSelectedSlot] = useState('10:00')

  const calendar = useMemo(() => {
    const year = today.getFullYear()
    const month = today.getMonth()
    const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const previousMonthDays = new Date(year, month, 0).getDate()

    return Array.from({ length: 42 }, (_, index) => {
      const relativeDay = index - firstWeekday + 1

      if (relativeDay < 1) {
        return {
          day: previousMonthDays + relativeDay,
          currentMonth: false,
          date: new Date(year, month - 1, previousMonthDays + relativeDay),
        }
      }

      if (relativeDay > daysInMonth) {
        return {
          day: relativeDay - daysInMonth,
          currentMonth: false,
          date: new Date(year, month + 1, relativeDay - daysInMonth),
        }
      }

      return {
        day: relativeDay,
        currentMonth: true,
        date: new Date(year, month, relativeDay),
      }
    })
  }, [today])

  const visibleSlots = useMemo(() => {
    const slots = SLOT_OPTIONS.flat()
    const offset = selectedDay % slots.length
    return [...slots.slice(offset), ...slots.slice(0, offset)]
  }, [selectedDay])

  const selectedDateLabel = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(new Date(today.getFullYear(), today.getMonth(), selectedDay))

  const monthLabel = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  }).format(today)

  function selectDay(day: number) {
    setSelectedDay(day)
    setSelectedSlot('10:00')
  }

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Primary navigation">
        <a
          className="brand"
          href="/"
          aria-label="Cadence home"
          onClick={(event) => {
            event.preventDefault()
            onNavigate('/')
          }}
        >
          <span className="brand-mark">C</span>
          <span className="brand-name">Cadence</span>
        </a>

        <nav className="nav-list">
          <a className="nav-item" href="#dashboard">
            <LayoutDashboard aria-hidden="true" />
            <span>Dashboard</span>
          </a>
          <a className="nav-item active" href="#calendar" aria-current="page">
            <CalendarDays aria-hidden="true" />
            <span>Calendar</span>
          </a>
          <a className="nav-item" href="#clients">
            <UsersRound aria-hidden="true" />
            <span>Clients</span>
          </a>
        </nav>

        <div className="sidebar-footer">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a className="nav-item settings-link" href="#settings">
            <Settings aria-hidden="true" />
            <span>Settings</span>
          </a>
        </div>
      </aside>

      <main className="main-content" id="dashboard">
        <header className="page-header">
          <h1>Appointments</h1>
          <button className="primary-button" type="button">
            New booking
          </button>
        </header>

        <section className="calendar-card" id="calendar" aria-labelledby="calendar-title">
          <div className="section-header">
            <h2 id="calendar-title">{monthLabel}</h2>
            <div className="calendar-controls" aria-label="Calendar navigation">
              <button type="button" aria-label="Previous month" disabled>
                <ChevronLeft aria-hidden="true" />
              </button>
              <button type="button" aria-label="Next month" disabled>
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="calendar-grid" role="grid" aria-label={monthLabel}>
            {WEEKDAYS.map((weekday) => (
              <span className="weekday" role="columnheader" key={weekday}>
                {weekday}
              </span>
            ))}
            {calendar.map((date, index) => {
              const isSelected =
                date.currentMonth && date.day === selectedDay
              const isToday =
                date.currentMonth &&
                date.day === today.getDate()

              return (
                <button
                  className={`calendar-day${isSelected ? ' selected' : ''}${isToday ? ' today' : ''}`}
                  type="button"
                  role="gridcell"
                  aria-label={new Intl.DateTimeFormat('en-US', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                  }).format(date.date)}
                  aria-pressed={isSelected}
                  disabled={!date.currentMonth}
                  key={`${date.date.toISOString()}-${index}`}
                  onClick={() => selectDay(date.day)}
                >
                  <span>{date.day}</span>
                  {date.currentMonth && date.day % 5 === 0 && (
                    <span className="booking-dot" aria-hidden="true" />
                  )}
                </button>
              )
            })}
          </div>
        </section>

        <section className="appointments-section" aria-labelledby="appointments-title">
          <div className="section-header appointment-heading">
            <h2 id="appointments-title">Upcoming appointments</h2>
            <span className="appointment-count">3 scheduled</span>
          </div>

          <div className="appointment-list">
            {appointments.map((appointment) => (
              <article className="appointment-row" key={`${appointment.time}-${appointment.client}`}>
                <time>{appointment.time}</time>
                <div className="appointment-details">
                  <h3>{appointment.title}</h3>
                  <p>
                    {appointment.client} · {appointment.duration}
                  </p>
                </div>
                <span className={`status status-${appointment.status.toLowerCase()}`}>
                  {appointment.status}
                </span>
              </article>
            ))}
          </div>
        </section>
      </main>

      <aside className="availability-panel" aria-labelledby="availability-title">
        <div className="availability-header">
          <h2 id="availability-title">Available time slots</h2>
          <p>{selectedDateLabel}</p>
        </div>

        <div className="slot-grid" aria-label={`Available time slots for ${selectedDateLabel}`}>
          {visibleSlots.map((slot) => (
            <button
              className={`time-slot${selectedSlot === slot ? ' selected' : ''}`}
              type="button"
              aria-pressed={selectedSlot === slot}
              key={slot}
              onClick={() => setSelectedSlot(slot)}
            >
              {slot}
            </button>
          ))}
        </div>

        <div className="selection-summary" aria-live="polite">
          <span>Selected</span>
          <strong>
            {selectedDateLabel} · {selectedSlot}
          </strong>
        </div>

        <button className="confirm-button" type="button">
          Confirm booking
        </button>
      </aside>
    </div>
  )
}

function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const [route, setRoute] = useState(getRoute)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    window.localStorage.setItem('cadence-theme', theme)
  }, [theme])

  useEffect(() => {
    const handlePopState = () => setRoute(getRoute())
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  function navigate(path: string) {
    window.history.pushState({}, '', path)
    setRoute(path)
    window.scrollTo({ top: 0 })
  }

  function toggleTheme() {
    setTheme((currentTheme) =>
      currentTheme === 'light' ? 'dark' : 'light',
    )
  }

  return route === '/dashboard' ? (
    <Dashboard
      theme={theme}
      onToggleTheme={toggleTheme}
      onNavigate={navigate}
    />
  ) : (
    <Landing
      onNavigate={navigate}
    />
  )
}

export default App
