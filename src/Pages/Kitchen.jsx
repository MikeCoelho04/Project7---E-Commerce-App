import Products from "../Components/Products"
import CategoryBanner from "../Components/CategoryBanner"
import './Styles/selectedCategory.css'


function Kitchen () {

  return(
    <>
      <CategoryBanner category={'Kitchen'} description={'Discover the best kitchen accessories with cutting-edge technology.'} />

      <section id="featured-products">

        <span className="category-filter">30 Products found</span>

        <div id="products-container">

          <Products link={'https://dummyjson.com/products/category/kitchen-accessories'} />

        </div>

      </section>
    </>
  )

}

export default Kitchen