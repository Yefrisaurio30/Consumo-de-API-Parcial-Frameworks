 
 
 import { useState } from 'react'
import Header from './components/Header.jsx'
import ProductoPrincipal from './components/ProductoPrincipal.jsx'
import Galeria from './components/Galeria.jsx'
import './App.css'

function App() {
  const [productos, setProductos] = useState([])
  const [pagina, setPagina] = useState(1)
  const [palabra, setPalabra] = useState("")
  const [indexProducto, setIndexProducto] = useState(0)
  const [loading, setLoading] = useState(false)
  
  const propsGeneral = {
    productos, 
    setProductos,
    palabra, 
    setPalabra,
    pagina,
    setPagina,
    indexProducto,
    setIndexProducto,
    loading,
    setLoading
  }
  return (
    <>
      <Header {...propsGeneral} />
      <div className="Resultados">
        <ProductoPrincipal {...propsGeneral} />
        <Galeria {...propsGeneral} loading={loading} />
      </div>
    </>
  )
}
export default App