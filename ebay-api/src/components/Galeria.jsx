import Boton from "./ui/Boton.jsx";
function Galeria({productos, setIndexProducto, pagina, setPagina, loading}) {

    if (loading) {
        return (
            <div className="loading">
                <div className="loading-spinner"></div>
                <p>Buscando productos...</p>
            </div>
        );
    }

    if (!productos || productos.length === 0) {
        return (
            <div className="sin-resultados">
                <h2>🔍</h2>
                <p>Realiza una búsqueda para encontrar productos</p>
            </div>
        );
    }

    const tamañoGaleria = 9;
    const totalPaginas = Math.ceil(productos.length / tamañoGaleria);
    const indexInitial = (pagina - 1) * tamañoGaleria;
    const indexFinal = Math.min(indexInitial + tamañoGaleria, productos.length);
    const productosMostrados = productos.slice(indexInitial, indexFinal);
    
    return (
        <>
            <div className="Galeria">
                {productosMostrados.map((producto, index) => (
                    <div 
                        key={index} 
                        className="producto-card" 
                        onClick={() => setIndexProducto(indexInitial + index)}
                    >
                        <img src={producto.thumbnail} alt={producto.title} />
                        <p>{producto.title}</p>
                        <span className="precio">{producto.price?.raw}</span>
                    </div>
                ))}
            </div>
            {totalPaginas > 1 && (
                <div className="Paginacion">
                    {Array.from({ length: totalPaginas }, (_, index) => (
                        <Boton 
                            key={index} 
                            onClick={() => setPagina(index + 1)} 
                            texto={index + 1}
                            className={pagina === index + 1 ? 'active' : ''}
                        />
                    ))}
                </div>
            )}
        </>
    );
}
export default Galeria;