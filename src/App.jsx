import { Suspense, lazy } from "react"
import { Navigate, Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"

// Lazy-loaded route pages
const Home = lazy(() => import("./pages/Home"))
const Product = lazy(() => import("./pages/product"))
const Contact = lazy(() => import("./pages/Contact"))
const Jobs = lazy(() => import("./pages/Jobs"))
const About = lazy(() => import("./pages/About"))

function App() {
  return (
    <>
      <Navbar />

      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center text-xl font-semibold">
            Loading page...
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/home" element={<Home />} />
          <Route path="/product" element={<Product />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Suspense>
    </>
  )
}

export default App
