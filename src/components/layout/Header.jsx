import { UserRound } from "lucide-react"
import logo from "../../assets/logo.png"
const Header = () => {
  return (
    <header>
        <div className="logo">
            <img src={logo} alt="logo" />
            <p>Minimal <span>Shop</span>ping</p>
        </div>

        <UserRound className="icon-profile"/>
    </header>
  )
}

export default Header