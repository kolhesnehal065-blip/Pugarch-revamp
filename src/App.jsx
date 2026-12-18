import { Routes, Route } from 'react-router-dom'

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
import PrivacyPolicy from './pages/PrivacyPolicy'
import Terms from './pages/Terms'
import WhatsAppPolicy from './pages/WhatsAppPolicy'
import Blog from './pages/Blog'
import JoinUs from './pages/JoinUs'

function Home() {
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

function ComingSoon({ title }) {
  return (
    <main className="sec">
      <p className="eyebrow">PugArch Technology</p>
      <h1>{title}</h1>
      <p className="body">This page is being prepared.</p>
    </main>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/whatsapp" element={<WhatsAppPolicy />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/join-us" element={<JoinUs />} />
      <Route path="*" element={<ComingSoon title="Page not found" />} />
    </Routes>
  )
}
