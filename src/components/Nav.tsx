type PropsType = {
  viewCart: boolean;
  setViewCart: React.Dispatch<React.SetStateAction<boolean>>;
};

const Nav = ({ viewCart, setViewCart }: PropsType) => {
  const button = viewCart ? (
    <button
      onClick={() => setViewCart(false)}
           className="flex items-center gap-2 text-sm font-medium bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white px-4 py-2 rounded-xl shadow-sm hover:shadow-md transition-all duration-200"
    >
      ← View Products
    </button>
  ) : (
    <button
      onClick={() => setViewCart(true)}
      className="flex items-center gap-2 text-sm font-medium bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white px-4 py-2 rounded-xl shadow-sm hover:shadow-md transition-all duration-200"
    >
       View Cart
    </button>
  );

  const content = (
    <nav className="max-w-6xl mx-auto px-6 py-2 flex justify-end border-t border-gray-50">
      {button}
    </nav>
  );

  return content;
};

export default Nav;