import '../Pages/Styles/Header.css'
import { Link } from 'react-router'

function Header () {

  return(
    <>

      <header>

        <Link to='/' className='logo'>Áurea</Link>

        <div className="header-links">
          <a href="">New Arrivals</a>
          <a href="">Men</a>
          <a href="">Women</a>
          <a href="">Accessories</a>
          <a href="">Sale</a>
        </div>
        
        <div className="search-buttons">
        
          <form action="">
            <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="rgba(0, 0, 0, 0.4)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search w-4 h-4 text-gray-500 mr-2" data-fg-d5jy26="1.19:1.2932:/src/app/components/Header.tsx:43:15:1750:49:e:Search::::::JQL"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg>
            <input type="text" placeholder='Search products...'/>
          </form>

          <div>
            <button>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user w-5 h-5" data-fg-d5jy32="1.19:1.2932:/src/app/components/Header.tsx:56:15:2314:28:e:User::::::0ls"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
            </button>

            <button>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-heart w-5 h-5" data-fg-d5jy34="1.19:1.2932:/src/app/components/Header.tsx:59:15:2465:29:e:Heart::::::DhJl"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
            </button>

            <Link to='/cart'>
              <button id="cart-button">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shopping-cart w-5 h-5" data-fg-d5jy36="1.19:1.2932:/src/app/components/Header.tsx:62:15:2626:36:e:ShoppingCart::::::CXQj"><circle cx="8" cy="21" r="1"></circle><circle cx="19" cy="21" r="1"></circle><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path></svg>
                <span>3</span>
              </button>
            </Link>
          </div>
        
        </div>

      </header>

    </>
  )

}

export default Header


