import React, { useState, useEffect } from "react";
import analia from "./imagenes/analia.jpg";
import juan from "./imagenes/juan.jpg";
import maria from "./imagenes/maria.jpg";

const clientes = () => {
    return (
        <div>
            <h1>Nuestros clientes y sus testimonios</h1>
            <p>todas sus esperiencias y testimonios son bienvenidas</p>
            <div>
                <h2>Analia</h2>
                <img className="analia" src={analia} alt="Analia" />
                <p>Me encantó el servicio, muy profesionales.
                    fui al centro a hacerme tratamientos de estetica para mi piel y quede fascinada con los resultados.
                    <br/>
                    sus productos son de alta calidad y el personal es muy atento.
                </p>
            </div>
            <div>
                <h2>Juan</h2>
                <img className="juan" src={juan} alt="Juan" />
                <p>El servicio fue excelente, me sentí muy cómodo durante todo el proceso.
                    Definitivamente volveré para más tratamientos.
                    <br/>
                    Recomiendo este centro a todos mis amigos.
                    sobretodo los masajes que fueron espectaculares.


                </p>
            </div>
            <div>
                <h2>Maria</h2>
                <img className="maria" src={maria} alt="Maria" />
                <p>Quedé muy satisfecha con los resultados de mi tratamiento.
                    El personal fue muy amable y profesional. supieron aconsejarme sobre que productos eran los mejores para mi tipo de piel.
                </p>
            </div>
        </div>
    );
};

    export default clientes;