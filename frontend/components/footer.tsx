import Link from "next/link"
import { Globe, HelpCircle, Compass } from "lucide-react"
import { Button } from "@/components/ui/button"

const footerLinks = [
  { label: "About Us", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Contact", href: "#" },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 py-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary">
              <Compass className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-base font-semibold text-card-foreground">AdventurePlanner</span>
          </Link>

          {/* Navigation Links */}
          <nav className="flex flex-wrap items-center gap-6">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-card-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" className="h-9 w-9 rounded-full border-border">
              <Globe className="h-4 w-4 text-muted-foreground" />
              <span className="sr-only">Select language</span>
            </Button>
            <Button variant="outline" size="icon" className="h-9 w-9 rounded-full border-border">
              <HelpCircle className="h-4 w-4 text-muted-foreground" />
              <span className="sr-only">Help</span>
            </Button>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border py-6">
          <p className="text-center text-sm text-muted-foreground">
            © 2024 AdventurePlanner. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
