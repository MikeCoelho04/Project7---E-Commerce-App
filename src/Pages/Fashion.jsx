import Header from "../Components/Header"
import Footer from "../Components/Footer"
import Products from "../Components/Products"
import CategoryBanner from "../Components/CategoryBanner"
import './Styles/selectedCategory.css'


function Fashion () {

  return(
    <>
      <CategoryBanner category={'Fashion'} description={'Discover the best model shirts.'} />

      <section id="featured-products">

        <span className="category-filter">25 Products found</span>

        <div id="products-container">

          <Products link={'https://dummyjson.com/products/category/mens-shirts'} />
          <Products link={'https://dummyjson.com/products/category/womens-dresses'} />
          <Products link={'https://dummyjson.com/products/category/tops'} />
          <Products link={'https://dummyjson.com/products/category/mens-shoes'} />
          <Products link={'https://dummyjson.com/products/category/womens-shoes'} />

        </div>

      </section>
    </>
  )

}

export default Fashion