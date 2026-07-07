import { useEffect, useRef, useState } from "react";
import { ChevronLeft, Menu, Plus, Search, Smile } from "lucide-react";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { siteConfig, trackEvent } from "@/data/siteConfig";

type KakaoChatModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

type ChatMessage = {
  id: number;
  sender: "me" | "them";
  text: string;
  time: string;
};

const roomName = `${siteConfig.serviceName} 상담`;

function nowLabel() {
  const d = new Date();
  const hours = d.getHours();
  const minutes = d.getMinutes().toString().padStart(2, "0");
  const period = hours < 12 ? "오전" : "오후";
  const displayHour = hours % 12 === 0 ? 12 : hours % 12;
  return `${period} ${displayHour}:${minutes}`;
}

const initialMessages = (): ChatMessage[] => [
  {
    id: 1,
    sender: "them",
    text: `안녕하세요! ${siteConfig.serviceName} 상담원입니다. 😊`,
    time: nowLabel(),
  },
  {
    id: 2,
    sender: "them",
    text: "궁금하신 점을 편하게 남겨주세요. 확인 후 빠르게 답변드릴게요!",
    time: nowLabel(),
  },
];

const autoReplies = [
  "네, 문의 주셔서 감사합니다! 담당자가 확인 후 곧 답변드리겠습니다. 🙌",
  "말씀하신 내용 잘 확인했습니다. 조금 더 자세히 안내해 드릴게요!",
  "좋은 질문 감사합니다. 매장 업종과 상황에 맞춰 안내해 드리겠습니다.",
  "확인했습니다! 추가로 궁금하신 점이 있으시면 언제든 남겨주세요. 😊",
];

export function KakaoChatModal({ open, onOpenChange }: KakaoChatModalProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const replyIndex = useRef(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(3);

  const scrollToBottom = () => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  };

  useEffect(() => {
    if (open) {
      const t = setTimeout(scrollToBottom, 50);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, typing]);

  const send = () => {
    const text = draft.trim();
    if (!text) return;

    const myMessage: ChatMessage = {
      id: idRef.current++,
      sender: "me",
      text,
      time: nowLabel(),
    };
    setMessages((prev) => [...prev, myMessage]);
    setDraft("");
    trackEvent("kakao_chat_message_sent");

    setTyping(true);
    const reply = autoReplies[replyIndex.current % autoReplies.length];
    replyIndex.current += 1;
    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: idRef.current++,
          sender: "them",
          text: reply,
          time: nowLabel(),
        },
      ]);
    }, 900);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setMessages(initialMessages);
      setDraft("");
      setTyping(false);
      replyIndex.current = 0;
      idRef.current = 3;
    }
    onOpenChange(nextOpen);
  };

  const openRealChat = () => {
    trackEvent("kakao_open_chat_click");
    window.open(siteConfig.kakaoOpenChatUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        className="flex h-[85vh] max-h-[720px] w-[calc(100%-2rem)] max-w-[420px] flex-col gap-0 overflow-hidden border-0 bg-[#b2c7d9] p-0 shadow-xl sm:rounded-2xl [&>button]:hidden"
        aria-describedby={undefined}
      >
        <DialogTitle className="sr-only">{roomName}</DialogTitle>

        {/* Header */}
        <div className="flex items-center gap-2 bg-[#a1b8cc] px-3 py-3">
          <button
            type="button"
            onClick={() => handleOpenChange(false)}
            className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full text-[#2b2b2b] transition-colors hover:bg-black/10"
            aria-label="뒤로"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="truncate text-base font-semibold text-[#1a1a1a]">
                {roomName}
              </span>
              <span className="text-sm font-normal text-[#4a5a68]">2</span>
            </div>
          </div>
          <button
            type="button"
            className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full text-[#2b2b2b] transition-colors hover:bg-black/10"
            aria-label="검색"
          >
            <Search className="h-5 w-5" />
          </button>
          <button
            type="button"
            className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full text-[#2b2b2b] transition-colors hover:bg-black/10"
            aria-label="메뉴"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-3 py-4">
          <div className="mx-auto w-fit rounded-full bg-black/10 px-3 py-1 text-[11px] text-[#33475b]">
            {new Date().toLocaleDateString("ko-KR", {
              year: "numeric",
              month: "long",
              day: "numeric",
              weekday: "long",
            })}
          </div>

          {messages.map((m) =>
            m.sender === "them" ? (
              <div key={m.id} className="flex items-start gap-2">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-2xl bg-[#ffe14d] text-lg">
                  💬
                </div>
                <div className="min-w-0">
                  <p className="mb-1 text-xs text-[#33475b]">{roomName}</p>
                  <div className="flex items-end gap-1.5">
                    <div className="max-w-[220px] whitespace-pre-wrap break-words rounded-2xl rounded-tl-md bg-white px-3 py-2 text-sm leading-relaxed text-[#1a1a1a] shadow-sm">
                      {m.text}
                    </div>
                    <span className="shrink-0 text-[10px] text-[#4a5a68]">{m.time}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div key={m.id} className="flex items-end justify-end gap-1.5">
                <span className="shrink-0 text-[10px] text-[#4a5a68]">{m.time}</span>
                <div className="max-w-[240px] whitespace-pre-wrap break-words rounded-2xl rounded-tr-md bg-[#fee500] px-3 py-2 text-sm leading-relaxed text-[#1a1a1a] shadow-sm">
                  {m.text}
                </div>
              </div>
            ),
          )}

          {typing && (
            <div className="flex items-start gap-2">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-2xl bg-[#ffe14d] text-lg">
                💬
              </div>
              <div className="flex items-center gap-1 rounded-2xl rounded-tl-md bg-white px-4 py-3 shadow-sm">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#9aa7b3] [animation-delay:-0.3s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#9aa7b3] [animation-delay:-0.15s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#9aa7b3]" />
              </div>
            </div>
          )}

          <div className="pt-1 text-center">
            <button
              type="button"
              onClick={openRealChat}
              className="text-[11px] text-[#33475b] underline underline-offset-2 hover:text-[#1a1a1a]"
            >
              실제 카카오톡 오픈채팅으로 상담하기
            </button>
          </div>
        </div>

        {/* Input bar */}
        <div className="flex items-end gap-2 bg-white px-3 py-2.5">
          <button
            type="button"
            className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full text-[#5f6368] transition-colors hover:bg-black/5"
            aria-label="추가"
          >
            <Plus className="h-6 w-6" />
          </button>
          <div className="flex flex-1 items-end rounded-2xl bg-[#f1f2f4] px-3 py-1.5">
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
              placeholder="메시지를 입력하세요"
              className="max-h-24 flex-1 resize-none bg-transparent py-1 text-sm text-[#1a1a1a] outline-none placeholder:text-[#9aa0a6]"
            />
            <button
              type="button"
              className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full text-[#5f6368] transition-colors hover:bg-black/5"
              aria-label="이모티콘"
            >
              <Smile className="h-5 w-5" />
            </button>
          </div>
          <button
            type="button"
            onClick={send}
            disabled={!draft.trim()}
            className={`h-9 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors ${
              draft.trim()
                ? "cursor-pointer bg-[#fee500] text-[#3c1e1e] hover:bg-[#ffd900]"
                : "cursor-not-allowed bg-[#f1f2f4] text-[#b0b8c1]"
            }`}
          >
            전송
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
