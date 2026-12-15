import ListProducts from "../components/common/ListProducts"

const Products = () => {
  return (
    <main className="main-products">
        <h1 className="title">All Products</h1>
        <ListProducts limit={0}/>
    </main>
  )
}

export default Products