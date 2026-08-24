'use client'

import Link from 'next/link'
import { ArrowRight, Eye, EyeOff, ShieldCheck } from 'lucide-react'
import { useState } from 'react'

export function AuthShell({ eyebrow = 'Vapor/Room account', title, copy, children }) {
  return <main className="auth-page"><div className="auth-art"><div className="auth-art-overlay" /><div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-10"><Link href="/" className="font-serif text-3xl tracking-[-.08em]">VAPOR<span className="text-accent">/</span>ROOM</Link><div className="max-w-lg animate-rise"><p className="text-xs font-bold uppercase tracking-[.2em] text-accent">{eyebrow}</p><h1 className="mt-4 font-serif text-6xl leading-[.88] tracking-[-.07em] sm:text-8xl">Better gear.<br /><em>Better rhythm.</em></h1><p className="mt-6 max-w-sm text-sm leading-6 text-primary-foreground/70">Save your setup, follow orders, and get considered recommendations built around your routine.</p></div><p className="text-xs text-primary-foreground/50">21+ only · Shop responsibly</p></div></div><section className="auth-panel"><div className="w-full max-w-md animate-rise"><Link href="/" className="mb-10 hidden font-serif text-3xl tracking-[-.08em] sm:block">VAPOR<span className="text-accent">/</span>ROOM</Link><p className="text-xs font-bold uppercase tracking-[.2em] text-accent">{eyebrow}</p><h2 className="mt-3 font-serif text-5xl tracking-[-.06em]">{title}</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">{copy}</p>{children}</div></section></main>
}

export function PasswordField({ value, onChange, label = 'Password', placeholder = '••••••••' }) { const [visible, setVisible] = useState(false); return <label className="auth-field"><span>{label}</span><div className="relative"><input required minLength={8} type={visible ? 'text' : 'password'} value={value} onChange={onChange} placeholder={placeholder} /><button type="button" aria-label={visible ? 'Hide password' : 'Show password'} onClick={() => setVisible(!visible)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">{visible ? <EyeOff /> : <Eye />}</button></div></label> }

export function AuthFooter({ prompt, link, href }) { return <div className="mt-7 flex items-center justify-between gap-4 text-xs text-muted-foreground"><span>{prompt}</span><Link href={href} className="font-bold text-accent hover:underline">{link} <ArrowRight className="ml-1 inline" /></Link></div> }

export function AuthNotice() { return <div className="mt-7 flex gap-3 border border-border bg-card p-4 text-xs leading-5 text-muted-foreground"><ShieldCheck className="shrink-0 text-accent" />Your details are protected and used only to manage your Vapor/Room account.</div> }

export function AuthSubmit({ children, pending }) { return <button disabled={pending} className="auth-submit">{pending ? 'Please wait…' : children}<ArrowRight /></button> }
