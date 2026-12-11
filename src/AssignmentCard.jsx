import { useEffect, useRef, useState } from "react"
import {
  BookOpen,
  Calendar,
  Check,
  MoreHorizontal,
  Pause,
  Pencil,
  Play,
  Trash2,
} from "lucide-react"
import "./AssignmentCard.css"

function AssignmentCard({
  assignment,
  isDone,
  isTimerRunning,
  priority,
  priorityLabel,
  progress,
  formattedDate,
  formattedDueDate,
  isOverdue,
  formattedDuration,
  isMenuOpen,
  onToggleMenu,
  onCloseMenu,
  onEdit,
  onDelete,
  onToggleDone,
  onProgressChange,
  onToggleTimer,
}) {
  const menuTriggerRef = useRef(null)

  function handleMenuKeyDown(event) {
    if (event.key === "Escape") {
      onCloseMenu()
      menuTriggerRef.current?.focus()
    }
  }

  return (
    <li
      className={`assignment-card${isDone ? " assignment-card--done" : ""}${
        isTimerRunning ? " assignment-card--running" : ""
      }`}
    >
      <div className="assignment-card__top">
        <div className="assignment-card__title-group">
          <button
            type="button"
            className={`assignment-card__check${
              isDone ? " assignment-card__check--done" : ""
            }`}
            aria-label={
              isDone
                ? `Markeer ${assignment.title} als openstaand`
                : `Markeer ${assignment.title} als afgerond`
            }
            aria-pressed={isDone}
            onClick={onToggleDone}
          >
            {isDone && <Check size={12} strokeWidth={3} aria-hidden="true" />}
          </button>

          <div className="assignment-card__title-wrap">
            <p className="assignment-card__title">{assignment.title}</p>
            {assignment.description && (
              <p className="assignment-card__desc">{assignment.description}</p>
            )}
          </div>
        </div>

        <div className="assignment-card__right-top">
          <span
            className="assignment-card__priority"
            title={`Prioriteit: ${priorityLabel}`}
          >
            <span
              className={`assignment-card__priority-dot assignment-card__priority-dot--${priority}`}
              aria-hidden="true"
            />
            <span>{priorityLabel}</span>
          </span>

          <div
            className="assignment-card__menu"
            data-assignment-menu
            onKeyDown={handleMenuKeyDown}
          >
            <button
              ref={menuTriggerRef}
              type="button"
              className={`assignment-card__menu-trigger${
                isMenuOpen ? " assignment-card__menu-trigger--open" : ""
              }`}
              aria-label={`Acties voor ${assignment.title}`}
              aria-expanded={isMenuOpen}
              aria-haspopup="menu"
              onClick={onToggleMenu}
            >
              <MoreHorizontal size={16} strokeWidth={2} aria-hidden="true" />
            </button>

            {isMenuOpen && (
              <div className="assignment-card__menu-popover" role="menu">
                <button
                  type="button"
                  role="menuitem"
                  className="assignment-card__menu-item"
                  onClick={onEdit}
                >
                  <Pencil size={14} strokeWidth={2} aria-hidden="true" />
                  <span>Bewerken</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className="assignment-card__menu-item assignment-card__menu-item--danger"
                  onClick={onDelete}
                >
                  <Trash2 size={14} strokeWidth={2} aria-hidden="true" />
                  <span>Verwijder</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="assignment-card__meta">
        <span className="assignment-card__meta-item">
          <BookOpen size={12} strokeWidth={2} aria-hidden="true" />
          <span>{assignment.subject}</span>
        </span>
        <span className="assignment-card__meta-item assignment-card__tabular">
          <Calendar size={12} strokeWidth={2} aria-hidden="true" />
          <span>
            {formattedDate} · {assignment.startTime}–{assignment.endTime}
          </span>
        </span>
        <span
          className={`assignment-card__meta-item assignment-card__due${
            isOverdue ? " assignment-card__due--overdue" : ""
          }`}
        >
          Inleveren {formattedDueDate}
        </span>
      </div>

      <div className="assignment-card__footer">
        <div className="assignment-card__timer">
          <button
            type="button"
            className={`assignment-card__play-btn${
              isTimerRunning ? " assignment-card__play-btn--active" : ""
            }`}
            onClick={onToggleTimer}
            aria-label={
              isTimerRunning
                ? `Pauzeer timer voor ${assignment.title}`
                : `Start timer voor ${assignment.title}`
            }
            aria-pressed={isTimerRunning}
          >
            {isTimerRunning ? (
              <Pause size={13} strokeWidth={2.5} aria-hidden="true" />
            ) : (
              <Play size={13} strokeWidth={2.5} aria-hidden="true" />
            )}
          </button>

          <div className="assignment-card__timer-meta">
            <span className="assignment-card__micro-label">
              {isTimerRunning ? (
                <>
                  <span
                    className="assignment-card__live-dot"
                    aria-hidden="true"
                  />
                  Bezig
                </>
              ) : (
                "Studietijd"
              )}
            </span>
            <span className="assignment-card__duration assignment-card__tabular">
              {formattedDuration}
            </span>
          </div>
        </div>

        <div className="assignment-card__progress">
          <div className="assignment-card__progress-head">
            <span className="assignment-card__micro-label">Voortgang</span>
            <span className="assignment-card__pct assignment-card__tabular">
              {progress}%
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            step="5"
            className="assignment-card__slider"
            style={{ "--fill": `${progress}%` }}
            aria-label={`Voortgang voor ${assignment.title}`}
            value={progress}
            onChange={(event) => onProgressChange(event.target.value)}
          />
        </div>
      </div>

      <div className="assignment-card__ambient-bar" aria-hidden="true">
        <div
          className="assignment-card__ambient-fill"
          style={{ width: `${progress}%` }}
        />
      </div>
    </li>
  )
}

export function AssignmentList({
  assignments,
  activeTimerId,
  getPriorityLabel,
  formatShortDate,
  formatDueDate,
  todayKey,
  formatDuration,
  onEdit,
  onDelete,
  onToggleDone,
  onProgressChange,
  onToggleTimer,
}) {
  const [openMenuId, setOpenMenuId] = useState(null)

  useEffect(() => {
    if (openMenuId === null) return undefined

    function handlePointerDown(event) {
      if (
        event.target instanceof Element &&
        event.target.closest("[data-assignment-menu]")
      ) {
        return
      }
      setOpenMenuId(null)
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setOpenMenuId(null)
      }
    }

    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [openMenuId])

  return (
    <ul className="home__tasks assignment-list">
      {assignments.map((assignment) => {
        const isDone = assignment.status === "done"
        const isTimerRunning = activeTimerId === assignment.id
        const priority = assignment.priority || "gemiddeld"
        const progress = assignment.progress ?? 0
        const dueDate = assignment.dueDate || assignment.deadline

        return (
          <AssignmentCard
            key={assignment.id}
            assignment={assignment}
            isDone={isDone}
            isTimerRunning={isTimerRunning}
            priority={priority}
            priorityLabel={getPriorityLabel(priority)}
            progress={progress}
            formattedDate={formatShortDate(assignment.deadline)}
            formattedDueDate={formatDueDate(dueDate)}
            isOverdue={!isDone && dueDate < todayKey}
            formattedDuration={formatDuration(
              assignment.timeSpentSeconds,
              isTimerRunning,
            )}
            isMenuOpen={openMenuId === assignment.id}
            onToggleMenu={() =>
              setOpenMenuId((current) =>
                current === assignment.id ? null : assignment.id,
              )
            }
            onCloseMenu={() => setOpenMenuId(null)}
            onEdit={() => {
              setOpenMenuId(null)
              onEdit(assignment)
            }}
            onDelete={() => {
              setOpenMenuId(null)
              onDelete(assignment.id)
            }}
            onToggleDone={() => onToggleDone(assignment.id)}
            onProgressChange={(next) => onProgressChange(assignment.id, next)}
            onToggleTimer={() => onToggleTimer(assignment.id)}
          />
        )
      })}
    </ul>
  )
}
