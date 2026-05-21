import { useSelector, useDispatch } from 'react-redux'
import { removeFromCart } from '../store/cartSlice'

export default function Cart() {
  const cartItems = useSelector((state) => state.cart.cartItems)
  const dispatch = useDispatch()

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-base-content/60">
        <div className="text-6xl mb-4 opacity-30">🛒</div>
        <h2 className="text-2xl font-semibold">Your cart is empty</h2>
      </div>
    )
  }

  return (
    <div className="border-t border-base-300 pt-8 mt-12">
      <h2 className="text-2xl font-bold mb-6 text-base-content">
        Shopping Cart ({cartItems.length})
      </h2>
      <div className="flex flex-col gap-4">
        {cartItems.map((item) => (
          <div key={item.id} className="card card-side bg-base-100 border border-base-300 items-center p-4 gap-4">
            <figure>
              <img src={item.image} alt={item.title} className="w-16 h-16 rounded-lg object-cover" />
            </figure>
            <div className="flex-1">
              <h4 className="font-semibold text-base-content">{item.title}</h4>
              <p className="font-bold text-primary">${item.price}</p>
            </div>
            <button
              className="btn btn-outline btn-error btn-sm"
              onClick={() => dispatch(removeFromCart(item.id))}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
