import Input from "./ui/Input.jsx"
import Boton from "./ui/Boton.jsx"
function Header({productos, setProductos, palabra, setPalabra, setLoading}) {

    const Buscar = () => {
        if (!palabra) return;
        setLoading(true);
        fetch(`/buscar?q=${palabra}`)
        .then(res => res.json())
        .then(data => {
            setProductos(data || []);
            setLoading(false);
        })
        .catch(err => {
            console.error(err);
            setLoading(false);
        });
    }
    
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            Buscar();
        }
    }
    
    const ModificarPalabra = (e) => {
        setPalabra(e.target.value)
    }   
    const propsInput = {
        placeholder: "Buscar productos en eBay...",
        onChange: ModificarPalabra,
        onKeyPress: handleKeyPress,
        type: "text"
    }
    const propsBoton = {
        onClick: Buscar,
        texto: "🔍 Buscar"
    }
    return (
        <header className="Header">
            <h1>🛒 eBay Search</h1>
            <p style={{color: 'rgba(255,255,255,0.9)', marginBottom: '10px'}}>Encuentra los mejores productos en eBay</p>
            <div className="search-box">
                <Input {...propsInput} />
                <Boton {...propsBoton} />
            </div>
        </header>
    )
}
export default Header;