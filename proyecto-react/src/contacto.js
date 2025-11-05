import imagen from './imagenes/logo.png';
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Row from 'react-bootstrap/Row';
import Swal from 'sweetalert2'


function FormExample() {
  const [validated, setValidated] = useState(false);

const handleSubmit = (event) => {
  const form = event.currentTarget;
  if (form.checkValidity() === false) {
    event.preventDefault();
    event.stopPropagation();
  }

  setValidated(true);
  Swal.fire({
    title: "Mensaje enviado",
    icon: "success",
    draggable: true
  });
};

  return (
    <>
    <img className='logo' src={imagen} alt="Logo" />

    <h1>Formulario de contacto </h1>
    <p>deje su mensaje y sus datos y nos pondremos en contacto con usted a la brevedad</p>
      
      <Form noValidate validated={validated} onSubmit={handleSubmit}>
        <Row className="mb-3">
          <Form.Group as={Col} md="4" controlId="validationCustom01">
            <Form.Label>Nombre</Form.Label>
            <Form.Control
            required
            type="text"
            placeholder="Nombre"
          />
          <Form.Control.Feedback></Form.Control.Feedback>
        </Form.Group>
        <Form.Group as={Col} md="4" controlId="validationCustom02">
          <Form.Label>Apellido</Form.Label>
          <Form.Control
            required
            type="text"
            placeholder="Apellido"
          />
            <Form.Control.Feedback></Form.Control.Feedback>
            <Form.Control.Feedback type="invalid">
         
            </Form.Control.Feedback>
        </Form.Group>
      </Row>
      <Row className="mb-3">
        <Form.Group as={Col} md="6" controlId="validationCustom03">
          <Form.Label>provincia</Form.Label>
          <Form.Control type="text" placeholder="provincia" required />
          <Form.Control.Feedback type="invalid">
          </Form.Control.Feedback>
        </Form.Group>
        <Form.Group as={Col} md="3" controlId="validationCustom04">
          <Form.Label>ciudad</Form.Label>
          <Form.Control type="text" placeholder="ciudad" required />
          <Form.Control.Feedback type="invalid">  
          </Form.Control.Feedback>
        </Form.Group>
      </Row>
      <InputGroup className="mb-3">
        <InputGroup.Text>Mensaje</InputGroup.Text>
        <Form.Control as="textarea" aria-label="With textarea" />
      </InputGroup>
      <Button type="submit">Enviar</Button>
    
    </Form>
    </>
  );
}

export default FormExample;