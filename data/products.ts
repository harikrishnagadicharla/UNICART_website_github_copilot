export type Product = {
  id: string
  title: string
  price: number
  category: string
  image: string
}

export const products: Product[] = [
  {
    id: 'p1',
    title: 'Vintage Camera',
    price: 129.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?auto=format&fit=crop&w=600&h=400'
  },
  {
    id: 'p2',
    title: 'Leather Wallet',
    price: 45.0,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&h=400'
  },
  {
    id: 'p3',
    title: 'Running Shoes',
    price: 89.5,
    category: 'Footwear',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&h=400'
  },
  {
    id: 'p4',
    title: 'Ceramic Mug',
    price: 15.99,
    category: 'Home',
    image: 'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=600&h=400'
  },
  {
    id: 'p5',
    title: 'Wireless Headphones',
    price: 199.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&h=400'
  },
  {
    id: 'p6',
    title: 'Canvas Backpack',
    price: 74.25,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&h=400'
  }
]
