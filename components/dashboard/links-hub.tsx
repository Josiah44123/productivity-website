"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ExternalLink, Plus, Trash2 } from "lucide-react"
import { useState } from "react"
import { useLocalStorage } from "@/hooks/use-local-storage"

interface Link {
  id: string
  title: string
  url: string
  category: string
  icon?: string
}

const DEFAULT_LINKS = [
  // Educational
  { id: "1", title: "Canvas LMS", url: "https://canvas.instructure.com", category: "Educational", icon: "📚" },
  { id: "2", title: "Google Docs", url: "https://docs.google.com", category: "Educational", icon: "📄" },
  { id: "3", title: "YouTube", url: "https://youtube.com", category: "Educational", icon: "▶️" },

  // Social & Professional
  { id: "4", title: "LinkedIn", url: "https://linkedin.com", category: "Professional", icon: "💼" },
  { id: "5", title: "GitHub", url: "https://github.com", category: "Professional", icon: "🔧" },

  // AI Tools
  { id: "6", title: "ChatGPT", url: "https://chatgpt.com", category: "AI Tools", icon: "🤖" },
  { id: "7", title: "Google Gemini", url: "https://gemini.google.com", category: "AI Tools", icon: "✨" },
  { id: "8", title: "Grok (xAI)", url: "https://x.com/i/grok", category: "AI Tools", icon: "⚡" },
  { id: "9", title: "DeepSeek", url: "https://deepseek.com", category: "AI Tools", icon: "🔍" },
  { id: "10", title: "Claude", url: "https://claude.ai", category: "AI Tools", icon: "🧠" },

  // Portfolio & Certs
  { id: "11", title: "My Portfolio", url: "https://josiahrosell.vercel.app", category: "Portfolio", icon: "🎨" },
]

export function LinksHub() {
  const [links, setLinks] = useLocalStorage("quick-links", DEFAULT_LINKS)
  const [newTitle, setNewTitle] = useState("")
  const [newUrl, setNewUrl] = useState("")
  const [newCategory, setNewCategory] = useState("AI Tools")
  const [newIcon, setNewIcon] = useState("🔗")

  const categories = Array.from(new Set(links.map((l) => l.category)))

  const addLink = () => {
    if (!newTitle.trim() || !newUrl.trim()) return
    const link: Link = {
      id: Date.now().toString(),
      title: newTitle,
      url: newUrl.startsWith("http") ? newUrl : `https://${newUrl}`,
      category: newCategory,
      icon: newIcon,
    }
    setLinks([...links, link])
    setNewTitle("")
    setNewUrl("")
    setNewIcon("🔗")
  }

  const deleteLink = (id: string) => {
    setLinks(links.filter((l) => l.id !== id))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-orange-400 bg-clip-text text-transparent">
          Quick Links Hub
        </h1>
        <p className="text-muted-foreground mt-2">One-click access to all your tools and platforms</p>
      </div>

      <Card className="glow-card">
        <CardHeader>
          <CardTitle>Add New Link</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            placeholder="Link title (e.g., ChatGPT)..."
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="bg-input border-border/40"
          />
          <Input
            placeholder="URL (e.g., https://chatgpt.com)..."
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && addLink()}
            className="bg-input border-border/40"
          />
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs text-muted-foreground mb-2 block">Icon</label>
              <Input
                placeholder="😀"
                maxLength="2"
                value={newIcon}
                onChange={(e) => setNewIcon(e.target.value)}
                className="bg-input border-border/40 text-center text-lg"
              />
            </div>
            <div className="col-span-2">
              <label className="text-xs text-muted-foreground mb-2 block">Category</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="w-full px-3 py-2 border border-border/40 rounded-md outline-none text-sm bg-input"
              >
                <option>AI Tools</option>
                <option>Educational</option>
                <option>Professional</option>
                <option>Portfolio</option>
                <option>Certifications</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          <Button onClick={addLink} className="w-full gap-2">
            <Plus className="w-4 h-4" />
            Add Link
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-6">
        {categories.map((category) => (
          <div key={category}>
            <h2 className="text-lg font-semibold mb-3 text-muted-foreground uppercase tracking-wider">{category}</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {links
                .filter((l) => l.category === category)
                .map((link) => (
                  <Card
                    key={link.id}
                    className="glow-card hover:glow-accent transition-all group cursor-pointer relative overflow-hidden"
                  >
                    <CardContent className="p-4">
                      <div className="flex flex-col h-full">
                        <div className="text-3xl mb-2">{link.icon}</div>
                        <h3 className="font-semibold text-sm line-clamp-2 flex-1">{link.title}</h3>

                        <div className="flex gap-1 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                          <a
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 p-1.5 bg-primary/20 hover:bg-primary/30 rounded text-xs text-primary font-medium text-center transition-colors"
                          >
                            <ExternalLink className="w-3 h-3 inline" />
                          </a>
                          <button
                            onClick={() => deleteLink(link.id)}
                            className="p-1.5 bg-destructive/20 hover:bg-destructive/30 rounded text-destructive transition-colors"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
