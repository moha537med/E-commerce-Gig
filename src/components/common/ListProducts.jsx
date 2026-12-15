import { useEffect, useState } from "react"
import { getAllProducts } from "../../features/products/services/products";
import ProductCard from "./ProductCard";

const ListProducts = ({limit}) => {

  const [data , setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(()=> {
    const getLimitProducts = async () => {
      try {
        setLoading(true)
        const products = await getAllProducts({limit});
        setData(products.products);
      } catch (error) {
        setError(error)
      }finally{
        setLoading(false)
      }
    }

    getLimitProducts()
  } , [limit])

  return (
    <section className="listProducts-section">
      {loading && <p>Loading....</p>}
      {!loading && error &&<p>{error}</p>}
        {!loading && !error && data.length > 0 && data.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
    </section>
  )
}

export default ListProducts