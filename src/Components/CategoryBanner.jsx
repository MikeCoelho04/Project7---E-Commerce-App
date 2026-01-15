import { Link } from 'react-router'
import '../Pages/Styles/Product.css'
import '../Pages/Styles/CategoryBanner.css'

function CategoryBanner ( { category }) {

  return(
    <section className='category-banner'>

      <div>
        <Link className='nav-link' to={'/'}>Home</Link>
        <span>/</span> 
        {category}
      </div>

      <h3>{category}</h3>

      <p>Discover the best electronic products with cutting-edge technology.
</p>

    </section>
  )

}

export default CategoryBanner