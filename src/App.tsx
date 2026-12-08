import { useState } from 'react'
import { DemoBanner } from './components/DemoBanner'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { MenuSection } from './components/MenuSection'
import { DishModal } from './components/DishModal'
import { Gallery } from './components/Gallery'
import { Reservation } from './components/Reservation'
import { ContactHours } from './components/ContactHours'
import { Footer } from './components/Footer'
import type { Dish } from './data/menu'

export default function App() {
  const [openDish, setOpenDish] = useState<Dish | null>(null)

  return (
    <>
      <DemoBanner />
      <Header />
      <Hero />
      <About />
      <MenuSection onOpenDish={setOpenDish} />
      <Gallery />
      <Reservation />
      <ContactHours />
      <Footer />
      {openDish && <DishModal dish={openDish} onClose={() => setOpenDish(null)} />}
    </>
  )
}
