import Navbar from "./components/layout/Navbar"

function App() {
  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white">

      <Navbar />

      <section className="px-10 py-32">
        
        <h1 className="text-6xl font-bold leading-tight max-w-4xl">
          Luxury Makeup
          <span className="text-pink-500"> Shopping </span>
          Experience
        </h1>

        <p className="mt-8 text-zinc-400 text-lg max-w-2xl">
          Discover premium beauty products with a modern and elegant e-commerce platform.
        </p>

        <button className="mt-10 px-8 py-4 bg-pink-500 rounded-full hover:bg-pink-600 transition duration-300 font-semibold">
          Shop Now
        </button>

      </section>

    </div>
  )
}

export default App