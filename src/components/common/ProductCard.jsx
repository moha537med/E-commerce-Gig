import { Heart } from "lucide-react";
import { useNavigate } from "react-router-dom"

const ProductCard = ({product}) => {
    const navigate = useNavigate();

  return (
    <div className="product-card" onClick={()=> navigate(`/products/${product.id}`)}>
        <div className="card-img">
            <img src={product.thumbnail} alt={product.title} />
        </div>

        <div className="card-title">
            <h3>{product.title}</h3>
            <span className="price">{product.price}$</span>
        </div>

        <p className="card-desc">
            {product.description.split("").splice(0,50).join("")}...
        </p>
        <button className="fav-btn">
            <Heart size={16} />
        </button>
    </div>
  )
}

export default ProductCard