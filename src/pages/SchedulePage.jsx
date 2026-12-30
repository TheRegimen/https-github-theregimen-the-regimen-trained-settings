import { Link } from 'react-router-dom'
import { Clock3, Coffee, MoonStar, SunMedium } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { schedule } from '../data/siteData'

const laneOrder = ['early', 'midday', 'evening']

const laneMeta = {
  early: {
    label: 'Sunrise',
    detail: 'Before work',
    Icon: Coffee,
  },
  midday: {
    label: 'Midday',
    detail: 'Built for flexible schedules',
    Icon: SunMedium,
  },
  evening: {
    label: 'After Work',
    detail: 'Finish strong',
    Icon: MoonStar,
  },
}

const scheduleHighlights = [
  {
    title: 'Before Work',
    value: '5:00 & 6:30 AM',
    detail: 'Strong early-week consistency for members training before the day starts.',
  },
  {
    title: 'Mid-Morning',
    value: '9:30 AM',
    detail: 'A reliable class window that works well for parents, shift workers, and flexible calendars.',
  },
  {
    title: 'After Work',
    value: '4:30 & 5:30 PM',
    detail: 'The busiest evening rhythm for members closing the day out with coached training.',
  },
  {
    title: 'Community Saturday',
    value: '9:00 AM',
    detail: 'A shared weekend workout that feels social, energetic, and easier to commit to.',
  },
]

function getLane(session) {
  if (session === 'Closed') {
    return 'closed'
  }

  if (/Community Workout/i.test(session)) {
    return 'midday'
  }

  const match = session.match(/(\d{1,2}):(\d{2})\s?(AM|PM)/i)

  if (!match) {
    return 'midday'
  }

  const [, hourText, minuteText, meridiem] = match
  let hour = Number(hourText)
  const minute = Number(minuteText)

  if (meridiem.toUpperCase() === 'PM' && hour !== 12) {
    hour += 12
  }

  if (meridiem.toUpperCase() === 'AM' && hour === 12) {
    hour = 0
  }

  const totalMinutes = hour * 60 + minute

  if (totalMinutes < 9 * 60) {
    return 'early'
  }

  if (totalMinutes < 14 * 60) {
    return 'midday'
  }

  return 'evening'
}

function buildDayLanes(day) {
  const lanes = {
    early: [],
    midday: [],
    evening: [],
  }

  day.sessions.forEach((session) => {
    const lane = getLane(session)

    if (lane !== 'closed') {
      lanes[lane].push(session)
    }
  })

  return lanes
}

export function SchedulePage() {
  return (
    <>
      <PageHero
        eyebrow="Schedule"
        title="Group class schedule"
        body="Find a coach-led group class that fits your week, with weekday morning and evening sessions and a Saturday community workout in Wylie."
        actions={
          <>
            <Link className="button" to="/contact">
              Start Here
            </Link>
            <Link className="button button--ghost" to="/services">
              Explore Group Classes
            </Link>
          </>
        }
      />

      <section className="section">
        <div className="schedule-highlight-grid">
          {scheduleHighlights.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 0.05}
              className="schedule-highlight"
            >
              <span>{item.title}</span>
              <strong>{item.value}</strong>
              <p>{item.detail}</p>
            </Reveal>
          ))}
        </div>

        <div className="schedule-studio">
          <div className="schedule-studio__header">
            <div className="schedule-studio__intro">
              <span className="eyebrow">At A Glance</span>
              <h2>Weekly Class Schedule</h2>
            </div>
            <div className="schedule-lane-legend" aria-label="Schedule lanes">
              {laneOrder.map((lane) => {
                const { Icon, label, detail } = laneMeta[lane]

                return (
                  <div key={lane} className={`schedule-lane-chip schedule-lane-chip--${lane}`}>
                    <Icon size={16} />
                    <div>
                      <strong>{label}</strong>
                      <span>{detail}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="schedule-board">
            {schedule.map((day, index) => {
              const isClosed = day.sessions.length === 1 && day.sessions[0] === 'Closed'
              const lanes = buildDayLanes(day)

              return (
                <Reveal
                  key={day.day}
                  delay={index * 0.04}
                  className={`schedule-day-row${isClosed ? ' is-closed' : ''}`}
                >
                  <div className="schedule-day-label">
                    <strong>{day.day.slice(0, 3)}</strong>
                    <span>{day.day}</span>
                  </div>

                  {isClosed ? (
                    <div className="schedule-day-closed">
                      <Clock3 size={16} />
                      <span>Closed</span>
                    </div>
                  ) : (
                    <div className="schedule-day-lanes">
                      {laneOrder.map((lane) => (
                        <div key={lane} className={`schedule-day-lane schedule-day-lane--${lane}`}>
                          {lanes[lane].length ? (
                            lanes[lane].map((session) => (
                              <span key={`${day.day}-${session}`} className="schedule-session-pill">
                                {session}
                              </span>
                            ))
                          ) : (
                            <span className="schedule-session-pill schedule-session-pill--empty">
                              -
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <Reveal className="cta-panel">
          <span className="eyebrow">Need Help Choosing A Class?</span>
          <h2>You do not have to figure out the right starting point alone.</h2>
          <p>
            If you are new to functional fitness or coming back after time
            away, reach out and the team can help you choose the best first
            step based on your schedule and experience.
          </p>
          <Link className="button" to="/contact">
            Reach Out
          </Link>
        </Reveal>
      </section>
    </>
  )
}
