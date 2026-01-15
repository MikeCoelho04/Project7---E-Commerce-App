import Header from "../Components/Header"
import Footer from "../Components/Footer"
import Products from "../Components/Products"
import CategoryBanner from "../Components/CategoryBanner"
import './Styles/selectedCategory.css'


function Fashion () {

  return(
    <>
      <CategoryBanner category={'Fashion'} />

      <section id="featured-products">

        <span className="category-filter">5 Products found</span>

        <div id="products-container">

          <Products start={0} end={5} link={'https://dummyjson.com/products/category/mens-shirts'} />

        </div>

      </section>
    </>
  )

}

export default Fashion