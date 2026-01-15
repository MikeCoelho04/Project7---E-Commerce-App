import Header from "../Components/Header"
import Footer from "../Components/Footer"
import Products from "../Components/Products"
import CategoryBanner from "../Components/CategoryBanner"
import './Styles/selectedCategory.css'


function Accessories () {

  return(
    <>
      <CategoryBanner category={'Accessories'} />

      <section id="featured-products">

        <span className="category-filter">3 Products found</span>

        <div id="products-container">

          <Products start={0} end={3} link={'https://dummyjson.com/products/category/womens-jewellery'} />

          <Products start={0} end={10} link={'https://dummyjson.com/products/category/womens-watches'} />

        </div>

      </section>
    </>
  )

}

export default Accessories