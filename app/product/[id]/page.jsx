import { getProduct } from '@/lib/catalog'
import { Footer, Header } from '@/components/storefront'
import ProductClient from './product-client'
export default async function ProductPage({ params }) { const { id } = await params; return <main><Header/><ProductClient product={getProduct(id)}/><Footer/></main> }
