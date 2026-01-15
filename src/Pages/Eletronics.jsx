import Header from "../Components/Header"
import Footer from "../Components/Footer"
import Products from "../Components/Products"
import CategoryBanner from "../Components/CategoryBanner"
import './Styles/selectedCategory.css'


function Eletronics () {

  return(
    <>
      <CategoryBanner category={'Eletronics'} />

      <section id="featured-products">

        <span className="category-filter">9 Products found</span>

        <div id="products-container">

          <Products start={0} end={16} link={'https://dummyjson.com/products/category/smartphones'} />

        </div>

      </section>
    </>
  )

}

export default Eletronics