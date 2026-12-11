const detalleContainer = document.getElementById("detalleProducto");

function obtenerIdDesdeUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id");
}

function agregarCantidadAlCarrito(idProducto, cantidad) {
  const producto = productos.find((p) => p.id === idProducto);
  if (!producto) return;

  const cantidadValida = Math.max(1, parseInt(cantidad, 10) || 1);
  const itemExistente = carrito.find((item) => item.id === idProducto);

  if (itemExistente) {
    itemExistente.cantidad += cantidadValida;
  } else {
    carrito.push({
      id: producto.id,
      nombre: producto.nombre,
      gramaje: producto.gramaje,
      precio: producto.precio,
      cantidad: cantidadValida
    });
  }

  guardarCarrito();
  abrirCarrito();
}

function renderizarDetalleProducto() {
  if (!detalleContainer || typeof productos === "undefined") return;

  const idProducto = obtenerIdDesdeUrl();
  const producto = productos.find((p) => p.id === idProducto);

  if (!producto) {
    detalleContainer.innerHTML = `
      <div class="benefit-card">
        <h2>Producto no encontrado</h2>
        <p style="margin-top: 8px; margin-bottom: 16px;">El colágeno que buscas no está disponible o el enlace no es válido.</p>
        <a href="index.html#catalogo" class="btn btn-primary">Explorar catálogo</a>
      </div>
    `;
    return;
  }

  document.title = `${producto.nombre} | LIVINEX`;

  const badgeStevia = producto.stevia
    ? `<span class="badge badge-stevia">Con Stevia</span>`
    : `<span class="badge">Fórmula clásica</span>`;

  const ingredientesHtml = producto.ingredientes
    .map((ing) => `<li>${ing}</li>`)
    .join("");

  const consultaUrl = `https://wa.me/${TELEFONO_TIENDA}?text=${encodeURIComponent(
    `Hola *LIVINEX*, tengo una consulta sobre *${producto.nombre}* (${producto.gramaje}).`
  )}`;

  detalleContainer.innerHTML = `
    <div class="detail-grid">
      <div class="detail-image-box">
        <img src="${producto.imagen}" alt="${producto.nombre}" onerror="this.src='https://placehold.co/320x320/e8f3ec/1e5631?text=Naturlab'" />
      </div>

      <div class="detail-info">
        <div class="card-badges">
          <span class="badge">${producto.gramaje}</span>
          <span class="badge">${producto.beneficio}</span>
          ${badgeStevia}
        </div>

        <h1>${producto.nombre}</h1>
        <p class="detail-price">${formatearPrecio(producto.precio)}</p>
        <p class="detail-desc">${producto.descripcionCompleta}</p>

        <div class="detail-qty-row">
          <label for="cantidadDetalle">Cantidad:</label>
          <input type="number" id="cantidadDetalle" min="1" max="50" value="1" class="qty-input" />
        </div>

        <div class="detail-actions">
          <button id="btnAgregarDetalle" class="btn btn-primary">
            + Agregar al carrito
          </button>
          <a href="${consultaUrl}" target="_blank" rel="noopener" class="btn btn-outline">
            Consultar por WhatsApp
          </a>
        </div>

        <div class="detail-ingredients">
          <h3>Ingredientes / Componentes destacados</h3>
          <ul>${ingredientesHtml}</ul>
        </div>
      </div>
    </div>
  `;

  const btnAgregarDetalle = document.getElementById("btnAgregarDetalle");
  const inputCantidad = document.getElementById("cantidadDetalle");

  if (btnAgregarDetalle && inputCantidad) {
    btnAgregarDetalle.addEventListener("click", () => {
      agregarCantidadAlCarrito(producto.id, inputCantidad.value);
    });
  }
}

renderizarDetalleProducto();