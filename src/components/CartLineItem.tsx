import {  memo } from "react"                         
import type { ReactElement,ChangeEvent } from "react"                          
import type { CartItemType, ReducerAction, ReducerActionObjectType } from "../context/CartProvider"

type PropsType = {
  item: CartItemType
  dispatch: React.Dispatch<ReducerAction>
  REDUCER_ACTIONS: ReducerActionObjectType
}

const CartLineItem = ({ item, dispatch, REDUCER_ACTIONS }: PropsType): ReactElement => {
  const img: string = new URL(item.image, import.meta.url).href

  const lineTotal: number = item.price * item.quantity

  const highestQty: number = 20
  const optionValues: number[] = [...Array(highestQty).keys()].map(i => i + 1)

  const options: ReactElement[] = optionValues.map(val => (
    <option key={val} value={val}>{val}</option>
  ))

  const onChangeQty = (e: ChangeEvent<HTMLSelectElement>): void => {
    dispatch({
      type: REDUCER_ACTIONS.QUANTITY,
      payload: { ...item, quantity: Number(e.target.value) }
    })
  }

  const onRemove = (): void => {
    dispatch({
      type: REDUCER_ACTIONS.REMOVE,
      payload: { ...item }
    })
  }

  return (
    <li className="flex items-center gap-4 bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
     
      <div className=" w-20 h-20 bg-gray-50 rounded-xl flex items-center justify-center overflow-hidden">
        <img
          src={img}
          alt={item.name}
          className="w-16 h-16 object-contain"
        />
      </div>

  
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-gray-900 text-sm leading-snug truncate">{item.name}</p>
        <p className="text-gray-400 text-xs mt-0.5">
          {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(item.price)} each
        </p>
      </div>

       <div className="flex flex-col items-center gap-1">
        <label htmlFor={`qty-${item.sku}`} className="text-xs text-gray-400">Qty</label>
        <select
          id={`qty-${item.sku}`}
          value={item.quantity}
          onChange={onChangeQty}
          className="text-sm border border-gray-200 rounded-lg px-2 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-400 cursor-pointer"
        >
          {options}
        </select>
      </div>


      <div className="w-20 text-right">
        <p className="text-emerald-600 font-bold text-sm">
          {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(lineTotal)}
        </p>
      </div>


      <button
        onClick={onRemove}
        aria-label={`Remove ${item.name} from cart`}
        className=" w-8 h-8 flex items-center justify-center rounded-full text-gray-300 hover:text-red-500 hover:bg-red-50 transition-colors duration-200 text-lg font-light"
      >
        ✕
      </button>
    </li>
  )
}

const MemoizedCartLineItem = memo<typeof CartLineItem>(CartLineItem)
export default MemoizedCartLineItem