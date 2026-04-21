function Boton({texto, onClick, className}) {
    return (
        <button onClick={onClick} className={className}>
            {texto}
        </button>
    );
}   
export default Boton;