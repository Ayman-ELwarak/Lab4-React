import { useDispatch } from 'react-redux'
import { addToCart } from '../store/cartSlice'

export default function ProductCard({ product }) {
  const dispatch = useDispatch()

  return (
    <div className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-md transition-shadow">
      <figure className="px-6 pt-6">
        <img src={product.image} alt={product.title} className="rounded-xl h-32 object-contain" />
      </figure>
      <div className="card-body items-center text-center gap-2">
        <h3 className="card-title text-base">{product.title}</h3>
        <p className="text-lg font-bold text-primary">${product.price}</p>
        <button
          className="btn btn-primary btn-outline btn-sm mt-2"
          onClick={() => dispatch(addToCart(product))}
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}
