import CategoryBanner from "../Components/CategoryBanner"
import Products from "../Components/Products"
import './Styles/selectedCategory.css'

function HomeCategory() {

  return(
    <>
      <CategoryBanner category={'Home'} description={'Discover the best decoration.'} />

      <section id="featured-products">

        <span className="category-filter">10 Products found</span>

        <div id="products-container">

          <Products link={'https://dummyjson.com/products/category/furniture'} />
          <Products link={'https://dummyjson.com/products/category/home-decoration'} />

        </div>

      </section>
    </>
  )

}

export default HomeCategory