import Header from "../Components/Header"
import Footer from "../Components/Footer"
import Products from "../Components/Products"
import CategoryBanner from "../Components/CategoryBanner"
import './Styles/selectedCategory.css'


function Bags () {

  return(
    <>
      <CategoryBanner category={'Bags'} description={'Discover the best bags.'} />

      <section id="featured-products">

        <span className="category-filter">5 Products found</span>

        <div id="products-container">

          <Products start={0} end={5} link={'https://dummyjson.com/products/category/womens-bags'} />

        </div>

      </section>
    </>
  )

}

export default Bags