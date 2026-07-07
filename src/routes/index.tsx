import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import heroBg from "@/assets/hero-bg.png";
import {
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  Clock,
  DollarSign,
  FileText,
  Hash,
  Instagram,
  Layers,
  MessageSquareQuote,
  PenSquare,
  Play,
  RefreshCw,
  Search,
  Sparkles,
  Star,
  Store,
  ThumbsUp,
  Upload,
  Wand2,
  Youtube,
} from "lucide-react";
import { ContactScrollButton } from "@/components/ContactScrollButton";
import { ContactSection } from "@/components/ContactSection";
import { trackEvent } from "@/data/siteConfig";

export const Route = createFileRoute("/")({
  component: Index,
});

/* ------------------------------ Hero Section ------------------------------ */
function Hero() {
  return (
    <section className="relative overflow-hidden">
      <img
        src={heroBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full origin-center animate-hero-spread object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 origin-center animate-hero-spread bg-white/40 [animation-delay:80ms]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 origin-center animate-hero-glow rounded-full bg-brand/10 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-7xl origin-center animate-hero-spread gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-24 lg:px-8 [animation-delay:120ms]">
        <div className="flex origin-center animate-hero-rise flex-col justify-center [animation-delay:220ms]">
          <span className="inline-flex w-fit origin-center animate-hero-rise items-center gap-1.5 rounded-full border border-brand/20 bg-white px-3 py-1 text-xs font-semibold text-brand shadow-sm [animation-delay:280ms]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            AI Smarter
          </span>
          <h1 className="mt-5 origin-center animate-hero-rise text-4xl font-bold leading-tight tracking-tight text-navy sm:text-5xl lg:text-6xl [animation-delay:360ms]">
            고객 리뷰가
            <br />
            우리 가게의{" "}
            <span className="relative inline-block text-brand">
              마케팅 콘텐츠
              <span className="absolute inset-x-0 -bottom-1 h-2 rounded-full bg-mint/60" />
            </span>
            가 됩니다
          </h1>
          <p className="mt-6 origin-center animate-hero-rise text-lg text-muted-foreground [animation-delay:440ms]">
            AI Smarter가 고객 리뷰와 별점을 분석해 블로그, SNS, 쇼츠 콘텐츠를 몇
            분 안에 만들어드립니다.
          </p>
          <p className="mt-3 origin-center animate-hero-rise text-base text-muted-foreground [animation-delay:500ms]">
            마케팅이 어려운 소상공인도 클릭 몇 번으로 매장 홍보 콘텐츠를 만들
            수 있습니다.
          </p>
          <div className="mt-8 origin-center animate-hero-rise [animation-delay:560ms]">
            <ContactScrollButton size="lg" event="hero_contact_click">
              문의하기
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </ContactScrollButton>
            <p className="mt-3 text-sm text-muted-foreground">
              우리 매장에 맞는 AI 마케팅 활용 방법을 확인해보세요.
            </p>
          </div>
        </div>

        <div className="origin-center animate-hero-rise [animation-delay:420ms]">
          <HeroDashboard />
        </div>
      </div>
    </section>
  );
}

function HeroDashboard() {
  return (
    <div className="relative">
      <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-brand/20 via-mint/20 to-transparent blur-2xl" />
      <div className="relative overflow-hidden rounded-3xl border border-border bg-white shadow-2xl shadow-navy/10">
        <div className="flex items-center justify-between border-b border-border bg-secondary/50 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
            <span className="ml-3 text-xs font-medium text-muted-foreground">
              AI Smarter 대시보드
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-mint/30 px-2 py-0.5 text-[10px] font-semibold text-navy">
            <BadgeCheck className="h-3 w-3" aria-hidden="true" />
            생성 완료
          </span>
        </div>
        <div className="grid gap-4 p-5 sm:grid-cols-2">
          {/* Review input */}
          <div className="sm:col-span-2 rounded-2xl border border-border bg-secondary/40 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-navy">
              <MessageSquareQuote className="h-4 w-4 text-brand" aria-hidden="true" />
              고객 리뷰 입력
            </div>
            <p className="mt-2 text-sm leading-relaxed text-navy/80">
              “음식이 깔끔하고 직원들이 친절해요. 주차가 편리해서 가족 모임
              장소로 좋았습니다.”
            </p>
            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-0.5 text-yellow-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                ))}
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                <RefreshCw className="h-3 w-3 animate-spin-slow" aria-hidden="true" />
                분석 완료
              </span>
            </div>
          </div>

          <MockCard
            icon={<PenSquare className="h-3.5 w-3.5" />}
            label="네이버 블로그"
            title="가족 모임 장소로 추천하는 친절한 맛집"
            body="편안한 가족 모임을 원한다면 깔끔한 음식과 친절한 서비스를 만나보세요."
            tone="brand"
          />
          <MockCard
            icon={<Instagram className="h-3.5 w-3.5" />}
            label="인스타그램"
            title="오늘의 감성 한 컷"
            body="깔끔한 한 상, 친절한 서비스. 가족과 함께 편안한 시간 보내세요."
            tone="mint"
          />
          <MockCard
            icon={<Youtube className="h-3.5 w-3.5" />}
            label="유튜브 쇼츠"
            title="가족 모임 장소 고를 때 3가지"
            body="주차, 음식, 서비스. 세 가지가 다 좋은 이 매장을 소개합니다."
            tone="navy"
          />
          <div className="rounded-2xl border border-border bg-white p-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-navy">
              <Hash className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              추천 해시태그
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {[
                "#가족모임",
                "#가족외식",
                "#친절한매장",
                "#주차편리",
                "#동네맛집",
              ].map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-brand/10 px-2 py-0.5 text-[11px] font-medium text-brand"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MockCard({
  icon,
  label,
  title,
  body,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  title: string;
  body: string;
  tone: "brand" | "mint" | "navy";
}) {
  const toneMap = {
    brand: "bg-brand/10 text-brand",
    mint: "bg-mint/30 text-navy",
    navy: "bg-navy text-white",
  };
  return (
    <div className="rounded-2xl border border-border bg-white p-4">
      <span
        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${toneMap[tone]}`}
      >
        {icon}
        {label}
      </span>
      <h4 className="mt-3 text-sm font-semibold text-navy">{title}</h4>
      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
        {body}
      </p>
    </div>
  );
}

/* ------------------------- Section title helper --------------------------- */
function SectionTitle({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && (
        <span className="inline-flex items-center rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-muted-foreground">{description}</p>
      )}
    </div>
  );
}

/* --------------------------- Expected Benefits ---------------------------- */
function ExpectedBenefits() {
  const items = [
    { icon: Clock, title: "콘텐츠 제작 시간 최대 90% 절감 기대", note: "리뷰 입력만으로 초안 완성" },
    { icon: DollarSign, title: "마케팅 제작 비용 최대 70% 절감 기대", note: "외주 없이 직접 운영" },
    { icon: Layers, title: "블로그, SNS, 쇼츠 콘텐츠 동시 생성", note: "채널별 문체 자동 적용" },
  ];
  return (
    <section className="py-20 sm:py-24" aria-labelledby="benefits-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {items.map(({ icon: Icon, title, note }) => (
            <div
              key={title}
              className="rounded-3xl border border-border bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand/10 text-brand">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 id="benefits-heading" className="mt-5 text-lg font-bold text-navy">
                {title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{note}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          실제 효과는 업종, 사용 방식, 콘텐츠 제작량에 따라 달라질 수 있습니다.
        </p>
      </div>
    </section>
  );
}

/* --------------------------- Customer problems ---------------------------- */
function Problems() {
  const items = [
    "매일 SNS에 무엇을 올려야 할지 모르겠어요",
    "블로그 글을 쓸 시간이 없어요",
    "광고대행 비용이 부담돼요",
    "고객 리뷰를 마케팅에 활용하지 못하고 있어요",
  ];
  return (
    <section className="bg-secondary/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle title="이런 고민이 있으신가요?" />
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {items.map((t) => (
            <div
              key={t}
              className="flex items-start gap-3 rounded-2xl border border-border bg-white p-6 shadow-sm"
            >
              <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                <MessageSquareQuote className="h-4 w-4" aria-hidden="true" />
              </span>
              <p className="text-base font-medium text-navy">{t}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-lg font-semibold text-navy">
          AI Smarter가 이 모든 과정을{" "}
          <span className="text-brand">간단하게 만들어드립니다.</span>
        </p>
      </div>
    </section>
  );
}

/* ------------------------------ How it works ------------------------------ */
function HowItWorks() {
  const steps = [
    { icon: Upload, title: "매장 정보와 고객 리뷰 입력", desc: "리뷰와 별점, 매장 정보를 붙여넣기만 하면 됩니다." },
    { icon: Search, title: "AI가 리뷰와 고객 반응 분석", desc: "매장의 강점과 고객이 좋아하는 요소를 찾아냅니다." },
    { icon: Wand2, title: "블로그, SNS, 쇼츠 콘텐츠 자동 생성", desc: "채널별 문체에 맞는 초안을 몇 분 안에 만듭니다." },
    { icon: Play, title: "내용을 확인하고 원하는 채널에 게시", desc: "필요한 부분만 다듬어 바로 게시할 수 있습니다." },
  ];
  return (
    <section id="how" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="이용방법"
          title="리뷰만 입력하면 마케팅 콘텐츠가 완성됩니다"
        />
        <ol className="mt-14 grid gap-6 md:grid-cols-4">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="relative rounded-3xl border border-border bg-white p-6 shadow-sm"
            >
              <span className="absolute -top-3 left-6 rounded-full bg-navy px-3 py-1 text-xs font-bold text-white">
                {i + 1}단계
              </span>
              <div className="mt-3 grid h-12 w-12 place-items-center rounded-2xl bg-brand/10 text-brand">
                <s.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-bold text-navy">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              {i < steps.length - 1 && (
                <ChevronRight
                  className="absolute top-1/2 -right-4 hidden h-6 w-6 -translate-y-1/2 text-brand/40 md:block"
                  aria-hidden="true"
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* -------------------------- Supported content ----------------------------- */
function ContentTypes() {
  const items = [
    { icon: PenSquare, title: "네이버 블로그 글", sample: "성수동에서 분위기 좋은 브런치 카페를 찾고 있다면?" },
    { icon: Instagram, title: "인스타그램 게시물", sample: "오늘도 찾아주신 고객님들 덕분에 힘이 납니다." },
    { icon: FileText, title: "페이스북 게시물", sample: "이번 주말 가족 모임 장소로 저희 매장 어떠세요?" },
    { icon: Youtube, title: "유튜브 쇼츠 대본", sample: "이 동네 사람들이 계속 다시 찾는 카페의 비밀은?" },
    { icon: Play, title: "인스타그램 릴스 대본", sample: "3초 만에 보는 우리 매장의 대표 메뉴 세 가지" },
    { icon: Hash, title: "해시태그", sample: "#동네카페 #분위기맛집 #브런치추천" },
    { icon: Sparkles, title: "이벤트 홍보 문구", sample: "이번 주 방문 고객에게 감사의 서비스를 드립니다." },
    { icon: MessageSquareQuote, title: "고객 리뷰 요약", sample: "친절, 깔끔, 편안함이 가장 많이 언급되었어요." },
  ];
  return (
    <section className="bg-secondary/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="지원 콘텐츠"
          title="한 번의 리뷰 입력으로 다양한 콘텐츠를 만들어보세요"
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <div
              key={it.title}
              className="rounded-2xl border border-border bg-white p-5 shadow-sm transition-transform hover:-translate-y-1"
            >
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand/10 text-brand">
                <it.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-sm font-bold text-navy">{it.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                “{it.sample}”
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------- Interactive demo ------------------------------ */
const DEMO_TABS = [
  {
    id: "blog",
    label: "블로그",
    icon: PenSquare,
    title: "제목: 가족 모임 장소로 추천하는 친절하고 깔끔한 맛집",
    body: "편안한 가족 모임 장소를 찾고 있다면 깔끔한 음식과 친절한 서비스를 제공하는 저희 매장을 방문해보세요. 주차 공간이 넉넉해 부담 없이 방문하실 수 있습니다.",
  },
  {
    id: "sns",
    label: "SNS",
    icon: Instagram,
    title: "인스타그램 캡션",
    body: "가족과 함께 편안한 식사를 즐길 수 있는 공간을 찾고 계신가요? 깔끔한 음식과 친절한 서비스로 즐거운 시간을 준비하겠습니다.",
  },
  {
    id: "shorts",
    label: "쇼츠",
    icon: Youtube,
    title: "쇼츠 대본",
    body: "가족 모임 장소를 고를 때 꼭 확인해야 할 세 가지! 편리한 주차, 깔끔한 음식, 친절한 서비스입니다.",
  },
];

function DemoTabs() {
  const [active, setActive] = useState("blog");
  const current = DEMO_TABS.find((t) => t.id === active)!;

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="실시간 미리보기"
          title="고객 리뷰가 실제 홍보 콘텐츠로 바뀝니다"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-border bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-semibold text-navy">
              <MessageSquareQuote className="h-4 w-4 text-brand" aria-hidden="true" />
              고객 리뷰
            </div>
            <p className="mt-4 rounded-2xl bg-secondary/60 p-4 text-sm leading-relaxed text-navy">
              “음식이 깔끔하고 직원들이 친절해요. 주차가 편리해서 가족 모임
              장소로 좋았습니다.”
            </p>
            <div className="mt-4 flex items-center gap-0.5 text-yellow-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
              ))}
              <span className="ml-2 text-xs text-muted-foreground">5.0 · 실제 리뷰 예시</span>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-white p-6 shadow-sm">
            <div
              role="tablist"
              aria-label="콘텐츠 유형"
              className="flex gap-1 rounded-full bg-secondary/60 p-1"
            >
              {DEMO_TABS.map((t) => {
                const selected = t.id === active;
                return (
                  <button
                    key={t.id}
                    role="tab"
                    id={`demo-tab-${t.id}`}
                    aria-selected={selected}
                    aria-controls={`demo-panel-${t.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => {
                      setActive(t.id);
                      trackEvent("content_demo_tab_click", { tab: t.id });
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                        e.preventDefault();
                        const idx = DEMO_TABS.findIndex((x) => x.id === active);
                        const next =
                          e.key === "ArrowRight"
                            ? (idx + 1) % DEMO_TABS.length
                            : (idx - 1 + DEMO_TABS.length) % DEMO_TABS.length;
                        setActive(DEMO_TABS[next].id);
                      }
                    }}
                    className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                      selected
                        ? "bg-white text-brand shadow"
                        : "text-navy/60 hover:text-navy"
                    }`}
                  >
                    <t.icon className="mr-1.5 inline h-4 w-4" aria-hidden="true" />
                    {t.label}
                  </button>
                );
              })}
            </div>
            <div
              role="tabpanel"
              id={`demo-panel-${current.id}`}
              aria-labelledby={`demo-tab-${current.id}`}
              className="mt-5 rounded-2xl bg-gradient-to-br from-brand/5 to-mint/10 p-5"
            >
              <h3 className="text-base font-bold text-navy">{current.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy/80">
                {current.body}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold text-brand">
                <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                AI 생성 예시
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------- Industry use cases ----------------------------- */
const INDUSTRIES = [
  {
    id: "food",
    label: "음식점",
    review: "반찬이 깔끔하고 직원이 친절합니다. 가족끼리 방문하기 좋았어요.",
    blog: "가족 모임에 어울리는 정갈한 한상, 저희 매장을 소개합니다.",
    sns: "이번 주말, 가족과 함께하는 편안한 식사 어떠세요?",
    shorts: "가족 외식 장소 고를 때 꼭 봐야 할 포인트 3가지!",
  },
  {
    id: "cafe",
    label: "카페",
    review: "인테리어가 예쁘고 커피 맛이 좋아요. 사진 찍기 좋은 곳입니다.",
    blog: "감성 사진 명소로 소문난 우리 동네 브런치 카페",
    sns: "오늘의 감성 한 컷, 여기서 남겨보세요.",
    shorts: "이 카페에서 꼭 찍어야 할 사진 스팟 3곳",
  },
  {
    id: "hair",
    label: "미용실",
    review: "원하는 스타일을 잘 이해해주시고 상담이 친절했어요.",
    blog: "맞춤 스타일 상담이 강점인 동네 미용실 이야기",
    sns: "원하는 스타일, 편하게 이야기해 주세요.",
    shorts: "상담이 편한 미용실을 찾는 법",
  },
  {
    id: "nail",
    label: "네일숍",
    review: "디자인이 다양하고 손이 꼼꼼해요. 오래 가는 편이라 좋습니다.",
    blog: "취향에 맞는 디자인을 함께 만들어가는 네일숍",
    sns: "이번 달 인기 디자인, 미리 보고 예약하세요.",
    shorts: "오래가는 젤네일, 이렇게 관리해요",
  },
  {
    id: "gym",
    label: "헬스장",
    review: "기구가 다양하고 트레이너 상담이 자세해요.",
    blog: "운동이 처음이어도 부담 없는 동네 헬스장",
    sns: "이번 달 등록 회원 대상 상담 이벤트 진행 중",
    shorts: "운동 초보가 첫 달에 꼭 알아야 할 3가지",
  },
  {
    id: "academy",
    label: "학원",
    review: "선생님이 꼼꼼하고 아이가 수업을 좋아합니다.",
    blog: "아이의 성향에 맞춘 맞춤 지도, 학부모 후기 소개",
    sns: "이번 학기 상담 신청, 지금 받고 있습니다.",
    shorts: "아이가 좋아하는 수업, 어떻게 만들어질까요?",
  },
  {
    id: "clinic",
    label: "병원 및 의원",
    review: "친절한 상담과 자세한 설명으로 신뢰가 갔어요.",
    blog: "환자 눈높이에 맞춘 상담이 강점인 지역 의원",
    sns: "궁금한 점, 편하게 문의해 주세요.",
    shorts: "진료 전 꼭 준비하면 좋은 3가지",
  },
  {
    id: "stay",
    label: "펜션 및 숙박업",
    review: "청결도가 좋고 뷰가 예뻐요. 가족 여행에 딱이었어요.",
    blog: "가족 여행지로 추천하는 뷰 좋은 펜션",
    sns: "이번 주말, 자연 속에서 편안한 시간 보내세요.",
    shorts: "가족 여행 숙소 고를 때 확인할 3가지",
  },
];

function Industries() {
  const [active, setActive] = useState("food");
  const current = INDUSTRIES.find((i) => i.id === active)!;
  return (
    <section className="bg-secondary/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="업종별 활용"
          title="어떤 업종에서도 활용할 수 있습니다"
        />
        <div
          role="tablist"
          aria-label="업종 선택"
          className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2"
        >
          {INDUSTRIES.map((it) => {
            const selected = it.id === active;
            return (
              <button
                key={it.id}
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setActive(it.id);
                  trackEvent("industry_tab_click", { tab: it.id });
                }}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  selected
                    ? "border-brand bg-brand text-brand-foreground"
                    : "border-border bg-white text-navy hover:border-brand"
                }`}
              >
                {it.label}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-border bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-semibold text-navy">
              <Store className="h-4 w-4 text-brand" aria-hidden="true" />
              {current.label} · 리뷰 예시
            </div>
            <p className="mt-4 rounded-2xl bg-secondary/60 p-4 text-sm leading-relaxed text-navy">
              “{current.review}”
            </p>
          </div>
          <div className="grid gap-4">
            {[
              { label: "블로그", body: current.blog, icon: PenSquare },
              { label: "SNS", body: current.sns, icon: Instagram },
              { label: "쇼츠/릴스", body: current.shorts, icon: Youtube },
            ].map((it) => (
              <div
                key={it.label}
                className="rounded-2xl border border-border bg-white p-5 shadow-sm"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-2.5 py-0.5 text-[11px] font-semibold text-brand">
                  <it.icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {it.label}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-navy">
                  “{it.body}”
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Core features ----------------------------- */
function Features() {
  const items = [
    { icon: MessageSquareQuote, title: "실제 고객 리뷰 기반 콘텐츠 생성", desc: "실제 리뷰를 바탕으로 신뢰도 높은 문구를 만듭니다." },
    { icon: Wand2, title: "업종에 맞는 문체 자동 적용", desc: "업종별 어울리는 어조와 표현으로 자연스럽게 다듬어드립니다." },
    { icon: Layers, title: "여러 채널용 콘텐츠 동시 생성", desc: "블로그, SNS, 쇼츠 콘텐츠를 한 번에 만들어드립니다." },
    { icon: ThumbsUp, title: "마케팅 초보자도 쉬운 사용", desc: "복잡한 설정 없이 몇 번의 클릭으로 완성됩니다." },
    { icon: RefreshCw, title: "콘텐츠 수정 및 재생성", desc: "원하는 방향으로 다시 만들거나 부분만 다듬을 수 있습니다." },
    { icon: Search, title: "매장의 강점과 고객 반응 분석", desc: "리뷰에서 가장 많이 언급된 강점을 자동으로 찾아드립니다." },
  ];
  return (
    <section id="features" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="서비스 소개"
          title="소상공인 마케팅에 꼭 필요한 기능만 담았습니다"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((f) => (
            <div
              key={f.title}
              className="rounded-3xl border border-border bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-mint/30 text-navy">
                <f.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-base font-bold text-navy">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Testimonials ------------------------------ */
function Testimonials() {
  const items = [
    { who: "서울 소재 카페 운영자", body: "매번 블로그 글을 쓰는 게 가장 어려웠는데, 이제는 리뷰만 넣으면 초안이 만들어져서 시간이 많이 줄었습니다." },
    { who: "부산 소재 미용실 운영자", body: "SNS 문구와 해시태그를 한 번에 만들 수 있어 매장 운영에 더 집중할 수 있게 됐습니다." },
    { who: "경기 소재 음식점 운영자", body: "고객 리뷰에서 우리 매장의 장점을 찾아주니 어떤 내용을 홍보해야 할지 훨씬 명확해졌습니다." },
  ];
  return (
    <section className="bg-navy py-20 sm:py-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-mint">
            사장님 후기
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            매장 운영에 집중할 시간을 만들어드립니다
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((t) => (
            <figure
              key={t.who}
              className="rounded-3xl bg-white/5 p-8 ring-1 ring-white/10"
            >
              <div className="flex items-center gap-0.5 text-yellow-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-white/90">
                “{t.body}”
              </blockquote>
              <figcaption className="mt-6 text-xs font-semibold text-mint">
                — {t.who}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-white/50">
          서비스 이해를 돕기 위한 예시 후기입니다.
        </p>
      </div>
    </section>
  );
}

function Index() {
  return (
    <>
      <Hero />
      <ExpectedBenefits />
      <Problems />
      <HowItWorks />
      <ContentTypes />
      <DemoTabs />
      <Industries />
      <Features />
      <Testimonials />
      <ContactSection />
    </>
  );
}
