import Products from "../Components/Products"
import CategoryBanner from "../Components/CategoryBanner"
import './Styles/selectedCategory.css'


function SportsAccessories () {

  return(
    <>
      <CategoryBanner category={'Sports Accessories'} description={'Discover the best accessories to do sports.'} />

      <section id="featured-products">

        <span className="category-filter">21 Products found</span>

        <div id="products-container">

          <Products link={'https://dummyjson.com/products/category/sports-accessories'} />

        </div>

      </section>
    </>
  )

}

export default SportsAccessories