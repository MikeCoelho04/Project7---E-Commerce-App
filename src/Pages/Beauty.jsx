import CategoryBanner from "../Components/CategoryBanner"
import Products from "../Components/Products"
import './Styles/selectedCategory.css'

function Beauty() {

  return(
    <>
      <CategoryBanner category={'Beauty'} description={'Discover the best make-up / fragrances.'} />

      <section id="featured-products">

        <span className="category-filter">13 Products found</span>

        <div id="products-container">

          <Products link={'https://dummyjson.com/products/category/beauty'} />
          <Products link={'https://dummyjson.com/products/category/fragrances'} />
          <Products link={'https://dummyjson.com/products/category/skin-care'} />

        </div>

      </section>
    </>
  )

}

export default Beauty