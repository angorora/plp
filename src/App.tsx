
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import ProductListing from './pages/product-listing/ProductListing'

function App() {
  //https://equalexperts.github.io/frontend-take-home-test-data/products.json
  return (
    <BrowserRouter>
       <Routes>
        <Route index element={<ProductListing/>}>

        </Route>
       </Routes>
    </BrowserRouter>
  )
}

export default App
