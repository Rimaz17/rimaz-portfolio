"use client"

import { usePathname, useRouter } from "next/navigation"
import { useLenis } from "lenis/react"
import { Folder, House, Mail, PenLine } from "lucide-react"
import { GithubMark, LinkedinMark } from "@/components/site/BrandIcons"
import Dock, { type DockItemData } from "@/components/Dock"
import { person } from "@/content/site"

const open = (href: string) => window.open(href, "_blank", "noopener,noreferrer")

/**
 * A macOS-style dock (React Bits) pinned to the bottom of every page: the
 * desk, the project list, the blog, and the ways to get in touch.
 */
export function SiteDock() {
  const router = useRouter()
  const pathname = usePathname()
  const lenis = useLenis()
  const onHome = pathname === "/"

  const go = (hash: "top" | "projects") => {
    if (onHome) {
      lenis?.scrollTo(hash === "top" ? 0 : "#projects", { offset: hash === "top" ? 0 : -24 })
    } else {
      router.push(hash === "top" ? "/" : "/#projects")
    }
  }

  const icon = "size-[46%]"
  const items: DockItemData[] = [
    { label: "Desk", icon: <House className={icon} aria-hidden />, onClick: () => go("top"), active: onHome },
    { label: "All projects", icon: <Folder className={icon} aria-hidden />, onClick: () => go("projects"), active: pathname.startsWith("/projects") },
    { label: "Writing", icon: <PenLine className={icon} aria-hidden />, onClick: () => open(person.links.blog.href) },
    { separator: true },
    { label: "GitHub", icon: <GithubMark className="size-[42%]" />, onClick: () => open(person.links.github.href) },
    { label: "LinkedIn", icon: <LinkedinMark className="size-[38%]" />, onClick: () => open(person.links.linkedin.href) },
    { label: "Email", icon: <Mail className={icon} aria-hidden />, onClick: () => (window.location.href = `mailto:${person.email}`) },
  ]

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-28">
      <div className="pointer-events-auto">
        <Dock items={items} theme="light" baseItemSize={44} magnification={62} panelHeight={60} gap={8} accentColor="#141416" />
      </div>
    </div>
  )
}
