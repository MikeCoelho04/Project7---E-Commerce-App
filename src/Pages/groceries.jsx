import Products from "../Components/Products"
import CategoryBanner from "../Components/CategoryBanner"
import './Styles/selectedCategory.css'


function Groceries () {

  return(
    <>
      <CategoryBanner category={'Groceries'} description={'Discover the best food.'} />

      <section id="featured-products">

        <span className="category-filter">27 Products found</span>

        <div id="products-container">

          <Products link={'https://dummyjson.com/products/category/Groceries'} />

        </div>

      </section>
    </>
  )

}

export default Groceries