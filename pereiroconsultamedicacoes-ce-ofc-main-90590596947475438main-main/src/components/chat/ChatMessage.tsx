import { cn } from "@/lib/utils";

interface ChatMessageProps {
  content: string;
  isBot: boolean;
  timestamp?: Date;
  isTyping?: boolean;
}

export const ChatMessage = ({ content, isBot, timestamp, isTyping }: ChatMessageProps) => {
  if (isTyping) {
    return (
      <div className="flex gap-2 items-start">
        <div className="w-8 h-8 rounded-full bg-[#28a745] flex items-center justify-center text-white text-xs font-bold">C</div>
        <div className="bg-gray-200 rounded-2xl rounded-tl-sm px-4 py-3">
          <div className="flex gap-1">
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex gap-2", isBot ? "items-start" : "items-start flex-row-reverse")}>
      {isBot && (
        <div className="w-8 h-8 rounded-full bg-[#28a745] flex items-center justify-center text-white text-xs font-bold shrink-0">C</div>
      )}
      <div className={cn(
        "max-w-[80%] rounded-2xl px-4 py-3",
        isBot ? "bg-gray-200 rounded-tl-sm text-gray-800" : "bg-[#28a745] rounded-tr-sm text-white"
      )}>
        <p className="text-sm whitespace-pre-wrap">{content}</p>
        {timestamp && (
          <p className={cn("text-xs mt-1", isBot ? "text-gray-500" : "text-white/70")}>
            {timestamp.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
          </p>
        )}
      </div>
    </div>
  );
};