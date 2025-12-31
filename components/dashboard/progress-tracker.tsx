"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

interface Task {
  id: string
  title: string
  subject: string
  completed: boolean
}

interface ProgressTrackerProps {
  tasks: Task[]
}

export function ProgressTracker({ tasks = [] }: ProgressTrackerProps) {
  const subjects = Array.from(new Set(tasks.map((t) => t.subject)))

  const getSubjectProgress = (subject: string) => {
    const subjectTasks = tasks.filter((t) => t.subject === subject)
    if (subjectTasks.length === 0) return 0
    const completed = subjectTasks.filter((t) => t.completed).length
    return (completed / subjectTasks.length) * 100
  }

  const totalProgress = tasks.length > 0 ? (tasks.filter((t) => t.completed).length / tasks.length) * 100 : 0

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Progress Tracker</h1>
        <p className="text-muted-foreground mt-2">Monitor your semester progress across all subjects</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Overall Progress</CardTitle>
          <CardDescription>All subjects combined</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Progress value={totalProgress} className="h-3" />
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">
              {tasks.filter((t) => t.completed).length} of {tasks.length} tasks completed
            </span>
            <span className="font-semibold">{Math.round(totalProgress)}%</span>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {subjects.length > 0 ? (
          subjects.map((subject) => {
            const subjectTasks = tasks.filter((t) => t.subject === subject)
            const progress = getSubjectProgress(subject)
            const completed = subjectTasks.filter((t) => t.completed).length

            return (
              <Card key={subject}>
                <CardHeader>
                  <CardTitle className="text-base">{subject}</CardTitle>
                  <CardDescription>
                    {completed} of {subjectTasks.length} tasks
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Progress value={progress} className="h-2" />
                  <div className="text-sm font-medium text-right">{Math.round(progress)}%</div>
                </CardContent>
              </Card>
            )
          })
        ) : (
          <Card className="md:col-span-2">
            <CardContent className="pt-6">
              <p className="text-center text-muted-foreground">Create tasks to track your progress by subject</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
