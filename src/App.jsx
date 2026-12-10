import { useEffect, useState } from "react";

// Ignora mayúsculas y tildes al buscar
const normalizar = (texto) =>
  texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function App() {
  const [universidades, setUniversidades] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [intento, setIntento] = useState(0);

  // Consulta la API al iniciar y cada vez que se pulsa "Reintentar"
  useEffect(() => {
    const controlador = new AbortController();

    async function cargar() {
      setCargando(true);
      setError("");
      try {
        const respuesta = await fetch("/api/search?country=Peru", {
          signal: controlador.signal,
        });
        // fetch no lanza error con códigos 404 o 500, hay que revisarlo
        if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
        setUniversidades(await respuesta.json());
      } catch (e) {
        if (e.name === "AbortError") return;
        setError(`No se pudo consultar la API (${e.message}).`);
      }
      setCargando(false);
    }

    cargar();
    return () => controlador.abort();
  }, [intento]);

  // El filtro se recalcula en cada tecla, sin recargar la página
  const filtradas = universidades.filter((u) =>
    normalizar(u.name).includes(normalizar(busqueda.trim()))
  );

  return (
    <main>
      <h1>Universidades del Perú</h1>

      <label htmlFor="busqueda">Buscar por nombre</label>
      <input
        id="busqueda"
        type="search"
        placeholder="Ej. Católica"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {cargando && <p role="status">Cargando...</p>}

      {!cargando && error && (
        <div className="error" role="alert">
          <p>{error} Revisa tu conexión e inténtalo otra vez.</p>
          <button onClick={() => setIntento(intento + 1)}>Reintentar</button>
        </div>
      )}

      {!cargando && !error && (
        <>
          <p role="status">Resultados: {filtradas.length}</p>
          {filtradas.length === 0 && <p>Ninguna universidad coincide. Prueba otro nombre.</p>}
          <ul>
            {filtradas.map((u) => (
              // key única y estable: permite a React identificar cada elemento
              <li key={`${u.name}-${u.domains[0]}`}>
                <strong>{u.name}</strong>
                <a href={u.web_pages[0]} target="_blank" rel="noreferrer">
                  {u.domains[0]}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}
