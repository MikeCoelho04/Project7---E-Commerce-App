import Products from "../Components/Products"
import CategoryBanner from "../Components/CategoryBanner"
import './Styles/selectedCategory.css'


function Motors () {

  return(
    <>
      <CategoryBanner category={'Motors'} description={'Discover the best cars.'} />

      <section id="featured-products">

        <span className="category-filter">10 Products found</span>

        <div id="products-container">

          <Products link={'https://dummyjson.com/products/category/vehicle'} />
          <Products link={'https://dummyjson.com/products/category/motorcycle'} />

        </div>

      </section>
    </>
  )

}

export default Motors