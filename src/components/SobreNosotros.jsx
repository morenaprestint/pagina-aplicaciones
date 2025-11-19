import React from 'react';

const SobreNosotros = () => {
  return (
    <div className="sobre-nosotros-container">
      <h2>CREADORES DE LA PÁGINA</h2>

      <div className="personas-container">
        <div className="persona-card">
          <img
            src="./src/fotos/lio.jpeg"
            alt="Persona"
            className="persona-imagen"
          />
          <div className="persona-info">
            <h3>Lionel Martinez</h3>
            <p>17 años</p>
            <p>@el_lio__</p>
          </div>
        </div>

        <div className="persona-card">
          <img
            src="./src/fotos/more.jpeg"
            alt="Persona"
            className="persona-imagen"
          />
          <div className="persona-info">
            <h3>Morena Prestint</h3>
            <p>17 años</p>
            <p>@itzmoree</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SobreNosotros;
