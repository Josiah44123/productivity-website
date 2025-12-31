"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Trash2, Check, ChevronDown, ChevronRight } from "lucide-react"
import { format } from "date-fns"

interface Task {
  id: string
  title: string
  subject: string
  description?: string
  dueDate: string
  priority: "low" | "medium" | "high"
  urgency: "minor" | "moderate" | "critical"
  category: "major-subject" | "minor-subject" | "hobby" | "extracurricular" | "organization"
  completed: boolean
  subtasks?: Task[]
  expanded?: boolean
}

interface TasksSectionProps {
  tasks: Task[]
  setTasks: (tasks: Task[]) => void
}

export function TasksSection({ tasks = [], setTasks }: TasksSectionProps) {
  const [newTask, setNewTask] = useState("")
  const [selectedSubject, setSelectedSubject] = useState("All")
  const [expandedTasks, setExpandedTasks] = useState<Set<string>>(new Set())
  const [newUrgency, setNewUrgency] = useState<"minor" | "moderate" | "critical">("moderate")
  const [newCategory, setNewCategory] = useState<
    "major-subject" | "minor-subject" | "hobby" | "extracurricular" | "organization"
  >("major-subject")

  const subjects = Array.from(new Set(tasks.map((t) => t.subject)))

  const addTask = () => {
    if (!newTask.trim()) return
    const task: Task = {
      id: Date.now().toString(),
      title: newTask,
      subject: selectedSubject === "All" ? "General" : selectedSubject,
      dueDate: new Date().toISOString(),
      priority: "medium",
      urgency: newUrgency,
      category: newCategory,
      completed: false,
      subtasks: [],
      expanded: false,
    }
    setTasks([...tasks, task])
    setNewTask("")
  }

  const toggleTask = (id: string) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedTasks)
    if (newExpanded.has(id)) {
      newExpanded.delete(id)
    } else {
      newExpanded.add(id)
    }
    setExpandedTasks(newExpanded)
  }

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  const filteredTasks = selectedSubject === "All" ? tasks : tasks.filter((t) => t.subject === selectedSubject)

  const getUrgencyStyle = (urgency: string) => {
    if (!urgency) return ""
    switch (urgency) {
      case "critical":
        return "bg-red-500/10 text-red-500 border border-red-500/30"
      case "moderate":
        return "bg-yellow-500/10 text-yellow-500 border border-yellow-500/30"
      case "minor":
        return "bg-green-500/10 text-green-500 border border-green-500/30"
      default:
        return ""
    }
  }

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      "major-subject": "Major Subject",
      "minor-subject": "Minor Subject",
      hobby: "Hobby",
      extracurricular: "Extracurricular",
      organization: "Organization",
    }
    return labels[category] || category
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-orange-400 bg-clip-text text-transparent">
          Tasks & To-Do
        </h1>
        <p className="text-muted-foreground mt-2">Manage your tasks with urgency levels and categories</p>
      </div>

      <Card className="glow-card">
        <CardHeader>
          <CardTitle>Add New Task</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            placeholder="Enter task title..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && addTask()}
            className="bg-input border-border/40"
          />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-muted-foreground mb-2 block">Urgency</label>
              <select
                value={newUrgency}
                onChange={(e) => setNewUrgency(e.target.value as any)}
                className="w-full px-3 py-2 rounded-md bg-input border border-border/40 text-sm outline-none"
              >
                <option value="minor">Minor</option>
                <option value="moderate">Moderate</option>
                <option value="critical">Critical</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-2 block">Category</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as any)}
                className="w-full px-3 py-2 rounded-md bg-input border border-border/40 text-sm outline-none"
              >
                <option value="major-subject">Major Subject</option>
                <option value="minor-subject">Minor Subject</option>
                <option value="hobby">Hobby</option>
                <option value="extracurricular">Extracurricular</option>
                <option value="organization">Organization</option>
              </select>
            </div>
          </div>

          <Button onClick={addTask} className="w-full gap-2">
            <Plus className="w-4 h-4" />
            Add Task
          </Button>
        </CardContent>
      </Card>

      <div className="flex gap-2 overflow-x-auto pb-2">
        <Button variant={selectedSubject === "All" ? "default" : "outline"} onClick={() => setSelectedSubject("All")}>
          All
        </Button>
        {subjects.map((subject) => (
          <Button
            key={subject}
            variant={selectedSubject === subject ? "default" : "outline"}
            onClick={() => setSelectedSubject(subject)}
            className="whitespace-nowrap"
          >
            {subject}
          </Button>
        ))}
      </div>

      <div className="space-y-3">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <Card key={task.id} className="glow-card hover:glow-purple transition-all">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <button
                    onClick={() => toggleTask(task.id)}
                    className={`mt-1 p-1 rounded transition-all ${
                      task.completed ? "bg-primary/20" : "border border-border/40 hover:bg-card/50"
                    }`}
                  >
                    {task.completed && <Check className="w-4 h-4 text-primary" />}
                  </button>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      {task.subtasks && task.subtasks.length > 0 && (
                        <button onClick={() => toggleExpanded(task.id)} className="p-1">
                          {expandedTasks.has(task.id) ? (
                            <ChevronDown className="w-4 h-4" />
                          ) : (
                            <ChevronRight className="w-4 h-4" />
                          )}
                        </button>
                      )}
                      <div className="flex-1">
                        <p className={`font-medium ${task.completed ? "line-through text-muted-foreground" : ""}`}>
                          {task.title}
                        </p>
                        <div className="flex flex-wrap gap-2 mt-2">
                          <span className="text-xs bg-secondary/50 px-2 py-1 rounded border border-border/40">
                            {task.subject}
                          </span>
                          <span
                            className={`text-xs px-2 py-1 rounded text-xs font-medium ${getUrgencyStyle(task.urgency)}`}
                          >
                            {task.urgency ? task.urgency.charAt(0).toUpperCase() + task.urgency.slice(1) : "Unknown"}
                          </span>
                          <span className="text-xs bg-primary/10 px-2 py-1 rounded border border-primary/30 text-primary">
                            {getCategoryLabel(task.category)}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {format(new Date(task.dueDate), "MMM d")}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => deleteTask(task.id)}>
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </div>

                {/* Subtasks */}
                {task.subtasks && task.subtasks.length > 0 && expandedTasks.has(task.id) && (
                  <div className="mt-4 ml-8 space-y-2 border-l border-border/40 pl-4">
                    {task.subtasks.map((subtask) => (
                      <div key={subtask.id} className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            const updatedTasks = tasks.map((t) => {
                              if (t.id === task.id) {
                                return {
                                  ...t,
                                  subtasks: t.subtasks?.map((st) =>
                                    st.id === subtask.id ? { ...st, completed: !st.completed } : st,
                                  ),
                                }
                              }
                              return t
                            })
                            setTasks(updatedTasks)
                          }}
                          className={`p-1 rounded ${subtask.completed ? "bg-primary/20" : "border border-border/40"}`}
                        >
                          {subtask.completed && <Check className="w-3 h-3 text-primary" />}
                        </button>
                        <span className={subtask.completed ? "line-through text-muted-foreground text-sm" : "text-sm"}>
                          {subtask.title}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="glow-card">
            <CardContent className="pt-6">
              <p className="text-center text-muted-foreground">No tasks yet. Create one to get started!</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
