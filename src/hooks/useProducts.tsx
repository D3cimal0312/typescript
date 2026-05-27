import { useContext } from "react";
import { type UserProductsContextType } from "../context/ProductsProvider";
import { ProductsContext } from "../context/ProductsProvider";

const useProducts = ():UserProductsContextType=>{
    return useContext(ProductsContext)
}

export default useProducts 