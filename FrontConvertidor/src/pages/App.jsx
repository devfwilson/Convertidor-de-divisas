import { Convertidor } from '../components/convertidor/Convertidor.jsx'
import { Navbar } from '../components/navbar/Navbar.jsx'
import { Footer } from '../components/footer/Footer.jsx'

export const App = () => {
  return (
    <main>
      <Navbar />
      <Convertidor />
      <Footer />
    </main>
  )
}
