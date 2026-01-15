import { useState, useEffect } from 'react'
import '../Pages/Styles/Product.css'

function Products ( { start = 0, end = 194, link='https://dummyjson.com/products?limit=194' }) {

  const [products, setProducts] = useState([])

  useEffect(() => {
    fetchProducts()
  }, [])

  async function fetchProducts () {

    try {

      const res = await fetch(link)
      const data = await res.json()
      setProducts(data.products)

    } catch (error) {
      console.log(error)
    }

  }

  const visibleProducts = products.slice(start, end)

  return (
    <>
      {visibleProducts.map(product => (

        <div className="product-container">

          <div className="top-container">
            <img className="product-image" src={product.images[0]} alt="" />
            <span className="discount-tag">-{(product.discountPercentage).toFixed(0)}%</span>
          </div>

          <div className="product-details">

            <span className="product-category">{product.category}</span>
            <h3 className="product-title">{product.title}</h3>
            <span className="products-rating">
            </span>
            {product.discountPercentage ? 
            <div className="prices">

              <span className="discounted-price">€ {(Number(product.price)*((100-product.discountPercentage)/100)).toFixed(2)}</span>
              <span className="original-price">€ {product.price}</span>

            </div> : <span>€ {product.price}</span>}

          </div>

        </div>

      ))}
    </>
  )

}

export default Products