import '../Pages/Styles/Category.css'
import { Link } from 'react-router'

function Category() {

  return(
    <>
      <section id="home-category">

        <h2>Shop by Category</h2>

        <p>Browse through our popular categories</p>

        <div className='category-container'>

          <Link to='/eletronics' className='category-box'>

            <div class="category-icon category-icon-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-headphones w-8 h-8" data-fg-ejdj12="1.24:1.2205:/src/app/components/Categories.tsx:57:21:1731:28:e:Icon"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"></path></svg>
            </div>

            <h3 className="category-name">Eletronics</h3>

            <span className='category-products-amount'>245 products</span>

          </Link>

          <Link to='/fashion' className='category-box'>

            <div class="category-icon category-icon-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shirt w-8 h-8" data-fg-ejdj12="1.24:1.2205:/src/app/components/Categories.tsx:57:21:1731:28:e:Icon"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"></path></svg>
            </div>

            <h3  className="category-name">Fashion</h3>

            <span className="category-products-amount">532 products</span>

          </Link>

          <Link to="/accessories" className='category-box'>

            <div class="category-icon category-icon-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-watch w-8 h-8" data-fg-ejdj12="1.24:1.2205:/src/app/components/Categories.tsx:57:21:1731:28:e:Icon"><circle cx="12" cy="12" r="6"></circle><polyline points="12 10 12 12 13 13"></polyline><path d="m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05"></path><path d="m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05"></path></svg>
            </div>

            <h3 className="category-name">Accessories</h3>

            <span className="category-products-amount">187 products</span>

          </Link>

          <Link to="/bags" className='category-box'>

            <div class="category-icon category-icon-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shopping-bag w-8 h-8" data-fg-ejdj12="1.24:1.2205:/src/app/components/Categories.tsx:57:21:1731:28:e:Icon"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>    
            </div>

            <h3 className="category-name">Bags</h3>

            <span className="category-products-amount">98 products</span>

          </Link>

          <Link to='beauty' className='category-box'>

            <div className="category-icon category-icon-5">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sparkles w-8 h-8" data-fg-ejdj12="106.6:106.3445:/src/app/components/Categories.tsx:113:21:2970:28:e:Icon"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path><path d="M20 3v4"></path><path d="M22 5h-4"></path><path d="M4 17v2"></path><path d="M5 18H3"></path></svg>
            </div>

            <h3 className="category-name">Beauty</h3>

            <span className="category-products-amount">98 products</span>

          </Link>

          <Link to='beauty' className='category-box'>

            <div className="category-icon category-icon-6">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-house w-8 h-8" data-fg-ejdj12="106.6:106.3445:/src/app/components/Categories.tsx:113:21:2970:28:e:Icon"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>
            </div>

            <h3 className="category-name">Home</h3>

            <span className="category-products-amount">98 products</span>

          </Link>

          <Link to='beauty' className='category-box'>

            <div className="category-icon category-icon-7">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shopping-cart w-8 h-8" data-fg-ejdj12="106.6:106.3445:/src/app/components/Categories.tsx:113:21:2970:28:e:Icon"><circle cx="8" cy="21" r="1"></circle><circle cx="19" cy="21" r="1"></circle><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path></svg>
            </div>

            <h3 className="category-name">Groceries</h3>

            <span className="category-products-amount">98 products</span>

          </Link>

          <Link to='beauty' className='category-box'>

            <div className="category-icon category-icon-8">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-utensils-crossed w-8 h-8" data-fg-ejdj12="106.6:106.3445:/src/app/components/Categories.tsx:113:21:2970:28:e:Icon"><path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8"></path><path d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7"></path><path d="m2.1 21.8 6.4-6.3"></path><path d="m19 5-7 7"></path></svg>
            </div>

            <h3 className="category-name">Kitchen</h3>

            <span className="category-products-amount">98 products</span>

          </Link>

          <Link to='beauty' className='category-box'>

            <div className="category-icon category-icon-9">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-smartphone w-8 h-8" data-fg-ejdj12="106.6:106.3445:/src/app/components/Categories.tsx:113:21:2970:28:e:Icon"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"></rect><path d="M12 18h.01"></path></svg>
            </div>

            <h3 className="category-name">Mobile Accessories</h3>

            <span className="category-products-amount">98 products</span>

          </Link>

          <Link to='beauty' className='category-box'>

            <div className="category-icon category-icon-10">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-car w-8 h-8" data-fg-ejdj12="106.6:106.3445:/src/app/components/Categories.tsx:113:21:2970:28:e:Icon"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"></path><circle cx="7" cy="17" r="2"></circle><path d="M9 17h6"></path><circle cx="17" cy="17" r="2"></circle></svg>
            </div>

            <h3 className="category-name">Motors</h3>

            <span className="category-products-amount">98 products</span>

          </Link>

          <Link to='beauty' className='category-box'>

            <div className="category-icon category-icon-11">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-dumbbell w-8 h-8" data-fg-ejdj12="106.6:106.3445:/src/app/components/Categories.tsx:113:21:2970:28:e:Icon"><path d="M14.4 14.4 9.6 9.6"></path><path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z"></path><path d="m21.5 21.5-1.4-1.4"></path><path d="M3.9 3.9 2.5 2.5"></path><path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z"></path></svg>
            </div>

            <h3 className="category-name">Sports Accessories</h3>
            
            <span className="category-products-amount">98 products</span>

          </Link>

        </div>

      </section>
    </>
  )

}

export default Category