import { MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
import { useLanguage } from '../utils/LanguageContext';

interface WhatsAppButtonProps {
  phoneNumber: string;
  message?: string;
  className?: string;
  variant?: 'default' | 'floating';
}

export function WhatsAppButton({ 
  phoneNumber, 
  message = "Hello! I'm interested in this property.", 
  className = '',
  variant = 'default'
}: WhatsAppButtonProps) {
  const { t } = useLanguage();
  
  const handleClick = () => {
    const cleanNumber = phoneNumber.replace(/\s+/g, '');
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  if (variant === 'floating') {
    return (
      <button
        onClick={handleClick}
        className="fixed bottom-6 right-6 bg-[#25D366] hover:bg-[#20BD5A] text-white p-4 rounded-full shadow-lg transition-all hover:scale-110 z-40"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    );
  }

  return (
    <Button
      onClick={handleClick}
      className={`bg-[#25D366] hover:bg-[#20BD5A] text-white ${className}`}
    >
      <MessageCircle className="h-4 w-4 mr-2" />
      {t.property.chatWhatsApp}
    </Button>
  );
}
