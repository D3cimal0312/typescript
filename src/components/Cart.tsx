import useCart from "../hooks/useCart"
import { useState } from "react"
import CartLineItem from "./CartLineItem"

const Cart = () => {
  const [confirm, setConfirm] = useState<boolean>(false)
  const { dispatch, REDUCER_ACTION, totalItems, totalPrice, cart } = useCart()

  const onSubmitOrder = (): void => {
    dispatch({ type: REDUCER_ACTION.SUBMIT })
    setConfirm(true)
  }

  const onClearCart = (): void => {
    dispatch({ type: REDUCER_ACTION.CLEAR })
  }

  const pageContent = confirm ? (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="text-5xl">🎉</div>
      <h2 className="text-2xl font-bold text-gray-800">Thank you for your order!</h2>
      <p className="text-gray-500 text-sm">Your order has been placed successfully.</p>
    </div>
  ) : (
    <div className="flex flex-col gap-6">
      <ul className="flex flex-col gap-3">
        {cart.map(item => (
          <CartLineItem
            key={item.sku}
            item={item}
            dispatch={dispatch}
            REDUCER_ACTIONS={REDUCER_ACTION}
          />
        ))}
      </ul>

      {!cart.length && (
        <div className="text-center py-16 text-gray-400">

          <p className="text-sm">Your cart is empty</p>
        </div>
      )}


      <div className="bg-gray-50 rounded-2xl p-5 flex flex-col gap-4 border border-gray-100">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Total Items</span>
          <span className="font-semibold text-gray-900">{totalItems}</span>
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>Total Price</span>
          <span className="font-bold text-emerald-600 text-base">{totalPrice}</span>
        </div>

        <div className="flex gap-3 mt-1">
          <button
            onClick={onClearCart}
            disabled={!totalItems}
            className="flex-1 py-2.5 rounded-xl text-sm font-medium border border-gray-200 text-gray-500 hover:bg-red-50 hover:text-red-500 hover:border-red-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-200"
          >
            Clear Cart
          </button>
          <button
            onClick={onSubmitOrder}
            disabled={!totalItems}
            className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white shadow-sm hover:shadow-md disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <main className="max-w-2xl mx-auto px-6 py-8">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Your Cart</h2>
      {pageContent}
    </main>
  )
}

export default Cart