import imagen from './imagenes/logo.png';
import imagen2 from './imagenes/servicios.jpg';
import imagen3 from './imagenes/brochas.jpg';
import imagen4 from './imagenes/belleza.jpg';
const Servicios = () => {
    return (
        <div>
            <img className='logo' src={imagen} alt="Logo" />
            <header>
                <h1>Servicios de Tina & Co.</h1>
            </header>
            <img className='servicios' src={imagen2} alt="Servicios" />
            <section>
                <h1>Nuestros Servicios</h1>
                <p>Ofrecemos una amplia gama de servicios para satisfacer tus necesidades.</p>
                <ul>
                    <h1>maquillaje  </h1>
                        <p>nuestras estilistas especializadas en maquillaje te ayudarán a resaltar tu belleza natural.
                        <br /> Ofrecemos servicios para eventos especiales, sesiones fotográficas y asesoramiento personalizado.
                        <br /> con nuestra gama de maquillaje de ultima generacion no testeados en en animales, anomate a crear y creer en vos misma.
                        <br /> mas que un servicio, es una experiencia transformadora.
                        </p> 

                    <h1>masajes</h1>
                        <p>Relajate y disfruta de un exquisito masaje de mano de nuestras espertas junto a nuestros productos
                            de primera calidad.
                            <br/> entre nuestros productos se encuentran: cremas, gelaes y aceites com aromas exquisitos para que te relajes y disfrutes.
                              </p>
                              <img className='servicios' src={imagen3} alt="Brochas de maquillaje" />
                   
                    <h1>peluqueria</h1>
                        <p>Renova tu estilo¡! con nuestros servicios de peluqueria.
                            <br/> desde cortes modernos hasta peinados elegantes, nuestro equipo de estilistas profesionales esta listo para ayudarte a encontrar el look perfecto.
                            <br/> Utilizamos productos de alta calidad para asegurar que tu cabello luzca saludable y radiante.
                            <br/> Animate a dar el gran paso a tu siguiente look.
                        </p>
                    <img className='servicios' src={imagen4} alt="Belleza" />
                    <h1>uñas y pestañas</h1>
                        <p>Rezalta tu belleza con nuestros servicios de uñas y pestañas.
                            <br/> Ofrecemos manicuras, pedicuras y extensiones de pestañas para que te sientas radiante.
                            <br/> Nuestros productos son de alta calidad y están diseñados para cuidar y embellecer tus uñas y pestañas.
                            <br/> Ven y disfruta de una experiencia de belleza única con nosotras.
                        </p>
                
                </ul>
            </section>
        
        </div>
   );

};

export default Servicios;