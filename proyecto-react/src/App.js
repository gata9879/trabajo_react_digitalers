
import Footer from './componentes/footer.js';
import Inicio from './inicio.js';
import './App.css';
import Navegacion from './componentes/navegacion.js';
import { Routes, Route } from 'react-router-dom';
import Productos from './productos.js';
import Contacto from './contacto.js';
import Clientes from './clientes.js';
import Servicios from './servicios.js';
import Login from './login.js';
import './css/app.css';


function App() {
  return (
    <div className="App">

     <Navegacion/>

      <Routes>
          <Route path='/inicio' element={<Inicio/>}/>
          <Route path='/productos' element={<Productos/>}/>
          <Route path='/servicios' element={<Servicios/>}/>
          <Route path='/contacto' element={<Contacto/>}/>
          <Route path='/clientes' element={<Clientes/>}/>
          <Route path='/login' element={<Login/>}/>
      </Routes>

      <Footer/>

    </div>
  );
}

export default App;
