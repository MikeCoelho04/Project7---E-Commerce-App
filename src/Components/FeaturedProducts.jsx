import Products from "./Products"
import '../Pages/Styles/FeaturedProducts.css'


function FeaturedProducts() {

  return (
    <>
      <section id="featured-products">

        <div className="header">

          <div>
            <h2>Featured Products</h2>
            <span>Discover our handpicked selection</span>
          </div>

          <button>View All →</button>

        </div>

        <div id="products-container">

          <Products start={0} end={8} link={'https://dummyjson.com/products?limit=194'} />

        </div>

      </section>
    </>
  )

}

export default FeaturedProducts
