import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'

type Product = {
  id: string
  created_at: string
  name: string
  slug: string
  description: string
  short_description: string
  price: number
  stock: number
  image_url: string
  category: string
  scent_family: string
  burn_time: number
  is_active: boolean
  updated_at: string
}

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false })

      if (error) {
        console.error(error)
        setLoading(false)
        return
      }

      setProducts(data || [])
      setLoading(false)
    }

    fetchProducts()
  }, [])

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.3em] text-stone-500">
            ateliê
          </p>
          <h1 className="mt-3 text-4xl font-medium tracking-tight">
            Velas aromáticas
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-stone-600">
            Aromas calmos, design limpo e objetos pensados para deixar o ambiente mais bonito e mais silencioso.
          </p>
        </div>

        {loading ? (
          <p className="text-stone-500">Carregando produtos...</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <article
                key={product.id}
                className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="aspect-square overflow-hidden bg-stone-100">
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-300 hover:scale-105"
                  />
                </div>

                <div className="space-y-4 p-5">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-stone-400">
                      {product.scent_family}
                    </p>
                    <h2 className="mt-2 text-lg font-medium text-stone-900">
                      {product.name}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-stone-600">
                      {product.short_description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <p className="text-lg font-semibold text-stone-900">
                      R$ {Number(product.price).toFixed(2)}
                    </p>
                    <p className="text-xs text-stone-500">
                      {product.burn_time}h
                    </p>
                  </div>

                  <button className="w-full rounded-full bg-stone-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-stone-800">
                    Ver produto
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}