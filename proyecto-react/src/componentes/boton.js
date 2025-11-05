const Boton = (props) => {
    return (
        <button className={props.clase} style={props.estilo}>
            {props.texto}
        </button>
    );
}   

export default Boton;