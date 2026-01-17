import Products from "../Components/Products"
import CategoryBanner from "../Components/CategoryBanner"
import './Styles/selectedCategory.css'


function Mobile () {

  return(
    <>
      <CategoryBanner category={'Mobile'} description={'Discover the best phones with cutting-edge technology.'} />

      <section id="featured-products">

        <span className="category-filter">14 Products found</span>

        <div id="products-container">

          <Products link={'https://dummyjson.com/products/category/mobile-accessories'} />

        </div>

      </section>
    </>
  )

}

export default Mobile