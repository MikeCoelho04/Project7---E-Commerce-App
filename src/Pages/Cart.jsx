import { Link } from "react-router"
import './Styles/Cart.css'

function Cart () {

  return(
    <section id="cart">

      <Link to='/'>
        <button className="go-back-button">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" class="lucide lucide-arrow-left w-5 h-5" dataFgCk8a5="86.17:86.15090:/src/app/components/CartPage.tsx:81:13:2826:33:e:ArrowLeft::::::BDTL"><path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path></svg>
          Continue Shopping
        </button>
      </Link>
      <h3>Shopping Cart</h3>
      <span>3 items in your cart</span>

      <div className="cart-container">

        <div className="cart-items">
          
          <div class="cart-item">

            <img src="https://cdn.dummyjson.com/product-images/womens-bags/blue-women's-handbag/3.webp" alt="" />

            <div class="cart-item-description">

              <div>
                <h5>Premium Sneakers Collection</h5>
                <span className="item-category">Footwear</span>
                <div className="item-specs">
                  <span>Color: White</span>
                  <span>Size: US 10</span>
                </div>
                <div className="quantity-controls">
                  <button className="item-controls">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-minus w-4 h-4" data-fg-ck8a57="86.17:86.15090:/src/app/components/CartPage.tsx:157:29:6328:29:e:Minus::::::Cd65"><path d="M5 12h14"></path></svg>
                  </button>
                  <span>9</span>
                  <button className="item-controls">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus w-4 h-4" data-fg-ck8a61="86.17:86.15090:/src/app/components/CartPage.tsx:164:29:6770:28:e:Plus::::::MOt"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
                  </button>
                </div>
              </div>

              <div className="cart-item-description-right-side">
                <button className="cancel-button">
                  <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="oklch(0.551 0.027 264.364)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x w-5 h-5 text-gray-500" data-fg-ck8a40="86.17:86.15090:/src/app/components/CartPage.tsx:132:27:5155:39:e:X::::::f8t"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
                </button>
                <div>
                  <p className="item-total-price">€1161.00</p>
                  <span className="item-unit-price">€129 each</span>
                </div>
              </div>
            </div>

          </div>

        </div>

        <div className="cart-summary">

          <div>

            <h5>Order Summary</h5>
            <div>
              <p>Subtotal</p>
              <p>€816.00</p>
            </div>
            <div>
              <p>Shipping</p>
              <p>FREE</p>
            </div>
            <div>
              <p>Tax (8%)</p>
              <p>€65.28</p>
            </div>

            <div>
              <p>Total</p>
              <p>€881.28</p>
            </div>

            <button className="checkout-button">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-lock w-4 h-4" data-fg-ck8a131="86.17:86.15090:/src/app/components/CartPage.tsx:254:19:10701:28:e:Lock::::::D39I"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              Proceed to Checkout
            </button>
            
            <button className="shopping-button">Continue Shopping</button>

            <section className="payments-methods">
              
              <p>We accept</p>

              <div>
                <span>VISA</span>
                <span>Mastercard</span>
                <span>PayPal</span>
                <span>Apple Pay</span>
              </div>

              <p>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-lock w-4 h-4" data-fg-ck8a151="86.17:86.15090:/src/app/components/CartPage.tsx:276:21:11866:28:e:Lock::::::D39I"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                Secure SSL Encrypted Payment
              </p>

            </section>

          </div>

        </div>

      </div>

    </section>
  )

}

export default Cart