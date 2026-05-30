import { useState } from "react"; //Importamos el hook useState para manejar el estado del contador de favoritos 
import Tarjeta from "./Tarjeta"; //Importamos el componente Tarjeta para mostrar cada juego en una tarjeta individual

const juegos = [
  { id: 1, titulo: "Elden Ring", genero: "RPG / Acción", anio: 2022 },
  { id: 2, titulo: "Super Mario Odyssey", genero: "Plataformas", anio: 2017 },
  { id: 3, titulo: "Zelda: Tears of the Kingdom", genero: "Aventura", anio: 2023 },
  { id: 4, titulo: "Hollow Knight", genero: "Metroidvania", anio: 2017 },
  { id: 5, titulo: "Celeste", genero: "Plataformas", anio: 2018 },
];

function App() {
  const [contador, setContador] = useState(0); //Estado que se actualiza cada vez que se hace click en el boton de favorito, se inicializa en 0

  function agregarFavorito() { //Parametro que se le pasa a Tarjeta.jsx y se ejecuta cada vez que se hace click en el boton de favorito
    setContador(contador + 1);
  }

  return (
    <div>
      <h1>Mis videojuegos favoritos</h1>
      <p>Favoritos: {contador}</p>

      {juegos.map((juego) => ( //Recorremos el array de juegos y por cada juego renderizamos una tarjeta con su informacion, ademas le pasamos la funcion agregarFavorito para que se ejecute cada vez que se haga click en el boton de favorito  
        <Tarjeta
          key={juego.id}
          juego={juego}
          onFavorito={agregarFavorito}
        />
      ))}
    </div>
  );
}

export default App; //Exportamos el componente App para que pueda ser utilizado en otros archivos, como index.js, donde se renderiza la aplicación en el DOM
