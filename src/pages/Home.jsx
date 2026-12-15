import { Link } from "react-router-dom"
import ListProducts from "../components/common/ListProducts"
import HeroSection from "../features/home/components/HeroSection"

const Home = () => {
  return (
    <>
    <HeroSection />
    <main className="main-home">
        <h1 className="title">Products</h1>
        <ListProducts limit={8}/>
        <Link to={"/products"} className="products-link">
            See More
        </Link>
    </main>
    </>
  )
}

export default Home