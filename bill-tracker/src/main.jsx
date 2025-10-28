import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Navigation from './Navigation.jsx'
import Body from './Body.jsx'
import Details from './details.jsx'
import Footer from './footer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Navigation />
    <Body />
    <Details />
    <Footer />
  </StrictMode>
)
