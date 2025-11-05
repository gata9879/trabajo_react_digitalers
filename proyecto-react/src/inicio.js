import { useState } from 'react';
import { useNavigate } from 'react-router-dom';




const inicio = () => {
    return (
        <div>
            
            <header>
                <img className='logo' src={require('./imagenes/logo.png')} alt="Imagen de inicio" />
                <div className="inicio">
                    <h1> Tina & Co.</h1>

                </div>

            </header>
        
                <section>
                    <h1>bienvenidos a Tina & Co.</h1>
                    <p> tu tienda de confianza en servicios y productos de alta calidad.</p>
                    <br />
                    <p>en esta pagina encontraras todos nuestros productos y servicios.
                        asi como tambien los testimonios de nuestros clientes, contactos y mas. 
                    </p>
                    <br />
                    <p>explora nuestro sitio y descubre todo lo que tenemos para ofrecerte.</p>
                </section>

           <productos />

        </div>
    );
};

export default inicio;