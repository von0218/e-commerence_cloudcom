function Navbar() {
  return (
    <nav className="flex items-center justify-between px-10 py-6 border-b border-zinc-800 bg-[#0B0B0F]">
      
      <h1 className="text-2xl font-bold tracking-wide text-white">
        GlowCart
      </h1>

      <div className="flex items-center gap-8 text-sm uppercase tracking-wider text-zinc-300">
        
        <a 
          href="/" 
          className="hover:text-pink-500 transition duration-300"
        >
          Home
        </a>

        <a 
          href="/shop"
          className="hover:text-pink-500 transition duration-300"
        >
          Shop
        </a>

        <a 
          href="/cart"
          className="hover:text-pink-500 transition duration-300"
        >
          Cart
        </a>

        <a 
          href="/login"
          className="hover:text-pink-500 transition duration-300"
        >
          Login
        </a>

      </div>
    </nav>
  )
}

export default Navbar