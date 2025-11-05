import { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import logo from './imagenes/logo.png';
import datos from './componentes/producto.json';
import './css/app.css';

function Productos() {
  const [productos, setProductos] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');

  useEffect(() => {
    setProductos(datos.productos);
    setTitulo(datos.titulo);
    setDescripcion(datos.descripcion);
  }, []);


  return (
    <>
    <img src={logo} className="logo" alt="Logo" />
    <h1> Nuestros Productos</h1>
    <h2>{titulo}</h2>
    <p>{descripcion}</p>
    <div className="card-container">
  {productos.map((producto) => (
    <Card key={producto.id} className="card">
      <Card.Img variant="top" className="producto" src={require(`./${producto.imagen}`)} />
      <Card.Body>
        <Card.Title>{producto.nombre}</Card.Title>
        <Card.Text>{producto.descripcion}</Card.Text>
        <p><strong>${producto.precio}</strong></p>
        <Button variant="primary">Comprar</Button>
      </Card.Body>
    </Card>
  ))}
</div>
    </>
  );
}

export default Productos;