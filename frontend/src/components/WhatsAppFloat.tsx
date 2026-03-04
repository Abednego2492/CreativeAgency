import React from 'react';

type WhatsAppFloatProps = {
    phoneNumber?: string;
    message?: string;
};

const WhatsAppFloat = ({ phoneNumber, message }: WhatsAppFloatProps) => {
    const normalizedNumber = (phoneNumber || '6281234567890').replace(/\D/g, '');
    const safeMessage = message || "Hello Yougency Studio, I'm interested in starting a project!";
    const whatsappUrl = `https://wa.me/${normalizedNumber}?text=${encodeURIComponent(safeMessage)}`;

    return (
        <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-8 right-8 z-[100] bg-green-500 text-white w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 hover:scale-110 hover:bg-green-400 transition-all duration-300 group hover-trigger cursor-none"
            aria-label="Chat on WhatsApp"
        >
            <i className="ph-bold ph-whatsapp-logo text-3xl md:text-4xl relative z-10"></i>

            {/* Pulse Animation Base */}
            <span className="absolute inset-0 rounded-full animate-ping bg-green-500 opacity-75 z-0"></span>

            {/* Tooltip */}
            <span className="absolute right-full mr-4 top-1/2 transform -translate-y-1/2 bg-black text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap border border-white/20 uppercase tracking-widest font-bold">
                Chat with us!
            </span>
        </a>
    );
};

export default WhatsAppFloat;
