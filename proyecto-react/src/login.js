
import { useState } from 'react';
import Form from 'react-bootstrap/Form';
import axios from 'axios';
import Swal from 'sweetalert2'
import { useNavigate } from 'react-router-dom';
import logo from './imagenes/logo.png';


function Login() {


    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    const enviarDatos = (e) => {
        e.preventDefault();
        console.log(email, password );

        axios.post('http://localhost:9000/login', {
            email: email,
            password: password,
        })
            .then(function (response) {
                console.log(response);


                localStorage.setItem('userData', JSON.stringify(email));
                Swal.fire({
                    title: "Datos enviados",
                    icon: "success",
                    draggable: true
                });

                navigate('/inicio');
            })
            .catch(function (error) {

                Swal.fire({
                    title: "Error en el envío",
                    icon: "error",
                    draggable: true
                });
                console.log(error);
                navigate('/login');
            });

        limpiarDatos();
    };

    const limpiarDatos = () => {
        setEmail('');
        setPassword('');
    };

    return (
        <><img src={logo} className="logo" alt="Logo" />
        <h1>Login</h1>
        <p>Ingrese sus credenciales para acceder a su cuenta.</p>
        <Form className='mail' onSubmit={enviarDatos} >
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                <Form.Label>Email:</Form.Label>
                <Form.Control
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    pattern='^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
                    required
                />
            </Form.Group>
            <Form.Group className="contraseña" controlId="exampleForm.ControlInput1">
                <Form.Label>Contraseña:</Form.Label>
                <Form.Control
                    type="password"
                    placeholder="Minimo 8 caracteres"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={8}
                    maxLength={16}
                    required
                />
            </Form.Group>
           
            <div className='d-flex justify-content-center'>
                <button type="submit" className='btn btn-primary me-3'>
                    Enviar Datos
                </button>
                <button
                    className='btn btn-secondary'
                    onClick={limpiarDatos}
                >
                    Limpiar Datos
                </button>
            </div>

        </Form>
        </>
    );
}

export default Login;