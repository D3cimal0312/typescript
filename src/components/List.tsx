import useCart from "../hooks/useCart";
import useProducts from "../hooks/useProducts";
import { type UserProductsContextType } from "../context/ProductsProvider";
import { type ReactElement } from "react";
import Products from "./Products";

const List = () => {
  const { dispatch, REDUCER_ACTION, cart } = useCart();
  const { products } = useProducts();

  let pageContent: ReactElement | ReactElement[] = <p>Loading</p>;

  if (products?.length) {
    pageContent = products.map((product) => {
      const inCart: boolean =
        cart.filter((item) => item.sku === product.sku).length > 0;

      return (
 
          <Products
            key={product.sku}
            product={product}
            dispatch={dispatch}
            REDUCER_ACTION={REDUCER_ACTION}
            inCart={inCart}
          />
      );
    });
  }

  const content = <main className="flex flex-wrap gap-8">{pageContent}</main>;
  return content;
};

export default List;
