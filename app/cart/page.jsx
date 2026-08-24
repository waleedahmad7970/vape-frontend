import Link from 'next/link'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { CartSummary, Footer, Header } from '@/components/storefront'

export default function CartPage() {
  return (
    <main>
      <Header />
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-accent">Your selection</p>
        <h1 className="mt-3 font-serif text-6xl tracking-[-.07em] sm:text-7xl">Shopping bag.</h1>
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-12">
          <div className="border border-border p-6 sm:p-8">
            <p className="text-sm leading-6 text-muted-foreground">Your cart items, quantity controls, and saved items will appear here to shop.</p>
            <div className="mt-8 flex items-start gap-3 border-t border-border pt-6 text-sm leading-6 text-muted-foreground"><ShieldCheck className="mt-0.5 shrink-0 text-accent" /> Age verification is required before delivery.</div>
          </div>
          <aside className="lg:sticky lg:top-24"><CartSummary /><Link href="/checkout" className="mt-4 flex items-center justify-center gap-2 bg-accent px-4 py-4 text-sm font-bold text-accent-foreground">Continue to checkout <ArrowRight /></Link></aside>
        </div>
      </section>
      <Footer />
    </main>
  )
}
