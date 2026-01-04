import Header from './components/Header'
import Hero from './components/Hero'
import WhyChooseUs from './components/WhyChooseUs'
import Services from './components/Services'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Partners from './components/Partners'
import Approach from './components/Approach'


export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Partners />
        <Approach />
        <WhyChooseUs />
        <Contact />
      </main>
      <Footer />
    </>
  )
}