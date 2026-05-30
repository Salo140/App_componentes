function Tarjeta({ juego, onFavorito }) {
  return (
    <div>
      <h2>{juego.titulo}</h2>
      <p>{juego.genero} · {juego.anio}</p>
      <button onClick={onFavorito}>❤️ Favorito</button>
    </div>
  );
}

export default Tarjeta;