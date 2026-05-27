import Nav from "./Nav";
import useCart from "../hooks/useCart";

type PropsType = {
  viewCart: boolean;
  setViewCart: React.Dispatch<React.SetStateAction<boolean>>;
};

const Header = ({ viewCart, setViewCart }: PropsType) => {
  const { totalItems, totalPrice } = useCart();

  const content = (
    <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
      
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          <span className="text-emerald-600">Shop</span>
        </h1>

    
        <div className="flex items-center gap-6 text-sm text-gray-600">
          <span className="flex items-center gap-1">
            <span className="font-medium text-gray-900">{totalItems}</span> items
          </span>
          <span className="h-4 w-px bg-gray-300" />
          <span className="font-semibold text-emerald-600 text-base">{totalPrice}</span>
        </div>
      </div>

   
      <Nav viewCart={viewCart} setViewCart={setViewCart} />
    </header>
  );

  return content;
};

export default Header;