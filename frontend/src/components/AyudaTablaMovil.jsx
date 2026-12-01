import './AyudaTablaMovil.css'

function AyudaTablaMovil({ id }) {
  return (
    <p className="tabla-ayuda-movil" id={id}>
      En pantallas pequeñas, desplazá la tabla horizontalmente para consultar
      todas las columnas y sus acciones.
    </p>
  )
}

export default AyudaTablaMovil
