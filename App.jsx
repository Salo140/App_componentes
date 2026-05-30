import { useState } from "react";
import Tarjeta from "./Tarjeta";

const juegos = [
  { id: 1, titulo: "Elden Ring", genero: "RPG / Acción", anio: 2022 },
  { id: 2, titulo: "Super Mario Odyssey", genero: "Plataformas", anio: 2017 },
  { id: 3, titulo: "Zelda: Tears of the Kingdom", genero: "Aventura", anio: 2023 },
  { id: 4, titulo: "Hollow Knight", genero: "Metroidvania", anio: 2017 },
  { id: 5, titulo: "Celeste", genero: "Plataformas", anio: 2018 },
];

function App() {
  const [contador, setContador] = useState(0);

  function agregarFavorito() {
    setContador(contador + 1);
  }

  return (
    <div>
      <h1>Mis videojuegos favoritos</h1>
      <p>Favoritos: {contador}</p>

      {juegos.map((juego) => (
        <Tarjeta
          key={juego.id}
          juego={juego}
          onFavorito={agregarFavorito}
        />
      ))}
    </div>
  );
}

export default App;