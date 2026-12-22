"use client"

import { useEffect, useState } from "react"
import {
  Home,
  User,
  Briefcase,
  Mail,
  Sun,
  Moon,
} from "lucide-react"

import {
  Dock,
  DockCard,
  DockCardInner,
  DockDivider,
} from "@/components/ui/dock"

import snowyMint from "@/assets/gradients/03-snowy-mint.jpeg"
import hopbush from "@/assets/gradients/04-hopbush.jpeg"
import wisteria from "@/assets/gradients/06-wisteria.jpeg"
import lightSkyBlue from "@/assets/gradients/09-light-sky-blue.jpeg"
import tumbleweed from "@/assets/gradients/12-tumbleweed.jpeg"
import perfume from "@/assets/gradients/15-perfume.jpeg"

const gradients = [
  snowyMint,
  hopbush,
  wisteria,
  lightSkyBlue,
  tumbleweed,
  perfume,
]

function ThemeIcon({ src }: { src: string }) {
  const [theme, setTheme] = useState("light")
  const isDark = theme === "dark"

  useEffect(() => {
    const stored = window.localStorage.getItem("theme")
    const initial =
      stored ??
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    setTheme(initial)
    document.documentElement.classList.toggle("dark", initial === "dark")
  }, [])

  function toggle(e: React.MouseEvent) {
    e.preventDefault()
    const next = theme === "dark" ? "light" : "dark"
    setTheme(next)
    document.documentElement.classList.toggle("dark", next === "dark")
    window.localStorage.setItem("theme", next)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="block h-full w-full focus:outline-none"
    >
      <DockCardInner src={src}>
        {isDark ? <Sun className="h-6 w-6 text-black stroke-black" /> : <Moon className="h-6 w-6 text-black stroke-black" />}
      </DockCardInner>
    </button>
  )
}

const tabs = [
  { name: "Home", icon: Home, href: "#home", src: gradients[0] },
  { name: "About Me", icon: User, href: "#about", src: gradients[1] },
  { name: "Projects", icon: Briefcase, href: "#projects", src: gradients[2] },
  { name: "Contact", icon: Mail, href: "#contact", src: gradients[3] },
]

export function Nav() {
  return (
    <header className="fixed inset-x-0 bottom-6 sm:bottom-10 z-50">
      <div className="flex w-full items-center justify-center">
        <Dock>
          {tabs.map((tab) => (
            <DockCard key={tab.name}>
              <a href={tab.href} className="block h-full w-full" aria-label={tab.name}>
                <DockCardInner src={tab.src}>
                  <tab.icon className="h-6 w-6 text-black stroke-black" />
                </DockCardInner>
              </a>
            </DockCard>
          ))}

          <DockCard>
            <ThemeIcon src={gradients[4]} />
          </DockCard>

          <DockDivider />

          <DockCard>
            <a href="#home" className="block h-full w-full" aria-label="Scroll to top">
              <DockCardInner src={gradients[5]}>
                <span className="font-display font-semibold tracking-tight text-black text-xs sm:text-sm">
                  dev<span className="text-black/70">.d</span>
                </span>
              </DockCardInner>
            </a>
          </DockCard>
        </Dock>
      </div>
    </header>
  )
}
