import { useState } from "react"

const sizes = ["XS" , "S"  , "M" , "L"]

const ProductDetailsCard = ({product}) => {

    const [size , setSize] = useState("S")

  return (
    <div className="productDetails-card">
        <div className="card-img">
            <img src={product.thumbnail} alt={product.title} />
        </div>

        <div className="content">
            <span className="badge">New!</span>       
            <div className="card-title">
                <h1>{product.title}</h1>
                <span className="price">{product.price}$</span>
            </div>

            <p className="card-brand">
                Brand: H & M
            </p>

            <p className="card-desc">
                {product.description}
            </p>

            <span className="size">Size</span>
            <div className="size-btns">
                {sizes.map(s => (
                    <button key={s} className={`size-btn ${size === s && "active"}`} onClick={()=> setSize(s)}>{s}</button>
                ))}
            </div>

            <button className="add-btn">
                Add To Cart
            </button>
        </div>
    </div>
  )
}

export default ProductDetailsCard