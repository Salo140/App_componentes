function Tarjeta({ juego, onFavorito }) { //Recibimos el objeto juego y la funcion onFavorito como props desde App.jsx
  return (
    <div>
      <h2>{juego.titulo}</h2>
      <p>{juego.genero} · {juego.anio}</p>
      <button onClick={onFavorito}>❤️ Favorito</button>
    </div>
  );
}

export default Tarjeta;