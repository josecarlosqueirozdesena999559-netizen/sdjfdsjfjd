import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Pill } from "lucide-react";
import { ChatMessage } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { supabase } from "@/integrations/supabase/client";
import { useIsMobile } from "@/hooks/use-mobile";

interface Message {
  id: string;
  content: string;
  isBot: boolean;
  timestamp: Date;
}

interface ConversationState {
  step: "welcome" | "awaiting_name" | "awaiting_posto" | "awaiting_medicamento" | "idle";
  userName?: string;
  posto?: string;
}

export const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [hasGreeted, setHasGreeted] = useState(false);
  const [conversationState, setConversationState] = useState<ConversationState>({ 
    step: "welcome" 
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleOpen = () => {
    setIsOpen(true);
    if (!hasGreeted) {
      setHasGreeted(true);
      setTimeout(() => {
        setMessages([{
          id: "welcome",
          content: "Olá! Sou o ConsultMedia, seu assistente para consulta de medicamentos.\n\nQual é o seu nome?",
          isBot: true,
          timestamp: new Date(),
        }]);
        setConversationState({ step: "awaiting_name" });
      }, 500);
    }
  };

  const addBotMessage = (content: string) => {
    setMessages((prev) => [...prev, {
      id: (Date.now() + 1).toString(),
      content,
      isBot: true,
      timestamp: new Date(),
    }]);
  };

  const buscarMedicamento = async (posto: string, medicamento: string, userName: string) => {
    setIsTyping(true);
    try {
      const { data, error } = await supabase.functions.invoke("buscar-medicamento", {
        body: { posto_nome: posto, medicamento },
      });

      setIsTyping(false);
      
      if (error) {
        addBotMessage(`${userName}, desculpe, ocorreu um erro. Tente novamente.`);
        return;
      }
      
      if (data.mensagem) addBotMessage(data.mensagem);
      
      setTimeout(() => addBotMessage(`${userName}, posso ajudar com outro medicamento?`), 500);
    } catch {
      setIsTyping(false);
      addBotMessage(`${userName}, erro ao processar. Tente novamente.`);
    }
  };

  const handleSend = async (content: string) => {
    const clean = content.trim();
    if (!clean) return;
    
    setMessages((prev) => [...prev, {
      id: Date.now().toString(),
      content: clean,
      isBot: false,
      timestamp: new Date(),
    }]);

    if (conversationState.step === "awaiting_name") {
      const userName = clean.split(" ")[0];
      setConversationState({ step: "awaiting_posto", userName });
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        addBotMessage(`Prazer, ${userName}!\n\nQual posto de saúde você quer consultar?`);
      }, 800);
    } else if (conversationState.step === "awaiting_posto") {
      setConversationState({ ...conversationState, step: "awaiting_medicamento", posto: clean });
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        addBotMessage(`Certo, vou buscar no ${clean}.\n\n${conversationState.userName}, qual medicamento?`);
      }, 800);
    } else if (conversationState.step === "awaiting_medicamento" && conversationState.posto && conversationState.userName) {
      await buscarMedicamento(conversationState.posto, clean, conversationState.userName);
    }
  };

  const handleImageUpload = (file: File) => {
    setMessages((prev) => [...prev, {
      id: Date.now().toString(),
      content: `Imagem: ${file.name}`,
      isBot: false,
      timestamp: new Date(),
    }]);
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      addBotMessage("Recebi a imagem! Por enquanto, digite o nome do medicamento.");
    }, 1000);
  };

  // Ajuste de tamanho para diferentes dispositivos
  const getChatDimensions = () => {
    if (isMobile) {
      return {
        width: "calc(100vw - 20px)",
        maxWidth: "calc(100vw - 20px)",
        maxHeight: "70vh",
      };
    }
    return {
      width: "380px",
      maxWidth: "calc(100vw - 48px)",
      maxHeight: "600px",
    };
  };

  const chatDimensions = getChatDimensions();

  return (
    <>
      <div 
        className={`fixed z-50 bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col transition-all duration-300 ${
          isOpen 
            ? "opacity-100 scale-100" 
            : "opacity-0 scale-95 pointer-events-none"
        }`}
        style={{
          ...chatDimensions,
          bottom: isMobile ? "80px" : "6rem",
          right: isMobile ? "10px" : "1.5rem",
        }}
      >
        <div className="bg-gradient-to-r from-[#28a745] to-[#218838] p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <Pill className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-white">ConsultMedia</h3>
              <p className="text-xs text-white/80">Online</p>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)} 
            className="p-2 text-white hover:bg-white/10 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 min-h-[300px]">
          {messages.map((msg) => (
            <ChatMessage 
              key={msg.id} 
              content={msg.content} 
              isBot={msg.isBot} 
              timestamp={msg.timestamp} 
            />
          ))}
          {isTyping && <ChatMessage content="" isBot isTyping />}
          <div ref={messagesEndRef} />
        </div>
        
        <ChatInput 
          onSend={handleSend} 
          onImageUpload={handleImageUpload} 
          disabled={isTyping} 
          placeholder="Digite sua mensagem..." 
        />
      </div>
      
      <button 
        onClick={isOpen ? () => setIsOpen(false) : handleOpen}
        className="fixed z-50 w-14 h-14 rounded-full bg-gradient-to-r from-[#28a745] to-[#218838] text-white shadow-lg flex items-center justify-center hover:scale-105 transition-transform"
        style={{
          bottom: "1.5rem",
          right: "1.5rem",
        }}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>
    </>
  );
};