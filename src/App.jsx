import { useEffect, useRef, useState } from "react"
import "./App.css"

const DAY_LABELS = ["ma", "di", "wo", "do", "vr", "za", "zo"]
const STORAGE_KEY = "studyflow.assignments"
const PRIORITY_OPTIONS = [
  { value: "hoog", label: "Hoog" },
  { value: "gemiddeld", label: "Gemiddeld" },
  { value: "laag", label: "Laag" },
]
const PRIORITY_RANK = {
  laag: 1,
  gemiddeld: 2,
  hoog: 3,
}
const VALID_PRIORITIES = new Set(PRIORITY_OPTIONS.map((option) => option.value))

function normalizeAssignment(item) {
  const priority = VALID_PRIORITIES.has(item.priority)
    ? item.priority
    : "gemiddeld"
  const progress =
    typeof item.progress === "number" && Number.isFinite(item.progress)
      ? Math.min(100, Math.max(0, Math.round(item.progress)))
      : item.status === "done"
        ? 100
        : 0
  const timeSpentSeconds =
    typeof item.timeSpentSeconds === "number" &&
    Number.isFinite(item.timeSpentSeconds) &&
    item.timeSpentSeconds >= 0
      ? Math.floor(item.timeSpentSeconds)
      : 0

  return {
    ...item,
    priority,
    progress,
    timeSpentSeconds,
  }
}

function getPriorityLabel(priority) {
  const match = PRIORITY_OPTIONS.find((option) => option.value === priority)
  return match ? match.label : "Gemiddeld"
}

function formatDuration(totalSeconds, showSeconds = false) {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds || 0))
  const hours = Math.floor(safeSeconds / 3600)
  const minutes = Math.floor((safeSeconds % 3600) / 60)
  const seconds = safeSeconds % 60

  if (showSeconds) {
    const secStr = String(seconds).padStart(2, "0")
    if (hours > 0) {
      return `${hours}u ${String(minutes).padStart(2, "0")}m ${secStr}s`
    }
    return `${minutes}m ${secStr}s`
  }

  if (safeSeconds === 0) return "0 min"
  if (hours > 0 && minutes > 0) return `${hours}u ${minutes}m`
  if (hours > 0) return `${hours}u`
  if (minutes > 0) return `${minutes} min`
  return `${seconds} sec`
}

function loadAssignments() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return []
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed.map(normalizeAssignment) : []
  } catch {
    return []
  }
}

function normalizeTime24(raw) {
  const digits = raw.replace(/\D/g, "")
  if (!digits) return null
  let hours
  let minutes
  if (raw.includes(":")) {
    const [hPart = "", mPart = ""] = raw.split(":")
    hours = Number(hPart.replace(/\D/g, "").slice(0, 2) || 0)
    minutes = Number(mPart.replace(/\D/g, "").slice(0, 2) || 0)
  } else if (digits.length <= 2) {
    hours = Number(digits)
    minutes = 0
  } else if (digits.length === 3) {
    hours = Number(digits.slice(0, 1))
    minutes = Number(digits.slice(1, 3))
  } else {
    hours = Number(digits.slice(0, 2))
    minutes = Number(digits.slice(2, 4))
  }
  const h = Math.min(23, Math.max(0, hours))
  const m = Math.min(59, Math.max(0, minutes))
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`
}

function Time24Input({ value, onChange, ariaLabel }) {
  const [draft, setDraft] = useState(value)
  const [isFocused, setIsFocused] = useState(false)

  const displayValue = isFocused ? draft : value

  function handleChange(event) {
    let next = event.target.value.replace(/[^\d:]/g, "")
    const colonCount = (next.match(/:/g) || []).length
    if (colonCount > 1) return

    const digitsOnly = next.replace(/:/g, "")
    if (digitsOnly.length > 4) return

    if (!next.includes(":") && digitsOnly.length >= 3) {
      next = `${digitsOnly.slice(0, 2)}:${digitsOnly.slice(2)}`
    }

    const [hPart = "", mPart = ""] = next.split(":")
    if (hPart.length > 2 || mPart.length > 2) return
    if (hPart.length === 2 && Number(hPart) > 23) return
    if (mPart.length >= 1 && Number(mPart[0]) > 5) return
    if (mPart.length === 2 && Number(mPart) > 59) return

    setDraft(next)

    if (/^\d{2}:\d{2}$/.test(next)) {
      onChange(next)
    }
  }

  function handleFocus(event) {
    setIsFocused(true)
    setDraft(value)
    event.target.select()
  }

  function handleBlur() {
    setIsFocused(false)
    const normalized = normalizeTime24(draft)
    if (normalized) {
      onChange(normalized)
      setDraft(normalized)
    } else {
      setDraft(value)
    }
  }

  return (
    <input
      type="text"
      inputMode="numeric"
      maxLength={5}
      className="sheet__time-input"
      aria-label={ariaLabel}
      placeholder="00:00"
      value={displayValue}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onChange={handleChange}
    />
  )
}

function toDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

function parseDateKey(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number)
  return new Date(year, month - 1, day)
}

function addMonths(dateKey, delta) {
  const date = parseDateKey(dateKey)
  const targetDay = date.getDate()
  const shifted = new Date(date.getFullYear(), date.getMonth() + delta, 1)
  const lastDay = new Date(
    shifted.getFullYear(),
    shifted.getMonth() + 1,
    0,
  ).getDate()
  shifted.setDate(Math.min(targetDay, lastDay))
  return toDateKey(shifted)
}

function getWeekDays(dateKey) {
  const date = parseDateKey(dateKey)
  const mondayOffset = (date.getDay() + 6) % 7
  const monday = new Date(date)
  monday.setDate(date.getDate() - mondayOffset)

  return Array.from({ length: 7 }, (_, index) => {
    const current = new Date(monday)
    current.setDate(monday.getDate() + index)
    return {
      key: toDateKey(current),
      label: DAY_LABELS[index],
      num: current.getDate(),
    }
  })
}

function formatMonthYear(dateKey) {
  return new Intl.DateTimeFormat("nl-NL", {
    month: "long",
    year: "numeric",
  }).format(parseDateKey(dateKey))
}

function formatMonthName(dateKey) {
  return new Intl.DateTimeFormat("nl-NL", {
    month: "long",
  }).format(parseDateKey(dateKey))
}

function getMonthCells(dateKey) {
  const date = parseDateKey(dateKey)
  const year = date.getFullYear()
  const month = date.getMonth()
  const firstDay = new Date(year, month, 1)
  const leadingBlanks = (firstDay.getDay() + 6) % 7
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const cells = Array.from({ length: leadingBlanks }, (_, index) => ({
    key: `blank-${index}`,
    empty: true,
  }))

  for (let day = 1; day <= daysInMonth; day += 1) {
    const current = new Date(year, month, day)
    cells.push({
      key: toDateKey(current),
      empty: false,
      num: day,
    })
  }

  return cells
}

function formatShortDate(dateKey) {
  return new Intl.DateTimeFormat("nl-NL", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parseDateKey(dateKey))
}

function getDefaultTimeRange() {
  const now = new Date()
  const startHour = Math.min(now.getHours() + 1, 22)
  const endHour = startHour + 1
  const pad = (n) => String(n).padStart(2, "0")
  return {
    startTime: `${pad(startHour)}:00`,
    endTime: `${pad(endHour)}:00`,
  }
}

function addOneHour(timeStr) {
  const [hours, minutes] = timeStr.split(":").map(Number)
  if (hours >= 23) return "23:59"
  return `${String(hours + 1).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`
}

function subtractOneHour(timeStr) {
  const [hours, minutes] = timeStr.split(":").map(Number)
  if (hours <= 0) return "00:00"
  return `${String(hours - 1).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`
}

function updateYearDigit(year, index, delta) {
  const digits = String(year).padStart(4, "0").split("").map(Number)
  if (index === 0) {
    digits[0] = ((digits[0] - 1 + delta + 9) % 9) + 1
  } else {
    digits[index] = (digits[index] + delta + 10) % 10
  }
  return Number(digits.join(""))
}

function App() {
  const [todayKey, setTodayKey] = useState(() => toDateKey(new Date()))
  const [selectedDate, setSelectedDate] = useState(() => toDateKey(new Date()))
  const [showAllAssignments, setShowAllAssignments] = useState(false)
  const [isCalendarOpen, setIsCalendarOpen] = useState(false)
  const [isFullCalendarOpen, setIsFullCalendarOpen] = useState(false)
  const [isYearPickerOpen, setIsYearPickerOpen] = useState(false)
  const [fullCalendarYear, setFullCalendarYear] = useState(() =>
    parseDateKey(toDateKey(new Date())).getFullYear(),
  )
  const fullCalBodyRef = useRef(null)
  const [calendarMonth, setCalendarMonth] = useState(() =>
    toDateKey(new Date()),
  )

  const [assignments, setAssignments] = useState(loadAssignments)
  const [editingId, setEditingId] = useState(null)
  const [title, setTitle] = useState("")
  const [subject, setSubject] = useState("")
  const [description, setDescription] = useState("")
  const [startTime, setStartTime] = useState(() => getDefaultTimeRange().startTime)
  const [endTime, setEndTime] = useState(() => getDefaultTimeRange().endTime)
  const [priority, setPriority] = useState("gemiddeld")
  const [progress, setProgress] = useState(0)
  const [timeHours, setTimeHours] = useState("0")
  const [timeMinutes, setTimeMinutes] = useState("0")
  const [activeTimerId, setActiveTimerId] = useState(null)
  const [sheetDragY, setSheetDragY] = useState(0)
  const [isSheetDragging, setIsSheetDragging] = useState(false)
  const sheetRef = useRef(null)
  const dragStateRef = useRef({
    active: false,
    dragging: false,
    pointerId: null,
    startY: 0,
    startTime: 0,
    fromHandle: false,
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(assignments))
    } catch {
      // Ignore storage errors (e.g. private browsing / full quota)
    }
  }, [assignments])

  useEffect(() => {
    if (activeTimerId === null) return
    const intervalId = setInterval(() => {
      setAssignments((prev) =>
        prev.map((item) =>
          item.id === activeTimerId
            ? { ...item, timeSpentSeconds: (item.timeSpentSeconds || 0) + 1 }
            : item,
        ),
      )
    }, 1000)
    return () => clearInterval(intervalId)
  }, [activeTimerId])

  useEffect(() => {
    function syncToday() {
      const nextToday = toDateKey(new Date())
      setTodayKey((prevToday) => {
        if (prevToday !== nextToday) {
          setSelectedDate((prevSelected) =>
            prevSelected === prevToday ? nextToday : prevSelected,
          )
        }
        return nextToday
      })
    }

    const now = new Date()
    const nextMidnight = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1,
      0,
      0,
      0,
      50,
    )
    const timeoutId = setTimeout(syncToday, nextMidnight - now)
    document.addEventListener("visibilitychange", syncToday)

    return () => {
      clearTimeout(timeoutId)
      document.removeEventListener("visibilitychange", syncToday)
    }
  }, [todayKey])

  useEffect(() => {
    if (!isFullCalendarOpen) return
    const selected = parseDateKey(selectedDate)
    const targetMonth =
      selected.getFullYear() === fullCalendarYear ? selected.getMonth() : 0
    const section = fullCalBodyRef.current?.querySelector(
      `[data-month="${targetMonth}"]`,
    )
    section?.scrollIntoView({ block: "start" })
  }, [isFullCalendarOpen, fullCalendarYear, selectedDate])

  function handleStartTimeChange(nextTime) {
    if (!nextTime) return
    if (nextTime === "23:59") {
      setStartTime("23:58")
      setEndTime("23:59")
      return
    }
    setStartTime(nextTime)
    if (nextTime >= endTime) {
      setEndTime(addOneHour(nextTime))
    }
  }

  function handleEndTimeChange(nextTime) {
    if (!nextTime) return
    if (nextTime === "00:00") {
      setStartTime("00:00")
      setEndTime("00:01")
      return
    }
    setEndTime(nextTime)
    if (nextTime <= startTime) {
      setStartTime(subtractOneHour(nextTime))
    }
  }

  function resetForm() {
    const defaultTimes = getDefaultTimeRange()
    setEditingId(null)
    setTitle("")
    setSubject("")
    setDescription("")
    setStartTime(defaultTimes.startTime)
    setEndTime(defaultTimes.endTime)
    setPriority("gemiddeld")
    setProgress(0)
    setTimeHours("0")
    setTimeMinutes("0")
  }

  function openAddSheet() {
    resetForm()
    setCalendarMonth(selectedDate)
    setIsCalendarOpen(true)
  }

  function openEditSheet(assignment) {
    if (activeTimerId === assignment.id) {
      setActiveTimerId(null)
    }
    const totalMinutes = Math.floor((assignment.timeSpentSeconds || 0) / 60)
    setEditingId(assignment.id)
    setSelectedDate(assignment.deadline)
    setCalendarMonth(assignment.deadline)
    setTitle(assignment.title)
    setSubject(assignment.subject === "Algemeen" ? "" : assignment.subject)
    setDescription(assignment.description || "")
    setStartTime(assignment.startTime || getDefaultTimeRange().startTime)
    setEndTime(assignment.endTime || getDefaultTimeRange().endTime)
    setPriority(assignment.priority || "gemiddeld")
    setProgress(assignment.progress ?? 0)
    setTimeHours(String(Math.floor(totalMinutes / 60)))
    setTimeMinutes(String(totalMinutes % 60))
    setIsCalendarOpen(true)
  }

  function handleSaveAssignment(event) {
    event.preventDefault()
    const trimmedTitle = title.trim()
    if (!trimmedTitle) return

    const hours = Math.max(0, Number.parseInt(timeHours, 10) || 0)
    const minutes = Math.max(0, Number.parseInt(timeMinutes, 10) || 0)
    const timeSpentSeconds = hours * 3600 + minutes * 60
    const safeProgress = Math.min(100, Math.max(0, Math.round(Number(progress) || 0)))

    if (editingId !== null) {
      setAssignments((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                subject: subject.trim() || "Algemeen",
                title: trimmedTitle,
                description: description.trim(),
                startTime,
                endTime,
                deadline: selectedDate,
                priority,
                progress: safeProgress,
                timeSpentSeconds,
              }
            : item,
        ),
      )
      closeCalendar()
      return
    }

    const newAssignment = {
      id: Date.now(),
      subject: subject.trim() || "Algemeen",
      title: trimmedTitle,
      description: description.trim(),
      startTime,
      endTime,
      deadline: selectedDate,
      status: "open",
      priority,
      progress: safeProgress,
      timeSpentSeconds,
    }

    setAssignments((prev) => [...prev, newAssignment])
    resetForm()
    setShowAllAssignments(false)
  }

  function handleToggleDone(id) {
    setAssignments((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === "done" ? "open" : "done" }
          : item,
      ),
    )
  }

  function handleProgressChange(id, nextProgress) {
    const safeProgress = Math.min(100, Math.max(0, Math.round(Number(nextProgress) || 0)))
    setAssignments((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, progress: safeProgress } : item,
      ),
    )
  }

  function handleToggleTimer(id) {
    setActiveTimerId((current) => (current === id ? null : id))
  }

  function closeCalendar() {
    setIsCalendarOpen(false)
    setSheetDragY(0)
    setIsSheetDragging(false)
    dragStateRef.current.active = false
    dragStateRef.current.dragging = false
    if (editingId !== null) {
      resetForm()
    }
  }

  function handleSheetPointerDown(event) {
    if (event.pointerType === "mouse" && event.button !== 0) return
    if (event.target.closest("input, select, textarea")) return

    const fromHandle = Boolean(event.target.closest(".sheet__handle-wrap"))
    const atTop = !sheetRef.current || sheetRef.current.scrollTop <= 0
    if (!fromHandle && !atTop) return

    dragStateRef.current = {
      active: true,
      dragging: false,
      pointerId: event.pointerId,
      startY: event.clientY,
      startTime: Date.now(),
      fromHandle,
    }
  }

  function handleSheetPointerMove(event) {
    const drag = dragStateRef.current
    if (!drag.active || event.pointerId !== drag.pointerId) return

    const deltaY = event.clientY - drag.startY

    if (!drag.dragging) {
      if (deltaY < 8) {
        if (deltaY < -8 && !drag.fromHandle) {
          drag.active = false
        }
        return
      }
      if (!drag.fromHandle && sheetRef.current && sheetRef.current.scrollTop > 0) {
        drag.active = false
        return
      }
      drag.dragging = true
      setIsSheetDragging(true)
      event.currentTarget.setPointerCapture(event.pointerId)
    }

    setSheetDragY(Math.max(0, deltaY))
  }

  function handleSheetPointerEnd(event) {
    const drag = dragStateRef.current
    if (!drag.active || event.pointerId !== drag.pointerId) return

    const wasDragging = drag.dragging
    const deltaY = Math.max(0, event.clientY - drag.startY)
    const elapsed = Math.max(1, Date.now() - drag.startTime)
    const velocity = deltaY / elapsed

    drag.active = false
    drag.dragging = false
    setIsSheetDragging(false)

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }

    if (wasDragging && (deltaY > 100 || (deltaY > 40 && velocity > 0.5))) {
      closeCalendar()
    } else {
      setSheetDragY(0)
    }
  }

  function handleSheetPointerCancel(event) {
    const drag = dragStateRef.current
    if (!drag.active || event.pointerId !== drag.pointerId) return
    drag.active = false
    drag.dragging = false
    setIsSheetDragging(false)
    setSheetDragY(0)
  }

  const weekDays = getWeekDays(selectedDate)
  const datePriorityMap = new Map()
  for (const item of assignments) {
    const itemPriority = item.priority || "gemiddeld"
    const current = datePriorityMap.get(item.deadline)
    if (!current || PRIORITY_RANK[itemPriority] > PRIORITY_RANK[current]) {
      datePriorityMap.set(item.deadline, itemPriority)
    }
  }
  const visibleAssignments = showAllAssignments
    ? [...assignments].sort((a, b) => a.deadline.localeCompare(b.deadline))
    : assignments.filter((item) => item.deadline === selectedDate)
  const doneCount = assignments.filter((item) => item.status === "done").length

  return (
    <main className="home">
      <div className="home__calendar-header">
        <div className="home__month-nav">
          <button
            type="button"
            className="home__nav-btn"
            onClick={() => setSelectedDate(addMonths(selectedDate, -1))}
            aria-label="Vorige maand"
          >
            ‹
          </button>
          <button
            type="button"
            className="home__month"
            aria-label="Open volledig kalenderoverzicht"
            onClick={() => {
              setFullCalendarYear(parseDateKey(selectedDate).getFullYear())
              setIsFullCalendarOpen(true)
            }}
          >
            {formatMonthYear(selectedDate)}
          </button>
          <button
            type="button"
            className="home__nav-btn"
            onClick={() => setSelectedDate(addMonths(selectedDate, 1))}
            aria-label="Volgende maand"
          >
            ›
          </button>
        </div>

        <button
          type="button"
          className="home__date-jump"
          aria-label="Kies datum en voeg opdracht toe"
          onClick={openAddSheet}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
      </div>

      <ul className="home__days" aria-label="Week">
        {weekDays.map((day) => {
          const isSelected = day.key === selectedDate
          const isToday = day.key === todayKey
          const dayPriority = datePriorityMap.get(day.key)
          return (
            <li
              key={day.key}
              className={isSelected ? "home__day--today" : undefined}
            >
              <button
                type="button"
                className="home__day-btn"
                onClick={() => {
                  setSelectedDate(day.key)
                  setShowAllAssignments(false)
                }}
                aria-pressed={isSelected}
                aria-current={isToday ? "date" : undefined}
              >
                <span className="home__today-slot" aria-hidden="true">
                  {isToday && <span className="home__today-dot" />}
                </span>
                <span className="home__day-label">{day.label}</span>
                <span className="home__day-num">{day.num}</span>
                {dayPriority && (
                  <span
                    className={`home__day-dot priority-dot--${dayPriority}`}
                    aria-hidden="true"
                  />
                )}
              </button>
            </li>
          )
        })}
      </ul>

      <div className="home__tasks-header">
        <div>
          <h2 className="home__section-title">
            {showAllAssignments
              ? "Alle opdrachten"
              : `Opdrachten · ${formatShortDate(selectedDate)}`}
          </h2>
          <p className="home__progress">
            Afgerond: {doneCount} / {assignments.length}
          </p>
        </div>

        <button
          type="button"
          className="home__view-toggle"
          onClick={() => setShowAllAssignments(!showAllAssignments)}
        >
          {showAllAssignments ? "Deze dag" : "Alles"}
        </button>
      </div>

      {visibleAssignments.length === 0 ? (
        <p className="home__empty">
          {showAllAssignments
            ? "Nog geen opdrachten toegevoegd."
            : "Geen opdrachten op deze datum."}
        </p>
      ) : (
        <ul className="home__tasks">
          {visibleAssignments.map((assignment) => {
            const isDone = assignment.status === "done"
            const isTimerRunning = activeTimerId === assignment.id
            const itemPriority = assignment.priority || "gemiddeld"
            const itemProgress = assignment.progress ?? 0
            return (
              <li
                key={assignment.id}
                className={`home__task${isDone ? " home__task--done" : ""}`}
              >
                <div className="home__task-row">
                  <div className="home__task-main">
                    <div className="home__task-heading">
                      <p className="home__task-title">{assignment.title}</p>
                      <span
                        className={`home__priority-badge home__priority-badge--${itemPriority}`}
                      >
                        {getPriorityLabel(itemPriority)}
                      </span>
                    </div>
                    {assignment.description && (
                      <p className="home__task-description">
                        {assignment.description}
                      </p>
                    )}
                    <p className="home__task-meta">
                      {assignment.subject} · {formatShortDate(assignment.deadline)} ·{" "}
                      {assignment.startTime}–{assignment.endTime}
                    </p>
                  </div>
                  <div className="home__task-actions">
                    <button
                      type="button"
                      className="home__task-edit"
                      onClick={() => openEditSheet(assignment)}
                    >
                      Bewerken
                    </button>
                    <button
                      type="button"
                      className="home__task-toggle"
                      onClick={() => handleToggleDone(assignment.id)}
                    >
                      {isDone ? "Afgerond" : "Markeer afgerond"}
                    </button>
                  </div>
                </div>

                <div className="home__task-details">
                  <div className="home__task-progress">
                    <div className="home__task-progress-header">
                      <span className="home__task-detail-label">Voortgang</span>
                      <span className="home__task-progress-value">
                        {itemProgress}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="5"
                      className="home__progress-slider"
                      style={{
                        background: `linear-gradient(to right, var(--accent) ${itemProgress}%, #2a2a2a ${itemProgress}%)`,
                      }}
                      aria-label={`Voortgang voor ${assignment.title}`}
                      value={itemProgress}
                      onChange={(event) =>
                        handleProgressChange(assignment.id, event.target.value)
                      }
                    />
                  </div>

                  <div className="home__task-time">
                    <span className="home__task-time-value">
                      Tijd:{" "}
                      <strong>
                        {formatDuration(
                          assignment.timeSpentSeconds,
                          isTimerRunning,
                        )}
                      </strong>
                    </span>
                    <button
                      type="button"
                      className={`home__timer-btn${isTimerRunning ? " home__timer-btn--active" : ""}`}
                      onClick={() => handleToggleTimer(assignment.id)}
                    >
                      {isTimerRunning ? "Pauzeer" : "Start timer"}
                    </button>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}

      {isFullCalendarOpen && (
        <div className="fullcal-overlay">
          {isYearPickerOpen && (
            <div
              className="fullcal__year-backdrop"
              aria-hidden="true"
              onClick={() => setIsYearPickerOpen(false)}
            />
          )}
          <section
            className="fullcal"
            role="dialog"
            aria-modal="true"
            aria-label="Volledig kalenderoverzicht"
          >
            <header className="fullcal__header">
              <button
                type="button"
                className="fullcal__back"
                onClick={() => {
                  setIsYearPickerOpen(false)
                  setIsFullCalendarOpen(false)
                }}
              >
                ‹ Terug
              </button>

              <div className="fullcal__year-nav">
                <button
                  type="button"
                  className="fullcal__year-label"
                  aria-label="Kies een jaar"
                  aria-expanded={isYearPickerOpen}
                  onClick={() => setIsYearPickerOpen((open) => !open)}
                >
                  {fullCalendarYear}
                </button>

                {isYearPickerOpen && (
                  <div className="fullcal__year-stepper">
                    {String(fullCalendarYear)
                      .padStart(4, "0")
                      .split("")
                      .map((digit, index) => (
                        <div key={index} className="fullcal__digit-col">
                          <button
                            type="button"
                            className="fullcal__year-arrow"
                            aria-label={`Cijfer ${index + 1} omhoog`}
                            onClick={() =>
                              setFullCalendarYear((year) =>
                                updateYearDigit(year, index, 1),
                              )
                            }
                          >
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M18 15l-6-6-6 6" />
                            </svg>
                          </button>
                          <button
                            type="button"
                            className="fullcal__digit-value"
                            aria-label="Jaarkiezer sluiten"
                            onClick={() => setIsYearPickerOpen(false)}
                          >
                            {digit}
                          </button>
                          <button
                            type="button"
                            className="fullcal__year-arrow"
                            aria-label={`Cijfer ${index + 1} omlaag`}
                            onClick={() =>
                              setFullCalendarYear((year) =>
                                updateYearDigit(year, index, -1),
                              )
                            }
                          >
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M6 9l6 6 6-6" />
                            </svg>
                          </button>
                        </div>
                      ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                className="home__date-jump"
                aria-label="Opdracht toevoegen"
                onClick={openAddSheet}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </header>

            <div className="fullcal__weekdays" aria-hidden="true">
              {DAY_LABELS.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>

            <div className="fullcal__body" ref={fullCalBodyRef}>
              {Array.from({ length: 12 }, (_, monthIndex) => {
                const monthKey = `${fullCalendarYear}-${String(monthIndex + 1).padStart(2, "0")}-01`
                const todayDate = parseDateKey(todayKey)
                const isCurrentMonth =
                  todayDate.getFullYear() === fullCalendarYear &&
                  todayDate.getMonth() === monthIndex
                const cells = getMonthCells(monthKey)

                return (
                  <div
                    key={monthKey}
                    className="fullcal__month"
                    data-month={monthIndex}
                  >
                    <h2
                      className={`fullcal__month-title${isCurrentMonth ? " fullcal__month-title--current" : ""}`}
                    >
                      {formatMonthName(monthKey)}
                    </h2>
                    <div className="fullcal__grid">
                      {cells.map((cell) => {
                        if (cell.empty) {
                          return (
                            <span key={cell.key} className="fullcal__empty" />
                          )
                        }
                        const isToday = cell.key === todayKey
                        const isSelected = cell.key === selectedDate
                        const dayPriority = datePriorityMap.get(cell.key)

                        return (
                          <button
                            key={cell.key}
                            type="button"
                            className={`fullcal__day${isToday ? " fullcal__day--today" : ""}${isSelected ? " fullcal__day--selected" : ""}`}
                            aria-current={isToday ? "date" : undefined}
                            aria-pressed={isSelected}
                            onClick={() => {
                              setSelectedDate(cell.key)
                              setShowAllAssignments(false)
                              setIsFullCalendarOpen(false)
                            }}
                          >
                            <span className="fullcal__day-num">{cell.num}</span>
                            <span className="fullcal__dot-slot" aria-hidden="true">
                              {dayPriority && (
                                <span
                                  className={`fullcal__task-dot priority-dot--${dayPriority}`}
                                />
                              )}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>

            <footer className="fullcal__footer">
              <button
                type="button"
                className="fullcal__today-pill"
                onClick={() => {
                  const todayDate = parseDateKey(todayKey)
                  setSelectedDate(todayKey)
                  setFullCalendarYear(todayDate.getFullYear())
                  setIsYearPickerOpen(false)
                  const section = fullCalBodyRef.current?.querySelector(
                    `[data-month="${todayDate.getMonth()}"]`,
                  )
                  section?.scrollIntoView({ behavior: "smooth", block: "start" })
                }}
              >
                Vandaag
              </button>
            </footer>
          </section>
        </div>
      )}

      {isCalendarOpen && (
        <div
          className="sheet-backdrop"
          onClick={closeCalendar}
        >
          <section
            ref={sheetRef}
            className={`sheet${isSheetDragging ? " sheet--dragging" : ""}`}
            style={
              sheetDragY > 0
                ? { transform: `translate(-50%, ${sheetDragY}px)` }
                : undefined
            }
            role="dialog"
            aria-modal="true"
            aria-label="Datum kiezen en opdracht toevoegen"
            onClick={(event) => event.stopPropagation()}
            onPointerDown={handleSheetPointerDown}
            onPointerMove={handleSheetPointerMove}
            onPointerUp={handleSheetPointerEnd}
            onPointerCancel={handleSheetPointerCancel}
          >
            <div className="sheet__handle-wrap" aria-hidden="true">
              <div className="sheet__handle" />
            </div>

            <header className="sheet__header">
              <div className="sheet__month-controls">
                <button
                  type="button"
                  className="home__nav-btn"
                  onClick={() => setCalendarMonth(addMonths(calendarMonth, -1))}
                  aria-label="Vorige maand"
                >
                  ‹
                </button>
                <span className="sheet__month-label">
                  {formatMonthYear(calendarMonth)}
                </span>
                <button
                  type="button"
                  className="home__nav-btn"
                  onClick={() => setCalendarMonth(addMonths(calendarMonth, 1))}
                  aria-label="Volgende maand"
                >
                  ›
                </button>
              </div>

              <button
                type="button"
                className="sheet__close"
                onClick={closeCalendar}
                aria-label="Kalender sluiten"
              >
                ×
              </button>
            </header>

            <div className="sheet__quick-row">
              <button
                type="button"
                className="sheet__today-btn"
                onClick={() => {
                  setSelectedDate(todayKey)
                  setCalendarMonth(todayKey)
                  setShowAllAssignments(false)
                }}
              >
                Vandaag
              </button>
            </div>

            <div className="sheet__weekdays" aria-hidden="true">
              {DAY_LABELS.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>

            <div className="sheet__grid">
              {getMonthCells(calendarMonth).map((cell) => {
                if (cell.empty) {
                  return <span key={cell.key} className="sheet__cell-empty" />
                }
                const isSelected = cell.key === selectedDate
                const isToday = cell.key === todayKey
                const dayPriority = datePriorityMap.get(cell.key)

                return (
                  <button
                    key={cell.key}
                    type="button"
                    className={`sheet__day${isSelected ? " sheet__day--selected" : ""}${isToday ? " sheet__day--today" : ""}`}
                    onClick={() => {
                      setSelectedDate(cell.key)
                      setShowAllAssignments(false)
                    }}
                    aria-pressed={isSelected}
                    aria-current={isToday ? "date" : undefined}
                  >
                    <span className="sheet__dot-slot" aria-hidden="true">
                      {isToday && <span className="sheet__today-dot" />}
                    </span>
                    <span className="sheet__day-num">{cell.num}</span>
                    <span className="sheet__dot-slot" aria-hidden="true">
                      {dayPriority && (
                        <span
                          className={`sheet__task-dot priority-dot--${dayPriority}`}
                        />
                      )}
                    </span>
                  </button>
                )
              })}
            </div>

            <form className="sheet__form" onSubmit={handleSaveAssignment}>
              <h3 className="sheet__form-title">
                {editingId !== null ? "Opdracht bewerken" : "Opdracht toevoegen"}{" "}
                · {formatShortDate(selectedDate)}
              </h3>
              <input
                type="text"
                className="sheet__input"
                placeholder="Opdracht..."
                aria-label="Opdracht"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                required
              />
              <input
                type="text"
                className="sheet__input"
                placeholder="Vak (optioneel)"
                aria-label="Vak"
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
              />
              <input
                type="text"
                className="sheet__input"
                placeholder="Omschrijving (optioneel)"
                aria-label="Omschrijving"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
              />

              <div className="sheet__schedule">
                <div className="sheet__schedule-row">
                  <span className="sheet__schedule-label">Begin:</span>
                  <div className="sheet__schedule-pills">
                    <Time24Input
                      ariaLabel="Begintijd"
                      value={startTime}
                      onChange={handleStartTimeChange}
                    />
                  </div>
                </div>

                <div className="sheet__schedule-row">
                  <span className="sheet__schedule-label">Einde:</span>
                  <div className="sheet__schedule-pills">
                    <Time24Input
                      ariaLabel="Eindtijd"
                      value={endTime}
                      onChange={handleEndTimeChange}
                    />
                  </div>
                </div>

                <div className="sheet__schedule-row">
                  <span className="sheet__schedule-label">Prioriteit:</span>
                  <div
                    className="sheet__priority-group"
                    role="group"
                    aria-label="Prioriteit"
                  >
                    {PRIORITY_OPTIONS.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        className={`sheet__priority-btn sheet__priority-btn--${option.value}${priority === option.value ? " sheet__priority-btn--active" : ""}`}
                        aria-pressed={priority === option.value}
                        onClick={() => setPriority(option.value)}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="sheet__schedule-row sheet__schedule-row--stack">
                  <div className="sheet__progress-top">
                    <span className="sheet__schedule-label">Voortgang:</span>
                    <span className="sheet__progress-value">{progress}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    className="sheet__progress-slider"
                    style={{
                      background: `linear-gradient(to right, var(--accent) ${progress}%, #2a2a2a ${progress}%)`,
                    }}
                    aria-label="Voortgangspercentage"
                    value={progress}
                    onChange={(event) => setProgress(Number(event.target.value))}
                  />
                </div>

                <div className="sheet__schedule-row">
                  <span className="sheet__schedule-label">Tijd besteed:</span>
                  <div className="sheet__duration-inputs">
                    <label className="sheet__duration-field">
                      <input
                        type="number"
                        min="0"
                        max="999"
                        inputMode="numeric"
                        className="sheet__duration-input"
                        aria-label="Uren besteed"
                        value={timeHours}
                        onChange={(event) => setTimeHours(event.target.value)}
                      />
                      <span>u</span>
                    </label>
                    <label className="sheet__duration-field">
                      <input
                        type="number"
                        min="0"
                        max="59"
                        inputMode="numeric"
                        className="sheet__duration-input"
                        aria-label="Minuten besteed"
                        value={timeMinutes}
                        onChange={(event) => setTimeMinutes(event.target.value)}
                      />
                      <span>min</span>
                    </label>
                  </div>
                </div>
              </div>

              <button type="submit" className="sheet__save">
                {editingId !== null
                  ? "Wijzigingen opslaan"
                  : "Opdracht toevoegen"}
              </button>
            </form>
          </section>
        </div>
      )}
    </main>
  )
}

export default App
