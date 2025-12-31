"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, X, ChevronLeft, ChevronRight } from "lucide-react"
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
  startOfWeek,
  endOfWeek,
} from "date-fns"

interface CalendarEvent {
  id: string
  title: string
  date: string
  description?: string
}

interface CalendarSectionProps {
  events: CalendarEvent[]
  setEvents: (events: CalendarEvent[]) => void
}

export function CalendarSection({ events = [], setEvents }: CalendarSectionProps) {
  const [currentMonth, setCurrentMonth] = useState(() => {
    const today = new Date()
    if (today.getFullYear() === 2024) {
      return new Date(2025, 0, 1)
    }
    return today
  })
  const [newEventTitle, setNewEventTitle] = useState("")
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const weekStart = startOfWeek(monthStart)
  const weekEnd = endOfWeek(monthEnd)
  const calendarDays = eachDayOfInterval({ start: weekStart, end: weekEnd })

  const addEvent = () => {
    if (!newEventTitle.trim() || !selectedDate) return
    const event: CalendarEvent = {
      id: Date.now().toString(),
      title: newEventTitle,
      date: selectedDate.toISOString(),
      description: "",
    }
    setEvents([...events, event])
    setNewEventTitle("")
    setSelectedDate(null)
  }

  const deleteEvent = (id: string) => {
    setEvents(events.filter((e) => e.id !== id))
  }

  const getDayEvents = (date: Date) => {
    return events.filter((e) => isSameDay(new Date(e.date), date))
  }

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Calendar & Schedule</h1>
        <p className="text-muted-foreground mt-2">Plan your semester 2025-2026 and track important dates</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="glow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-4">
              <CardTitle className="text-xl">{format(currentMonth, "MMMM yyyy")}</CardTitle>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                  className="hover-glow"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                  className="hover-glow"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-1">
                {weekDays.map((day) => (
                  <div key={day} className="text-center font-semibold text-sm p-2 text-muted-foreground">
                    {day}
                  </div>
                ))}
                {calendarDays.map((day) => {
                  const dayEvents = getDayEvents(day)
                  const isToday = isSameDay(day, new Date())
                  const isCurrentMonth = isSameMonth(day, currentMonth)

                  return (
                    <button
                      key={day.toISOString()}
                      onClick={() => setSelectedDate(day)}
                      className={`p-2 rounded text-sm h-24 flex flex-col items-start justify-start text-left border transition-all hover-glow ${
                        isToday
                          ? "bg-gradient-to-br from-primary to-accent text-accent-foreground border-primary"
                          : selectedDate && isSameDay(day, selectedDate)
                            ? "glow-accent"
                            : isCurrentMonth
                              ? "glow-card hover:glow-card"
                              : "opacity-30 bg-secondary/20"
                      }`}
                    >
                      <span className="font-semibold text-xs">{format(day, "d")}</span>
                      <div className="mt-1 text-xs space-y-0.5 overflow-hidden w-full">
                        {dayEvents.slice(0, 2).map((event) => (
                          <div key={event.id} className="truncate opacity-75 bg-foreground/10 px-1 rounded text-xs">
                            {event.title}
                          </div>
                        ))}
                        {dayEvents.length > 2 && <div className="text-xs opacity-50 px-1">+{dayEvents.length - 2}</div>}
                      </div>
                    </button>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="glow-accent">
            <CardHeader>
              <CardTitle className="text-base">Add Event</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Input
                placeholder="Event title..."
                value={newEventTitle}
                onChange={(e) => setNewEventTitle(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && addEvent()}
              />
              {selectedDate && (
                <div className="text-sm p-3 bg-primary/20 border border-primary/30 rounded-md text-foreground">
                  Selected: {format(selectedDate, "MMM d, yyyy")}
                </div>
              )}
              <Button onClick={addEvent} disabled={!newEventTitle.trim() || !selectedDate} className="w-full gap-2">
                <Plus className="w-4 h-4" />
                Add Event
              </Button>
            </CardContent>
          </Card>

          <Card className="glow-card">
            <CardHeader>
              <CardTitle className="text-base">Upcoming Events</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {events.length > 0 ? (
                  events
                    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                    .map((event) => (
                      <div
                        key={event.id}
                        className="flex items-start justify-between gap-2 p-2 rounded hover-glow border border-border/40 bg-secondary/20"
                      >
                        <div className="flex-1">
                          <p className="text-sm font-medium line-clamp-1">{event.title}</p>
                          <p className="text-xs text-muted-foreground">{format(new Date(event.date), "MMM d, yyyy")}</p>
                        </div>
                        <button
                          onClick={() => deleteEvent(event.id)}
                          className="p-1 hover:text-destructive transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">No events yet</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
