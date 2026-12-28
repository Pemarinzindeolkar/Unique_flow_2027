import { Routes, Route } from 'react-router-dom'
import CursorSpotlight from './components/CursorSpotlight'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Judges from './pages/Judges'
import Rappers from './pages/Rappers'
import LiveSchedule from './pages/LiveSchedule'
import SelectionRounds from './pages/SelectionRounds'
import SelectedRappers from './pages/SelectedRappers'
import Announcements from './pages/Announcements'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <CursorSpotlight />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/judges" element={<Judges />} />
          <Route path="/rappers" element={<Rappers />} />
          <Route path="/live" element={<LiveSchedule />} />
          <Route path="/rounds" element={<SelectionRounds />} />
          <Route path="/selected" element={<SelectedRappers />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}