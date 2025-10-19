document.addEventListener("DOMContentLoaded", () => {
  const inputBuscar = document.getElementById("inputBuscar");
  const btnBuscar = document.getElementById("btnBuscar");
  const contenedor = document.getElementById("contenedor");

  btnBuscar.addEventListener("click", async () => {
    const termino = inputBuscar.value.trim();

    if (termino === "") {
      contenedor.innerHTML = `
        <div class="alert alert-danger text-center" role="alert">
          Por favor, ingresa un término de búsqueda.
        </div>`;
      return;
    }

    const url = `https://images-api.nasa.gov/search?q=${encodeURIComponent(termino)}`;

    try {
      contenedor.innerHTML = `
        <div class="text-center text-muted">
          <div class="spinner-border text-primary" role="status"></div>
          <p>Buscando imágenes...</p>
        </div>`;

      const respuesta = await fetch(url);
      if (!respuesta.ok) throw new Error("Error al obtener los datos de la NASA");

      const datos = await respuesta.json();
      const resultados = datos.collection.items;

      if (resultados.length === 0) {
        contenedor.innerHTML = `
          <div class="alert alert-warning text-center" role="alert">
            No se encontraron resultados para "<strong>${termino}</strong>".
          </div>`;
        return;
      }

      // Mostramos 3 columnas en grandes, 2 en medianas, 1 en chicas
      contenedor.innerHTML = `
        <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          ${resultados
            .map((item) => {
              const data = item.data[0];
              const imagen = item.links ? item.links[0].href : "https://via.placeholder.com/400x300?text=Sin+imagen";
              const titulo = data.title || "Sin título";
              const descripcion = data.description || "Sin descripción disponible.";
              const fecha = data.date_created ? new Date(data.date_created).toLocaleDateString() : "Fecha desconocida";

              return `
                <div class="col">
                  <div class="card h-100 shadow-sm">
                    <img src="${imagen}" class="card-img-top" alt="${titulo}">
                    <div class="card-body">
                      <h5 class="card-title">${titulo}</h5>
                      <p class="card-text">${descripcion}</p>
                    </div>
                    <div class="card-footer text-muted">
                      ${fecha}
                    </div>
                  </div>
                </div>`;
            })
            .join("")}
        </div>`;
    } catch (error) {
      contenedor.innerHTML = `
        <div class="alert alert-danger text-center" role="alert">
          Ocurrió un error al obtener los datos.
        </div>`;
    }
  });

  // Buscar al presionar Enter
  inputBuscar.addEventListener("keypress", (e) => {
    if (e.key === "Enter") btnBuscar.click();
  });
});
