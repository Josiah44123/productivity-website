import type { ReactNode } from "react"
import { Navigation } from "./navigation"
import { ProfileHeader } from "./profile-header"
import { InteractiveBackground } from "./interactive-background"

interface DashboardLayoutProps {
  children: ReactNode
  activeTab: string
  setActiveTab: (tab: string) => void
}

export function DashboardLayout({ children, activeTab, setActiveTab }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground dark relative">
      <InteractiveBackground />

      <ProfileHeader />

      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 p-6 md:p-8 relative z-10">
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  )
}
