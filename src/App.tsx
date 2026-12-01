import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import ProductCard from "./ProductCard.jsx";

const productos = [
  {
    nombre: "Mouse Inalámbrico",
    descripcion: "Mouse ergonomico, conexion Bluetooth",
    precio: "$89.900",
    imagen:
      "https://images.unsplash.com/photo-1624116518496-993146f67f4a?w=400&h=300&fit=crop",
  },
  {
    nombre: "Teclado Mecánico",
    descripcion: "Switches azules, retroiluminados RGB",
    precio: "$149.900",
    imagen:
      "https://images.unsplash.com/photo-1574012716378-0ca6f4c18c08?w=400&h=300&fit=crop",
  },
  {
    nombre: 'Monitor 24"',
    descripcion: "Full HD, 75Hz, panel IPS",
    precio: "$899.000",
    imagen:
      "https://plus.unsplash.com/premium_photo-1680721575441-18d5a0567269?w=400&h=300&fit=crop",
  },
  {
    nombre: "Audifonos Bluetooth",
    descripcion: "Cancelación de ruido, 20h de batería",
    precio: "$199.900",
    imagen:
      "https://images.unsplash.com/photo-1692160756286-577a79b17e68?w=400&h=300&fit=crop",
  },
];

function App() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-10">
      <Navbar />
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {productos.map((p) => (
          <ProductCard
            key={p.nombre}
            nombre={p.nombre}
            descripcion={p.descripcion}
            precio={p.precio}
            imagen={p.imagen}
          />
        ))}
      </section>
      <Footer />
    </main>
  );
}

export default App;
