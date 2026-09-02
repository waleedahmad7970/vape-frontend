'use client'

import { Search, SlidersHorizontal, X } from 'lucide-react'
import { categories } from '@/lib/catalog'

export function ShopFilters({ search, setSearch, category, setCategory, price, setPrice, sort, setSort, onClear }) {
  return (
    <aside className="w-full shrink-0 border border-border bg-card p-5 lg:sticky lg:top-28 lg:w-64">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2"><SlidersHorizontal className="size-4 text-accent" /><p className="text-xs font-bold uppercase tracking-[0.18em]">Find products</p></div>
        <button type="button" onClick={onClear} className="text-xs text-muted-foreground transition-colors hover:text-accent">Clear</button>
      </div>
      <label className="mt-5 flex items-center gap-2 border-b border-border pb-3"><Search className="size-4 text-muted-foreground" /><span className="sr-only">Search products</span><input id="search-products" type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products" aria-label="Search products" className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground" /></label>
      <div className="mt-6"><p className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">Category</p><div className="mt-3 flex flex-col gap-2">{categories.map((item) => <button type="button" key={item} onClick={() => setCategory(item)} className={`flex items-center justify-between py-1 text-left text-sm ${category === item ? 'font-bold text-accent' : 'text-muted-foreground hover:text-foreground'}`}><span>{item}</span>{category === item && <span className="size-1.5 rounded-full bg-accent" />}</button>)}</div></div>
      <div className="mt-6"><label className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground" htmlFor="price-filter">Price range</label><select id="price-filter" value={price} onChange={(e) => setPrice(e.target.value)} className="mt-3 w-full border-b border-border bg-transparent py-2 text-sm outline-none"><option value="all">All prices</option><option value="under-20">Under $20</option><option value="20-40">$20–$40</option><option value="over-40">Over $40</option></select></div>
      <div className="mt-6"><label className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground" htmlFor="sort-products">Sort by</label><select id="sort-products" value={sort} onChange={(e) => setSort(e.target.value)} className="mt-3 w-full border-b border-border bg-transparent py-2 text-sm outline-none"><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name</option></select></div>
    </aside>
  )
}

export function FilterPill({ children, onRemove }) { return <button type="button" onClick={onRemove} className="inline-flex items-center gap-1 border border-accent/40 px-2 py-1 text-xs text-accent">{children}<X className="size-3" /></button> }
