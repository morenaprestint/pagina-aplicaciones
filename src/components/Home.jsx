import React from 'react';

const Home = () => {
  return (
    <div>
      <br />
      <h1>¿QUE SON LOS VIRUS?</h1>
      <br />
      <h4>
        Los virus informáticos son programas maliciosos diseñados para alterar
        el funcionamiento normal de una computadora o red. Se propagan al
        ejecutar archivos infectados, compartir dispositivos externos o
        descargar contenido no seguro. Su objetivo puede ir desde ralentizar el
        sistema hasta robar información o causar daños permanentes.
      </h4>
      <br />
      <br />
      <h2>🧬 Tipos de virus informáticos</h2>
      <br />
      <ol>
        <li>
          Virus de archivo: Se adhieren a programas o documentos y se activan al
          abrirlos.
        </li>
        <li>
          Gusanos (worms): Se replican automáticamente y se propagan por redes,
          consumiendo recursos del sistema.
        </li>
        <li>
          Troyanos (trojans): Se disfrazan de programas legítimos para acceder
          al sistema y permitir ataques o robos de datos.
        </li>
        <li>
          Ransomware: Bloquea el acceso a archivos o sistemas y exige un rescate
          para liberarlos.
        </li>
        <li>
          Spyware y Adware: Espían la actividad del usuario o muestran
          publicidad no deseada.
        </li>
        <li>
          Rootkits: Se ocultan en el sistema para permitir el control remoto sin
          ser detectados.
        </li>
      </ol>
      <br />
      <br />
      <h2> 🛡️ Cómo protegerse de los virus informáticos </h2>
      <br />
      <ol>
        <li>Instala un antivirus y mantenlo siempre actualizado.</li>
        <li>Actualiza tu sistema operativo y programas regularmente.</li>
        <li>
          No abras correos ni archivos sospechosos ni hagas clic en enlaces
          desconocidos.
        </li>
        <li>Usa contraseñas seguras y distintas para cada cuenta.</li>
        <li>Haz copias de seguridad de tus archivos importantes.</li>
        <li>Evita descargar software pirata o desde sitios no oficiales.</li>
        <li>Activa el cortafuegos (firewall) de tu sistema.</li>
      </ol>
    </div>
  );
};

export default Home;
