import { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp() {
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPulse(true);
    }, 10000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <a
      href="https://api.whatsapp.com/send?phone=5533988011190&text=Olá! Vim pelo site e gostaria de ter um atendimento 😊"
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-caramel text-cream flex items-center justify-center shadow-whatsapp transition-all duration-300 hover:scale-[1.08] hover:shadow-[0_6px_30px_rgba(196,149,106,0.5)] ${
        pulse ? 'animate-pulse-whatsapp' : ''
      }`}
      aria-label="Agendar consulta pelo WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  );
}
