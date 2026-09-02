'use client'

import { useMemo, useState, Suspense } from 'react'
import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import { Filter } from 'lucide-react'
import { CatalogGrid, Footer, Header } from '@/components/storefront'
import { ShopFilters, FilterPill } from '@/components/shop-filters'
import { categories, products } from '@/lib/catalog'

function ShopContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const category = searchParams.get('category') || 'All products'
  const search = searchParams.get('search') || ''
  const price = searchParams.get('price') || 'all'
  const sort = searchParams.get('sort') || 'featured'
  const [mobileFilters, setMobileFilters] = useState(false)

  const updateParams = (updates) => {
    const params = new URLSearchParams(searchParams.toString())
    for (const [key, value] of Object.entries(updates)) {
      if (value && value !== 'All products' && value !== 'all' && value !== 'featured') {
        params.set(key, value)
      } else {
        params.delete(key)
      }
    }
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  const setCategory = (val) => updateParams({ category: val })
  const setSearch = (val) => updateParams({ search: val })
  const setPrice = (val) => updateParams({ price: val })
  const setSort = (val) => updateParams({ sort: val })
  
  const clearFilters = () => router.push(pathname, { scroll: false })

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase()
    const result = products.filter((product) => {
      const matchesCategory = category === 'All products' || product.category === category
      const matchesSearch = !query || `${product.name} ${product.category} ${product.color}`.toLowerCase().includes(query)
      const matchesPrice = price === 'all' || (price === 'under-20' && product.price < 20) || (price === '20-40' && product.price >= 20 && product.price <= 40) || (price === 'over-40' && product.price > 40)
      return matchesCategory && matchesSearch && matchesPrice
    })
    return [...result].sort((a, b) => sort === 'price-low' ? a.price - b.price : sort === 'price-high' ? b.price - a.price : sort === 'name' ? a.name.localeCompare(b.name) : a.id - b.id)
  }, [category, search, price, sort])

  return <main><Header /><section className="border-b border-border bg-secondary px-5 py-16 sm:px-6 lg:px-10 lg:py-24"><div className="mx-auto max-w-[1500px]"><p className="text-xs font-bold uppercase tracking-[.2em] text-accent">The collection</p><h1 className="mt-3 font-serif text-7xl tracking-[-.07em]">Shop all.</h1><p className="mt-5 max-w-md text-sm leading-6 text-muted-foreground">Hardware, e-liquid, disposables, and the essentials to keep everything running smoothly.</p></div></section><section className="mx-auto max-w-[1500px] px-5 py-12 sm:px-6 lg:px-10 lg:py-16"><div className="flex items-center justify-between border-b border-border pb-4"><div className="flex gap-4 overflow-x-auto">{categories.map((item) => <button type="button" key={item} onClick={() => setCategory(item)} className={`shrink-0 text-sm transition-colors hover:text-accent ${category === item ? 'font-bold text-accent' : 'text-muted-foreground'}`}>{item}</button>)}</div><button type="button" onClick={() => setMobileFilters(!mobileFilters)} className="ml-4 inline-flex shrink-0 items-center gap-2 border border-border px-3 py-2 text-xs font-bold uppercase tracking-[0.1em] lg:hidden"><Filter className="size-4" /> Filters</button></div><div className="mt-10 flex flex-col lg:flex-row items-start gap-8"><div className={`${mobileFilters ? 'block' : 'hidden'} w-full lg:block lg:w-64`}><ShopFilters search={search} setSearch={setSearch} category={category} setCategory={setCategory} price={price} setPrice={setPrice} sort={sort} setSort={setSort} onClear={clearFilters} /></div><div className="min-w-0 flex-1"><div className="mb-6 flex flex-wrap items-center gap-2"><span className="text-sm text-muted-foreground">{filteredProducts.length} products</span>{search && <FilterPill onRemove={() => setSearch('')}>Search: {search}</FilterPill>}{price !== 'all' && <FilterPill onRemove={() => setPrice('all')}>Price filter</FilterPill>}</div><CatalogGrid products={filteredProducts} /></div></div></section><Footer /></main>
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ShopContent />
    </Suspense>
  )
}
