import Header from "../Components/Header"
import Footer from "../Components/Footer"
import Products from "../Components/Products"
import CategoryBanner from "../Components/CategoryBanner"
import './Styles/selectedCategory.css'


function Accessories () {

  return(
    <>
      <CategoryBanner category={'Accessories'} description={'Discover the best accessories products.'} />

      <section id="featured-products">

        <span className="category-filter" >19 Products found</span>

        <div id="products-container">

          <Products link={'https://dummyjson.com/products/category/mens-watches'} />

          <Products link={'https://dummyjson.com/products/category/womens-watches'} />

          <Products link={'https://dummyjson.com/products/category/womens-jewellery'} />

          <Products link={'https://dummyjson.com/products/category/sunglasses'} />


        </div>

      </section>
    </>
  )

}

export default Accessories