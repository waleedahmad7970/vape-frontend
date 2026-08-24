'use client'
import Link from 'next/link'
import { useState } from 'react'
import { AuthFooter, AuthShell, AuthSubmit } from '@/components/auth-shell'
export default function ForgotPasswordPage() { const [sent, setSent] = useState(false); return <AuthShell eyebrow="Account recovery" title="Reset your password." copy="Enter the email attached to your account and we will send a secure reset link."><form onSubmit={e => { e.preventDefault(); setSent(true) }} className="mt-8 flex flex-col gap-5">{sent && <p className="auth-success">Reset link sent. Check your inbox for the next step.</p>}<label className="auth-field"><span>Email address</span><input required type="email" placeholder="you@example.com" /></label><AuthSubmit pending={false}>Send reset link</AuthSubmit></form><AuthFooter prompt="Remembered it?" link="Back to sign in" href="/account" /></AuthShell> }
