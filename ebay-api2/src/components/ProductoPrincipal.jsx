import Boton from "./ui/Boton.jsx";
function ProductoPrincipal({productos, indexProducto, setIndexProducto}) {
    const Anterior = () => {
        if (indexProducto > 0) {  
            setIndexProducto(indexProducto - 1);
        } else {
            setIndexProducto(productos.length - 1);
        }
    };
    const Siguiente = () => {
        if (indexProducto < productos.length - 1) {
            setIndexProducto(indexProducto + 1);
        } else {
            setIndexProducto(0);
        }
    };
    
    if (!productos || productos.length === 0) {
        return null;
    }
    
    const producto = productos[indexProducto];
    if (!producto) return null;
    
    return (  
        <div className="ProductoPrincipal">
            <a href={producto.link} target="_blank" rel="noopener noreferrer">
                <img src={producto.thumbnail} alt={producto.title} />
            </a>
            <div className="infoProducto">
                <span className="tienda">🏪 {producto.source}</span>
                <span className="precio-detalle">{producto.price?.raw}</span>
                <h3>{producto.title}</h3>
                <div className="extensiones-container">
                    {producto.extensions && producto.extensions.map((ext, i) => (
                        <span key={i} className="extensiones">{ext}</span>
                    ))}
                </div>
            </div>
            <div className="navegacion">
                <Boton onClick={Anterior} texto="◀ Anterior" />
                <Boton onClick={Siguiente} texto="Siguiente ▶" />
            </div>
        </div>
    );
}
export default ProductoPrincipal;