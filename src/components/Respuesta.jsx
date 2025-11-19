import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import '../styles/ChatIA.css';

// Carga la API key desde variables de entorno
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

// Inicializa el cliente de Google GenAI
const ai = new GoogleGenAI({ apiKey });

const ChatIA = () => {
  // Historial de mensajes (usuario e IA)
  const [messages, setMessages] = useState([]);

  // Texto que el usuario escribe
  const [input, setInput] = useState('');

  // Estado de carga (mientras la IA responde)
  const [loading, setLoading] = useState(false);

  // Manejar el envío del mensaje
  const sendMessage = async (e) => {
    e.preventDefault(); // evita recargar la página

    if (!input.trim()) return; // evita enviar mensajes vacíos

    // Agrega el mensaje del usuario al historial
    const newMessages = [...messages, { role: 'user', text: input }];
    setMessages(newMessages);
    setInput(''); // limpia el campo de texto
    setLoading(true); // activa mensaje "IA está escribiendo..."

    try {
      // Llama al modelo de Gemini
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: input, // texto enviado por el usuario
        config: {
          systemInstruction:
            'Eres un estudiante secundario deprimido que responde con un tono sarcástico y pesimista.',
        },
      });

      // Obtiene el texto de la respuesta
      const reply = response.text;

      // Agrega la respuesta de la IA al historial
      setMessages([...newMessages, { role: 'ai', text: reply }]);
    } catch (err) {
      console.error(err);

      // En caso de error, muestra un mensaje en el chat
      setMessages([
        ...newMessages,
        { role: 'ai', text: 'Ups... la IA tuvo un colapso existencial 😞' },
      ]);
    } finally {
      setLoading(false); // apaga el indicador de carga
    }
  };

  return (
    <div className="chat-container">
      {/* Caja que muestra los mensajes */}
      <div className="chat-box">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`message ${msg.role === 'user' ? 'user' : 'ai'}`}
          >
            <strong>{msg.role === 'user' ? 'Tú:' : 'IA:'}</strong> {msg.text}
          </div>
        ))}

        {/* Indicador de cuando la IA está generando respuesta */}
        {loading && <div className="message ai">IA está escribiendo...</div>}
      </div>

      {/* Input para escribir y enviar mensajes */}
      <form className="chat-input" onSubmit={sendMessage}>
        <input
          type="text"
          placeholder="Escribe tu mensaje..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          Enviar
        </button>
      </form>
    </div>
  );
};

export default ChatIA;
