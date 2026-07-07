import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  Clock,
  DollarSign,
  Instagram,
  Lightbulb,
  MessageSquareQuote,
  PenSquare,
  Sparkles,
  Star,
  TrendingUp,
  X,
  Youtube,
} from "lucide-react";
import { ContactScrollButton } from "@/components/ContactScrollButton";
import { ContactSection } from "@/components/ContactSection";
import { trackEvent } from "@/data/siteConfig";

export const Route = createFileRoute("/benefits")({
  head: () => ({
    meta: [
      { title: "AI Smarter 활용효과 | 리뷰 기반 마케팅 자동화" },
      {
        name: "description",
        content:
          "AI Smarter로 고객 리뷰를 블로그, SNS, 쇼츠 콘텐츠로 바꾸고 콘텐츠 제작 시간과 비용 부담을 줄여보세요.",
      },
      {
        property: "og:title",
        content: "AI Smarter 활용효과 | 리뷰 기반 마케팅 자동화",
      },
      {
        property: "og:description",
        content:
          "AI Smarter로 고객 리뷰를 블로그, SNS, 쇼츠 콘텐츠로 바꾸고 콘텐츠 제작 시간과 비용 부담을 줄여보세요.",
      },
      { property: "og:url", content: "/benefits" },
    ],
    links: [{ rel: "canonical", href: "/benefits" }],
  }),
  component: BenefitsPage,
});

function BenefitsPage() {
  return (
    <>
      <BenefitsHero />
      <BeforeAfter />
      <BenefitMetrics />
      <IndustryCases />
      <WorkflowCompare />
      <ReviewDashboard />
      <FinalCTA />
      <ContactSection />
    </>
  );
}

function BenefitsHero() {
  return (
    <section className="bg-gradient-to-b from-mint/20 via-background to-background py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          활용효과
        </span>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-navy sm:text-5xl">
          콘텐츠 제작에 쓰던 시간을
          <br />
          매장 운영에 사용하세요
        </h1>
        <p className="mt-4 text-base text-muted-foreground">
          AI Smarter는 고객의 실제 반응을 분석해 신뢰도 높은 마케팅 콘텐츠를
          빠르게 제작합니다.
        </p>
        <div className="mt-8 flex justify-center">
          <ContactScrollButton size="lg" event="benefits_contact_click">
            문의하기
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </ContactScrollButton>
        </div>
      </div>
    </section>
  );
}

function BeforeAfter() {
  const before = [
    "매번 홍보 문구를 직접 고민",
    "블로그 글 작성에 많은 시간 소요",
    "채널별 콘텐츠를 각각 제작",
    "고객 리뷰를 확인만 하고 활용하지 못함",
    "마케팅 외주 비용 부담",
    "꾸준한 콘텐츠 운영이 어려움",
  ];
  const after = [
    "리뷰 입력만으로 콘텐츠 초안 생성",
    "몇 분 안에 여러 채널용 콘텐츠 확보",
    "블로그, SNS, 쇼츠 콘텐츠 동시 생성",
    "고객 리뷰에서 매장 강점 자동 발견",
    "마케팅 비용과 시간 절감",
    "지속적인 콘텐츠 운영 가능",
  ];
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            도입 전과 후, 이렇게 달라집니다
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-border bg-white p-8 shadow-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
              도입 전
            </span>
            <h3 className="mt-4 text-lg font-bold text-navy">
              AI Smarter 도입 전
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-navy/70">
              {before.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative rounded-3xl border-2 border-brand bg-gradient-to-b from-brand/10 to-white p-8 shadow-lg shadow-brand/10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-brand-foreground">
              도입 후
            </span>
            <h3 className="mt-4 text-lg font-bold text-navy">
              AI Smarter 도입 후
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-navy">
              {after.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  <span className="font-medium">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function BenefitMetrics() {
  const items = [
    { icon: Clock, title: "콘텐츠 제작 시간 최대 90% 절감 기대", note: "리뷰 입력만으로 초안 완성" },
    { icon: DollarSign, title: "외주 및 제작 비용 최대 70% 절감 기대", note: "외주 없이 직접 운영" },
    { icon: TrendingUp, title: "콘텐츠 발행 빈도 최대 3배 향상 기대", note: "여러 채널 동시 운영" },
    { icon: MessageSquareQuote, title: "고객 리뷰 활용도 향상", note: "숨겨진 매장 강점을 발견" },
  ];
  return (
    <section className="bg-secondary/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            AI Smarter로 기대할 수 있는 효과
          </h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <div
              key={it.title}
              className="rounded-3xl border border-border bg-white p-6 shadow-sm"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand/10 text-brand">
                <it.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-base font-bold text-navy">{it.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{it.note}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-muted-foreground">
          위 수치는 서비스 활용 예시이며 실제 결과는 업종, 콘텐츠 제작량, 사용
          방식에 따라 달라질 수 있습니다.
        </p>
      </div>
    </section>
  );
}

const CASES = [
  {
    id: "food",
    label: "음식점",
    review: "반찬이 깔끔하고 직원이 친절합니다. 가족끼리 방문하기 좋았어요.",
    outputs: [
      { icon: PenSquare, label: "블로그", body: "가족 모임 맛집 블로그 글" },
      { icon: Instagram, label: "SNS", body: "주말 방문 유도 SNS 콘텐츠" },
      { icon: Youtube, label: "쇼츠", body: "친절한 서비스 강조 쇼츠 대본" },
    ],
  },
  {
    id: "cafe",
    label: "카페",
    review: "인테리어가 예쁘고 커피 맛이 좋아요. 사진 찍기 좋은 곳입니다.",
    outputs: [
      { icon: PenSquare, label: "블로그", body: "감성 카페 소개 블로그 글" },
      { icon: Instagram, label: "SNS", body: "인스타그램용 감성 문구" },
      { icon: Youtube, label: "릴스", body: "사진 명소를 강조한 릴스 대본" },
    ],
  },
  {
    id: "hair",
    label: "미용실",
    review: "원하는 스타일을 잘 이해해주시고 상담이 친절했어요.",
    outputs: [
      { icon: PenSquare, label: "블로그", body: "맞춤 상담을 강조한 홍보 글" },
      { icon: Instagram, label: "SNS", body: "시술 전후 SNS 콘텐츠" },
      { icon: Youtube, label: "쇼츠", body: "재방문을 유도하는 쇼츠 대본" },
    ],
  },
  {
    id: "academy",
    label: "학원",
    review: "선생님이 꼼꼼하고 아이가 수업을 좋아합니다.",
    outputs: [
      { icon: PenSquare, label: "블로그", body: "학부모 대상 블로그 글" },
      { icon: Instagram, label: "SNS", body: "상담 신청 유도 SNS 콘텐츠" },
      { icon: Youtube, label: "쇼츠", body: "수업 특징을 소개하는 쇼츠 대본" },
    ],
  },
];

function IndustryCases() {
  const [active, setActive] = useState("food");
  const c = CASES.find((x) => x.id === active)!;
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            업종별 활용 사례
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            실제 리뷰가 어떤 콘텐츠로 바뀌는지 살펴보세요.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="업종 사례"
          className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-2"
        >
          {CASES.map((it) => {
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
                className={`rounded-full border px-5 py-2 text-sm font-semibold transition-colors ${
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
              <MessageSquareQuote className="h-4 w-4 text-brand" aria-hidden="true" />
              {c.label} · 리뷰
            </div>
            <p className="mt-4 rounded-2xl bg-secondary/60 p-4 text-sm leading-relaxed text-navy">
              “{c.review}”
            </p>
            <div className="mt-4 flex items-center gap-0.5 text-yellow-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
              ))}
            </div>
          </div>
          <div className="grid gap-4">
            {c.outputs.map((o) => (
              <div
                key={o.label}
                className="flex items-start gap-4 rounded-2xl border border-border bg-white p-5 shadow-sm"
              >
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
                  <o.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-brand">{o.label}</div>
                  <p className="mt-1 text-sm font-medium text-navy">{o.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WorkflowCompare() {
  const traditional = ["주제 고민", "자료 정리", "문구 작성", "이미지 준비", "채널별 수정", "게시"];
  const smarter = ["리뷰 입력", "AI 콘텐츠 생성", "내용 확인", "게시"];
  return (
    <section className="bg-secondary/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            복잡한 과정을 단순하게 바꿉니다
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <FlowCard title="기존 방식" steps={traditional} tone="muted" />
          <FlowCard title="AI Smarter" steps={smarter} tone="brand" />
        </div>
      </div>
    </section>
  );
}

function FlowCard({
  title,
  steps,
  tone,
}: {
  title: string;
  steps: string[];
  tone: "muted" | "brand";
}) {
  const highlighted = tone === "brand";
  return (
    <div
      className={`rounded-3xl border p-8 shadow-sm ${
        highlighted
          ? "border-brand bg-gradient-to-b from-brand/10 to-white shadow-brand/10"
          : "border-border bg-white"
      }`}
    >
      <div className="flex items-center gap-2">
        <span
          className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
            highlighted
              ? "bg-brand text-brand-foreground"
              : "bg-muted text-muted-foreground"
          }`}
        >
          {steps.length}
        </span>
        <h3 className="text-lg font-bold text-navy">{title}</h3>
        <span className="ml-auto text-xs text-muted-foreground">
          {steps.length} 단계
        </span>
      </div>
      <ol className="mt-6 space-y-2">
        {steps.map((s, i) => (
          <li
            key={s}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm ${
              highlighted ? "bg-white text-navy font-medium" : "bg-secondary/60 text-navy/70"
            }`}
          >
            <span
              className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold ${
                highlighted ? "bg-brand text-brand-foreground" : "bg-muted-foreground/20 text-navy/60"
              }`}
            >
              {i + 1}
            </span>
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}

function ReviewDashboard() {
  const keywords = ["친절함", "깔끔함", "분위기", "가성비", "재방문"];
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            리뷰 속에 숨은 매장 강점을 찾아드립니다
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            AI가 분석한 리뷰 인사이트를 대시보드에서 한눈에 확인하세요.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl border border-border bg-white shadow-xl shadow-navy/5">
          <div className="border-b border-border bg-secondary/50 px-6 py-4">
            <div className="text-sm font-semibold text-navy">리뷰 분석 대시보드</div>
          </div>
          <div className="grid gap-6 p-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-border bg-white p-5">
              <h3 className="text-sm font-semibold text-navy">
                자주 언급되는 긍정 키워드
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {keywords.map((k, i) => (
                  <span
                    key={k}
                    className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand"
                    style={{ fontSize: `${13 + (keywords.length - i) * 1}px` }}
                  >
                    #{k}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-white p-5">
              <h3 className="text-sm font-semibold text-navy">
                고객이 좋아하는 메뉴
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-navy/80">
                {[
                  { name: "시그니처 브런치", pct: 42 },
                  { name: "핸드드립 커피", pct: 31 },
                  { name: "수제 디저트", pct: 27 },
                ].map((m) => (
                  <li key={m.name}>
                    <div className="flex justify-between text-xs font-medium">
                      <span>{m.name}</span>
                      <span className="text-brand">{m.pct}%</span>
                    </div>
                    <div className="mt-1 h-1.5 rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full bg-brand"
                        style={{ width: `${m.pct}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-brand/30 bg-brand/5 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-navy">
                <Lightbulb className="h-4 w-4 text-brand" aria-hidden="true" />
                매장의 대표 강점
              </div>
              <p className="mt-3 text-sm font-medium text-navy">
                친절한 서비스와 편안한 매장 분위기
              </p>
              <div className="mt-4 rounded-xl bg-white p-3 text-xs text-muted-foreground">
                개선이 필요한 요소: 주말 대기 시간 안내 강화
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-white p-5 lg:col-span-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-navy">
                <Sparkles className="h-4 w-4 text-brand" aria-hidden="true" />
                이번 주 추천 마케팅 문구
              </div>
              <p className="mt-3 rounded-xl bg-secondary/60 p-4 text-sm leading-relaxed text-navy">
                “고객님들이 직접 남겨주신 리뷰에서 우리 매장의 장점을
                확인해보세요.”
              </p>
            </div>
            <div className="rounded-2xl border border-mint/40 bg-mint/10 p-5">
              <div className="text-sm font-semibold text-navy">
                콘텐츠로 활용할 추천 주제
              </div>
              <p className="mt-3 text-sm font-medium text-navy">
                고객들이 가장 많이 칭찬한 우리 매장의 세 가지 장점
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="bg-navy py-20 text-white sm:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          리뷰를 쌓아두기만 하지 말고
          <br />
          마케팅 콘텐츠로 활용하세요
        </h2>
        <p className="mt-4 text-base text-white/70">
          고객의 실제 목소리를 기반으로 더 신뢰도 높은 마케팅을 시작하세요.
        </p>
        <div className="mt-8 flex justify-center">
          <ContactScrollButton size="lg" event="benefits_contact_click">
            문의하기
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </ContactScrollButton>
        </div>
      </div>
    </section>
  );
}