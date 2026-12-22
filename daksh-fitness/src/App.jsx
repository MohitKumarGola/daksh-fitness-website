import { useEffect } from 'react'
import { useRoute, STORE } from './router'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Programs from './components/Programs'
import Features from './components/Features'
import Membership from './components/Membership'
import Gallery from './components/Gallery'
import Motivation from './components/Motivation'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SupplementStore from './components/store/SupplementStore'

export default function App() {
  const route = useRoute()
  useEffect(() => { window.scrollTo(0, 0) }, [route])
  if (route === STORE) return <SupplementStore />
  return (<>
    <Navbar /><main><Hero /><About /><Programs /><Features /><Membership /><Gallery /><Motivation /><Contact /></main><Footer />
  </>)
}
