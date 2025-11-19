import React from 'react';

const Infov = () => {
  return (
    <div>
      <br />
      <h1>🛡️ Tipos de Malware: Conoce las Amenazas Digitales Más Comunes</h1>
      <h4>
        En el mundo digital actual, proteger nuestros dispositivos y datos es
        más importante que nunca. Existen diversas formas de malware (software
        malicioso) que pueden comprometer la seguridad de tu sistema. A
        continuación, te explicamos los más comunes:
      </h4>
      <br />
      <br />
      <h2>📎 Virus de archivo</h2>
      <h4>
        Los virus de archivo son programas maliciosos que se insertan en
        archivos ejecutables o documentos legítimos. Se activan cuando el
        usuario abre el archivo infectado, lo que permite al virus replicarse y
        propagarse por el sistema. Pueden corromper datos, ralentizar el equipo
        o incluso inutilizarlo. Suelen requerir la intervención del usuario para
        propagarse, como compartir archivos por correo o dispositivos externos.{' '}
      </h4>
      <br />
      <h2>🐛 Gusanos (Worms)</h2>
      <h4>
        A diferencia de los virus, los gusanos no necesitan un archivo huésped
        para funcionar. Son capaces de replicarse automáticamente y propagarse
        por redes informáticas, lo que los convierte en una amenaza
        especialmente peligrosa para sistemas conectados. Consumen recursos del
        sistema, saturan el ancho de banda y pueden abrir puertas para otros
        tipos de ataques. Su velocidad de propagación puede ser masiva,
        afectando miles de equipos en poco tiempo.{' '}
      </h4>
      <br />
      <h2>🕵️ Troyanos (Trojans)</h2>
      <h4>
        Los troyanos se presentan como programas legítimos o útiles, engañando
        al usuario para que los instale. Una vez dentro del sistema, permiten el
        acceso remoto a ciberdelincuentes, quienes pueden robar información,
        instalar otros tipos de malware o controlar el equipo sin que el usuario
        lo note. No se replican por sí mismos, pero su capacidad de camuflaje
        los hace especialmente peligrosos.{' '}
      </h4>
      <br />
      <h2>🔐 Ransomware</h2>
      <h4>
        Este tipo de malware cifra los archivos del usuario o bloquea el acceso
        al sistema, exigiendo un pago (rescate) para restaurar el acceso. El
        ransomware puede afectar tanto a usuarios individuales como a empresas,
        generando pérdidas económicas y operativas significativas. En muchos
        casos, incluso si se paga el rescate, no se garantiza la recuperación de
        los datos.{' '}
      </h4>
      <br />
      <h2>👀 Spyware y Adware</h2>
      <h4>
        Spyware: Se instala sin consentimiento y monitorea la actividad del
        usuario, recolectando información como contraseñas, historial de
        navegación o datos bancarios. Puede operar en segundo plano sin ser
        detectado. Adware: Muestra publicidad no deseada en el dispositivo,
        generalmente en forma de ventanas emergentes o banners. Aunque no
        siempre es malicioso, puede afectar el rendimiento del sistema y la
        experiencia del usuario.{' '}
      </h4>
      <br />
      <h2>🧱 Rootkits</h2>
      <h4>
        Los rootkits son herramientas diseñadas para ocultar la presencia de
        otros tipos de malware o permitir el acceso remoto al sistema sin ser
        detectados. Se integran profundamente en el sistema operativo, lo que
        dificulta su detección y eliminación. Su objetivo principal es mantener
        el control del sistema a largo plazo, facilitando ataques persistentes y
        silenciosos.{' '}
      </h4>
    </div>
  );
};

export default Infov;
