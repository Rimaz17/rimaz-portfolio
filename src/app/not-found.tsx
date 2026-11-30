import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70dvh] max-w-xl flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">This file isn&apos;t on the desk.</h1>
      <p className="mt-3 text-muted-foreground">The page you asked for doesn&apos;t exist, or it has moved.</p>
      <Link href="/" className="key-dark mt-8">
        <ArrowLeft className="size-4" aria-hidden />
        Back to the desk
      </Link>
    </main>
  )
}
