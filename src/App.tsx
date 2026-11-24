import Navbar from "./Navbar.jsx";

function App() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-10">
      <Navbar />
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="flex flex-col gap-2 p-4 rounded-xl shadow-md bg-white hover:scale-105 hover:bg-gray-50 transition-all">
          <img
            src="https://images.unsplash.com/photo-1768511526475-aebb7b521580?w=400&h=300&fit=crop"
            className="rounded-lg"
          />
          <h3 className="font-bold text-lg">Mouse Inalambrico</h3>
          <p className="text-texto-dim">Mouse ergonómico, conexión Bluetooth</p>
          <p className="text-verde font-extrabold">$89.900</p>
        </div>

        <div className="flex flex-col gap-2 p-4 rounded-xl shadow-md bg-white hover:scale-105 hover:bg-gray-50 transition-all">
          <img
            src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop"
            className="rounded-lg"
          />
          <h3 className="font-bold text-lg">Teclado Mecanico</h3>
          <p className="text-texto-dim">Swithces azules, retroiluminado RGB</p>
          <p className="text-verde font-extrabold">$149.900</p>
        </div>

        <div className="flex flex-col gap-2 p-4 rounded-xl shadow-md bg-white hover:scale-105 hover:bg-gray-50 transition-all">
          <img
            src="https://images.unsplash.com/photo-1570485071395-29b575ea3b4e?w=400&h=300&fit=crop"
            className="rounded-lg"
          />{" "}
          {/*Para colocarle el tamaño deseado a un img de una forma sencilla a un img: busca de derecha a izquierda el primer ? que apareces borra del ? en adelante osea despues del signo de ? pero no el ?, y por lo que se muestre aqui: ?w=400&h=300&fit=crop"*/}
          <h3 className="font-bold text-lg">Monitor 24</h3>
          <p className="text-texto-dim">Full HD, 75hz, panel IPS</p>
          <p className="text-verde font-extrabold">$899.900</p>
        </div>
      </section>

      <footer className="bg-verde text-white py-2 px-5 rounded-lg font-bold text-sm hover:scale-105 transition-all hover:bg-[#8f8] hover:text-gray-600">
        <p>© 2026 TechStore Pro</p>
        <p className="text-sm">Hecho con Tailwind CSS</p>
      </footer>
    </main>
  );
}

export default App;
