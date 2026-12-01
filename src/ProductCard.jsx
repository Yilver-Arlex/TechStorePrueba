function ProductCard(props) {
  return (
    <div className="flex flex-col gap-2 p-4 rounded-xl shadow-md bg-white hover:scale-105 hover:bg-gray-50 transition-all">
      <img src={props.imagen} className="rounded-lg" />
      {/*Para colocarle el tamaño deseado a un img de una forma sencilla a un img: busca de derecha a izquierda el primer ? que apareces borra del ? en adelante osea despues del signo de ? pero no el ?, y por lo que se muestre aqui: ?w=400&h=300&fit=crop"*/}
      <h3 className="font-bold text-lg">{props.nombre}</h3>
      <p className="text-texto-dim">{props.descripcion}</p>
      <p className="text-verde font-extrabold">{props.precio}</p>
    </div>
  );
}

export default ProductCard;
