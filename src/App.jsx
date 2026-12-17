import AnimationProvider from './components/AnimationProvider'
import Particles from './components/Particles'
import SmoothScroll from './components/SmoothScroll'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Products from './components/Products'
import Clients from './components/Clients'
import Industries from './components/Industries'
import Standards from './components/Standards'
import Contact from './components/Contact'

export default function App() {
  return (
    <>
      <SmoothScroll />
      <AnimationProvider />
      <Particles />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Products />
        <Clients />
        <Industries />
        <Standards />
        <Contact />
      </main>
    </>
  )
}
