import { MessageCircle } from "lucide-react";
import { mockSettings } from "../../data/mockData/settings";

export default function WhatsAppButton() {
  const number = mockSettings.whatsapp.replace(/\D/g, "");
  return (
    <a
      href={`https://wa.me/${number}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#1f9d68] text-white shadow-lg transition-transform hover:scale-105"
    >
      <MessageCircle size={25} />
    </a>
  );
}
