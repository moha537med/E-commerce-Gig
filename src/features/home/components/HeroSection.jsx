import image  from "../../../assets/image 2.png"
const HeroSection = () => {
  return (
    <section className="hero-section">
      <img src={image} alt="hero-image" />
        <p className="content">
            Get 50%  Off on Selected categories
        </p>
    </section>
  )
}

export default HeroSection