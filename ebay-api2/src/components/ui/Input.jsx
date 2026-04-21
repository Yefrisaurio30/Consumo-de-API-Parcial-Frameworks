function Input({type, onChange, placeholder, onKeyPress}) {
    return (
        <input 
            type={type} 
            onChange={onChange} 
            placeholder={placeholder}
            onKeyPress={onKeyPress}
        />
    );
}
export default Input;