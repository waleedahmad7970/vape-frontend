
export const products= [
  { id: 1, name: 'Aegis X Pod Kit', category: 'Hardware', price: 69, compareAt: 79, image: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=1000&q=85', badge: 'Best seller', color: 'Gunmetal / black' },
  { id: 2, name: 'North 100ml E-Liquid', category: 'E-liquid', price: 24, image: 'https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?auto=format&fit=crop&w=1000&q=85', badge: 'New drop', color: 'Tobacco / vanilla' },
  { id: 3, name: 'Calibre G3 Pod System', category: 'Hardware', price: 42, image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1000&q=85', color: 'Slate / silver' },
  { id: 4, name: 'Signal Nic Salt 30ml', category: 'E-liquid', price: 18, image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=1000&q=85', color: 'Citrus / mint' },
  { id: 5, name: 'Mesh Coil Pack 0.4Ω', category: 'Coils', price: 15, image: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=1000&q=85', color: '5 pack' },
  { id: 6, name: 'VTC6 Battery Pair', category: 'Accessories', price: 19, image: 'https://images.unsplash.com/photo-1609592424430-3f2b9f0c1a0b?auto=format&fit=crop&w=1000&q=85', color: 'Protected pair' },
  { id: 7, name: 'Arc Mini Disposable', category: 'Disposables', price: 12, image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85', badge: 'Top rated', color: 'Blue razz / 20mg' },
  { id: 8, name: 'Craft 50ml Collection', category: 'E-liquid', price: 22, image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=1000&q=85', color: 'Four flavor set' },
]
export const categories = ['All products', 'Hardware', 'E-liquid', 'Disposables', 'Coils', 'Accessories']
export const getProduct = (id) => products.find((p) => p.id === Number(id)) ?? products[0]
