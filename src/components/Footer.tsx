import useCart from "../hooks/useCart";

type PropsType = {
  viewCart: boolean;
};

const Footer = ({ viewCart }: PropsType) => {
  const { totalItems, totalPrice } = useCart();
  const year: number = new Date().getFullYear();

  const pageContent = viewCart ? (
    <p className="text-gray-400 text-sm"> Shopping Cart &copy; {year}</p>
  ) : (
    <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
      <span>
        Items: <span className="font-semibold text-gray-700">{totalItems}</span>
      </span>
      <span className="h-4 w-px bg-gray-300" />
      <span>
        Total: <span className="font-semibold text-emerald-600">{totalPrice}</span>
      </span>
      <span className="h-4 w-px bg-gray-300" />
      <span className="text-gray-400">&copy; {year} Shopping Cart</span>
    </div>
  );

  return (
    <footer className="bg-white border-t border-gray-100 shadow-inner mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-center">
        {pageContent}
      </div>
    </footer>
  );
};

export default Footer;