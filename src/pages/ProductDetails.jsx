import { useEffect, useState } from "react";
import ProductDetailsCard from "../features/products/components/ProductDetailsCard"
import { getProductData } from "../features/products/services/products";
import { useParams } from "react-router-dom";

const ProductDetails = () => {
    const {id} = useParams();
    const [data , setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
  
    useEffect(()=> {
      const getLimitProducts = async () => {
        try {
          setLoading(true)
          const products = await getProductData(id);
          setData(products);
          console.log(products)
        } catch (error) {
          setError(error)
        }finally{
          setLoading(false)
        }
      }
  
      getLimitProducts()
    } , [id])
  return (
    <main className="main-productDetails">
      {loading && <p>Loading....</p>}
      {!loading && error &&<p>{error}</p>}
      {!loading && !error && data &&  <ProductDetailsCard key={data.id} product={data} /> }
    </main>
  )
}

export default ProductDetails