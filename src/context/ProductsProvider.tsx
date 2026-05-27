import { createContext, useState,type ReactElement } from "react";
export type ProductType = {
  sku: string;
  name: string;
  price: number;
  image: string;
};


// const initState: ProductType[] = [];

const initState: ProductType[] = [
  {
    sku: "item0001",
    name: "Widget",
    price: 9.99,
    image:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d2F0Y2h8ZW58MHx8MHx8fDA%3D",
  },
  {
    sku: "item0002",
    name: "Premium Widget",
    price: 19.99,
    image:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d2F0Y2h8ZW58MHx8MHx8fDA%3D",
  },
  {
    sku: "item0003",
    name: "Deluxe Widget",
    price: 29.99,
    image:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d2F0Y2h8ZW58MHx8MHx8fDA%3D",
  },
];

export type UserProductsContextType = {
  products: ProductType[];
};

const initContextState: UserProductsContextType = {
  products: initState,
};

export const ProductsContext =
  createContext<UserProductsContextType>(initContextState);

type childrenType = {
  children?: ReactElement;
};

export const ProductsProvider = ({children}:childrenType):ReactElement=>{
const [products,setProducts]=useState<ProductType[]>(initState)
// useEffect(()=>{
//     const fetchProducts = async () =>{
//         const data =await fetch("http://localhost:3500/products").then(res=>res.json()).then(data=>data.products)
//         setProducts(data)
//     }
//     fetchProducts()
// },[])

return (
    <ProductsContext.Provider value={{products}}>
        {children}
    </ProductsContext.Provider>
)
}


export default ProductsProvider 
