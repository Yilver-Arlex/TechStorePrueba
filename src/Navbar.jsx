function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-slate-200">
      <div className="text-xl font-extrabold text-verde">TechStore Pro</div>
      <ul className="hidden md:flex gap-6 text-sm font-semibold text-texto-dim">
        <li className="cursor-pointer hover:scale-105 transition-transform hover:text-gray-700">
          Inicio
        </li>
        <li className="cursor-pointer hover:scale-105 transition-transform hover:text-gray-700">
          Productos
        </li>
        <li className="cursor-pointer hover:scale-105 transition-transform hover:text-gray-700">
          Nosotros
        </li>
        <li className="cursor-pointer hover:scale-105 transition-transform hover:text-gray-700">
          Contactos
        </li>
      </ul>
      <button
        onClick={() => alert("Ingresando a tung tung sahurlandia")}
        className="bg-verde text-white py-2 px-5 rounded-lg font-bold text-sm hover:bg-[#1fa] hover:text-gray-600 hover:scale-105 transition-all"
      >
        Ingresar
      </button>
    </nav>
  );
}

export default Navbar;
