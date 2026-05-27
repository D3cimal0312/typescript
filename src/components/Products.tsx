import { type ProductType } from "../context/ProductsProvider"
import type { ReducerActionObjectType, ReducerAction } from "../context/CartProvider";
import { type ReactElement } from "react";

type propsType = {
  product: ProductType;
  dispatch: React.Dispatch<ReducerAction>;
  REDUCER_ACTION: ReducerActionObjectType;
  inCart: boolean;
}

const Products = ({ product, dispatch, REDUCER_ACTION, inCart }: propsType): ReactElement => {
  const AddToCart = (): void => {
    dispatch({ type: REDUCER_ACTION.ADD, payload: { ...product, quantity: 1 } })
  }
  const RemoveFromCart = (): void => {
    dispatch({ type: REDUCER_ACTION.REMOVE, payload: { ...product, quantity: 1 } })
  }

  const content = (
    <article className="group flex flex-col w-62 bg-white rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden border border-gray-100">
      {/* Image */}
      <div className="flex items-center justify-center bg-gray-50 h-52 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-44 w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="flex flex-col flex-1 p-5 gap-3">
        <h3 className="text-gray-900 font-semibold text-base leading-snug tracking-tight line-clamp-2">
          {product.name}
        </h3>

        <p className="text-emerald-600 font-bold text-xl">
          {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(product.price)}
        </p>

        {inCart ? (
          <button
            onClick={RemoveFromCart}
            className="mt-auto w-full bg-red-50 hover:bg-red-100 text-red-600 font-medium text-sm py-2.5 rounded-xl border border-red-200 hover:border-red-300 transition-colors duration-200"
          >
            Remove from Cart
          </button>
        ) : (
          <button
            onClick={AddToCart}
            className="mt-auto w-full bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-medium text-sm py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all duration-200"
          >
            Add to Cart
          </button>
        )}
      </div>
    </article>
  )

  return content
}

export default Products