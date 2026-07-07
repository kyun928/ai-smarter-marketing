import { useState } from "react";
import { ClipboardList, Mail, MessageCircle } from "lucide-react";
import { siteConfig, trackEvent } from "@/data/siteConfig";
import { EmailInquiryModal } from "./EmailInquiryModal";
import { GoogleFormModal } from "./GoogleFormModal";
import { KakaoChatModal } from "./KakaoChatModal";

type CardProps = {
  title: string;
  description: string;
  label: string;
  href?: string;
  icon: React.ReactNode;
  tone: "brand" | "mint" | "kakao";
  external?: boolean;
  onClick?: () => void;
};

const tones = {
  brand: {
    card: "bg-gradient-to-b from-brand/5 to-white border-brand/20",
    icon: "bg-brand text-brand-foreground",
    btn: "bg-brand text-brand-foreground hover:bg-brand/90",
  },
  mint: {
    card: "bg-gradient-to-b from-mint/20 to-white border-mint/40",
    icon: "bg-mint text-mint-foreground",
    btn: "bg-navy text-white hover:bg-navy/90",
  },
  kakao: {
    card: "bg-gradient-to-b from-kakao/40 to-white border-kakao/60",
    icon: "bg-kakao text-kakao-foreground",
    btn: "bg-kakao text-kakao-foreground hover:bg-kakao/90",
  },
};

function ContactCard({
  title,
  description,
  label,
  href,
  icon,
  tone,
  external,
  onClick,
}: CardProps) {
  const t = tones[tone];
  return (
    <div
      className={`flex flex-col rounded-3xl border p-8 shadow-sm transition-shadow hover:shadow-md ${t.card}`}
    >
      <div
        className={`grid h-12 w-12 place-items-center rounded-2xl ${t.icon}`}
      >
        {icon}
      </div>
      <h3 className="mt-5 text-lg font-bold text-navy">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      {href ? (
        <a
          href={href}
          onClick={onClick}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className={`mt-6 inline-flex h-12 items-center justify-center rounded-full px-6 text-sm font-semibold shadow-sm transition-all hover:-translate-y-0.5 ${t.btn}`}
        >
          {label}
        </a>
      ) : (
        <button
          type="button"
          onClick={onClick}
          className={`mt-6 inline-flex h-12 cursor-pointer items-center justify-center rounded-full px-6 text-sm font-semibold shadow-sm transition-all hover:-translate-y-0.5 ${t.btn}`}
        >
          {label}
        </button>
      )}
    </div>
  );
}

export function ContactSection() {
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [googleFormModalOpen, setGoogleFormModalOpen] = useState(false);
  const [kakaoChatModalOpen, setKakaoChatModalOpen] = useState(false);

  return (
    <section
      id={siteConfig.contactSectionId}
      className="scroll-mt-24 bg-gradient-to-b from-secondary/50 to-background py-20 sm:py-28"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
            문의하기
          </span>
          <h2
            id="contact-heading"
            className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl"
          >
            AI Smarter를 우리 가게에 어떻게
            <br className="hidden sm:block" />
            활용할 수 있는지 궁금하신가요?
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            편한 방법을 선택해 문의해 주세요. 매장과 업종에 맞는 AI 마케팅 활용
            방법을 안내해드립니다.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            아래 세 가지 방법 중 가장 편한 방법을 선택해 주세요.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ContactCard
            title="이메일로 문의하기"
            description="서비스 도입, 제휴, 기능에 대한 자세한 내용을 이메일로 보내주세요."
            label="이메일 문의"
            icon={<Mail className="h-6 w-6" aria-hidden="true" />}
            tone="brand"
            onClick={() => {
              trackEvent("email_contact_click");
              setEmailModalOpen(true);
            }}
          />
          <ContactCard
            title="문의서 작성하기"
            description="간단한 업체 정보와 문의 내용을 작성해 주시면 확인 후 연락드립니다."
            label="구글폼 작성"
            icon={<ClipboardList className="h-6 w-6" aria-hidden="true" />}
            tone="mint"
            onClick={() => {
              trackEvent("google_form_click");
              setGoogleFormModalOpen(true);
            }}
          />
          <ContactCard
            title="카카오톡으로 상담하기"
            description="간단한 질문이나 빠른 상담은 카카오톡 오픈채팅을 이용해 주세요."
            label="카카오톡 상담"
            icon={<MessageCircle className="h-6 w-6" aria-hidden="true" />}
            tone="kakao"
            onClick={() => {
              trackEvent("kakao_chat_click");
              setKakaoChatModalOpen(true);
            }}
          />
        </div>

        <p className="mt-10 text-center text-xs text-muted-foreground">
          {siteConfig.responseGuide}
        </p>
      </div>

      <EmailInquiryModal open={emailModalOpen} onOpenChange={setEmailModalOpen} />
      <GoogleFormModal open={googleFormModalOpen} onOpenChange={setGoogleFormModalOpen} />
      <KakaoChatModal open={kakaoChatModalOpen} onOpenChange={setKakaoChatModalOpen} />
    </section>
  );
}