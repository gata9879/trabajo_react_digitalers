import imagen1 from '../imagenes/iconos/linkedin.png';
import imagen2 from '../imagenes/iconos/facebook.png';
import imagen3 from '../imagenes/iconos/twitter.png';
import imagen4 from '../imagenes/iconos/github.png';
import imagen5 from '../imagenes/iconos/instagram.png';
import imagen6 from '../imagenes/iconos/youtube.png';
const Footer = () => {
    return (
        <footer className='iconos'>
            <p> mi primer proyecto con react. by Julieta Gatica Salles.</p>
            <ul>
                <li><a href="https://www.linkedin.com" target="_blank"><img src={imagen1} alt="LinkedIn" /></a></li>
                <li><a href="https://www.facebook.com" target="_blank"><img src={imagen2} alt="Facebook" /></a></li>
                <li><a href="https://twitter.com" target="_blank"><img src={imagen3} alt="Twitter" /></a></li>
                <li><a href="https://github.com" target="_blank"><img src={imagen4} alt="GitHub" /></a></li>
                <li><a href="https://www.instagram.com" target="_blank"><img src={imagen5} alt="Instagram" /></a></li>
                <li><a href="https://www.youtube.com" target="_blank"><img src={imagen6} alt="YouTube" /></a></li>
            </ul>
            <p> Todos los derechos reservados.</p>
        </footer>
    );
}
export default Footer;