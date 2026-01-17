import Header from "../Components/Header"
import Footer from "../Components/Footer"
import Products from "../Components/Products"
import CategoryBanner from "../Components/CategoryBanner"
import './Styles/selectedCategory.css'


function Eletronics () {

  return(
    <>
      <CategoryBanner category={'Eletronics'} description={'Discover the best electronic products with cutting-edge technology.'} />

      <section id="featured-products">

        <span className="category-filter">24 Products found</span>

        <div id="products-container">

          <Products link={'https://dummyjson.com/products/category/smartphones'} />

          <Products link={'https://dummyjson.com/products/category/tablets'} />

          <Products link={'https://dummyjson.com/products/category/laptops'} />

        </div>

      </section>
    </>
  )

}

export default Eletronics