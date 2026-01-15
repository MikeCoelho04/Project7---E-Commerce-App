import '../Pages/Styles/Footer.css'

function Footer () {

  return(
    <footer>

      <div>

        <div className='left-part'>
          <h4>ÁUREA</h4>
          <p>Your one-stop destination for premium fashion and lifestyle products.</p>
          <div>
            <a href="">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-facebook w-5 h-5" data-fg-bb4411="1.26:1.3759:/src/app/components/Footer.tsx:18:17:804:32:e:Facebook::::::B13P"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-instagram w-5 h-5" data-fg-bb4413="1.26:1.3759:/src/app/components/Footer.tsx:21:17:946:33:e:Instagram::::::BBKD"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
            </a>
            <a href="">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-twitter w-5 h-5" data-fg-bb4415="1.26:1.3759:/src/app/components/Footer.tsx:24:17:1089:31:e:Twitter::::::BpCU"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
            </a>
            <a href="">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-youtube w-5 h-5" data-fg-bb4417="1.26:1.3759:/src/app/components/Footer.tsx:27:17:1230:31:e:Youtube::::::EC2g"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"></path><path d="m10 15 5-3-5-3z"></path></svg>
            </a>
          </div>
        </div>

        <div className="right-part">

          <div>

            <h5>Shop</h5>

            <ul>
              <li>
                New Arrivals
              </li>
              <li>
                Best Sellers
              </li>
              <li>
                Sale
              </li>
              <li>
                Collections
              </li>
            </ul>

          </div>

          <div>

            <h5>Customer Service</h5>

            <ul>

              <li>Contact Us</li>
              <li>Shipping Info</li>
              <li>Returns</li>
              <li>FAQ</li>

            </ul>

          </div>

          <div>

            <h5>Newsletter</h5>

            <p>Subscribe to get special offers and updates.</p>

            <form action="">
              <input type="email" placeholder='Your email'/>
              <button>Subscribe</button>
            </form>

          </div>

        </div>

      </div>

      <div className='bottom-part'>

        <p>© 2026 ÁUREA. All rights reserved.</p>

        <ul>
          <li>Privacy Policy</li>
          <li>Terms of Service</li>
          <li>Cookie Policy</li>
        </ul>

      </div>

    </footer>
  )

}

export default Footer