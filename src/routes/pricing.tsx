import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, ChevronDown, Minus, Sparkles } from "lucide-react";
import { ContactScrollButton } from "@/components/ContactScrollButton";
import { ContactSection } from "@/components/ContactSection";
import { trackEvent } from "@/data/siteConfig";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "AI Smarter 요금제 | 소상공인 AI 마케팅 가격" },
      {
        name: "description",
        content:
          "무료 체험부터 다중 매장 관리까지, 매장 규모에 맞는 AI Smarter 요금제를 확인해보세요.",
      },
      {
        property: "og:title",
        content: "AI Smarter 요금제 | 소상공인 AI 마케팅 가격",
      },
      {
        property: "og:description",
        content:
          "무료 체험부터 다중 매장 관리까지, 매장 규모에 맞는 AI Smarter 요금제를 확인해보세요.",
      },
      { property: "og:url", content: "/pricing" },
    ],
    links: [{ rel: "canonical", href: "/pricing" }],
  }),
  component: PricingPage,
});

type Plan = {
  name: string;
  target: string;
  monthly: string;
  yearly: string;
  yearlyNote?: string;
  featured?: boolean;
  badge?: string;
  features: string[];
};

const plans: Plan[] = [
  {
    name: "무료 체험",
    target: "서비스를 처음 사용해보는 소상공인",
    monthly: "0원",
    yearly: "0원",
    features: [
      "월 5개 콘텐츠 생성",
      "블로그 콘텐츠 생성",
      "SNS 콘텐츠 생성",
      "쇼츠 대본 생성",
      "기본 리뷰 분석",
      "기본 해시태그 추천",
      "생성 결과 복사",
    ],
  },
  {
    name: "베이직",
    target: "주 1~2회 마케팅 콘텐츠가 필요한 매장",
    monthly: "월 19,000원",
    yearly: "연 190,000원",
    yearlyNote: "2개월 무료",
    features: [
      "월 30개 콘텐츠 생성",
      "블로그, SNS, 쇼츠 콘텐츠 생성",
      "업종별 문체 설정",
      "리뷰 강점 분석",
      "해시태그 추천",
      "콘텐츠 수정 및 재생성",
      "생성 기록 보관",
    ],
  },
  {
    name: "프로",
    target: "지속적으로 온라인 마케팅을 운영하는 매장",
    monthly: "월 49,000원",
    yearly: "연 490,000원",
    yearlyNote: "2개월 무료",
    featured: true,
    badge: "가장 인기",
    features: [
      "월 100개 콘텐츠 생성",
      "모든 콘텐츠 유형 지원",
      "여러 매장 관리",
      "고급 리뷰 분석",
      "이벤트 홍보 문구 생성",
      "브랜드 문체 저장",
      "우선 고객 지원",
      "콘텐츠 예약 기능 예정",
    ],
  },
  {
    name: "비즈니스",
    target: "여러 매장 또는 프랜차이즈 운영자",
    monthly: "별도 문의",
    yearly: "별도 문의",
    features: [
      "대량 콘텐츠 생성",
      "다수 매장 통합 관리",
      "직원 계정 관리",
      "맞춤형 리포트",
      "API 및 외부 서비스 연동",
      "전담 지원",
      "기업 맞춤 기능 개발",
    ],
  },
];

function PricingPage() {
  const [annual, setAnnual] = useState(false);
  return (
    <>
      <section className="bg-gradient-to-b from-brand/5 to-background py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            요금 안내
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-navy sm:text-5xl">
            매장 규모와 필요한 콘텐츠 수에
            <br className="hidden sm:block" />
            맞게 선택하세요
          </h1>
          <p className="mt-4 text-base text-muted-foreground">
            필요한 콘텐츠 수와 매장 운영 방식에 맞는 요금제를 확인해보세요.
          </p>

          <div
            role="group"
            aria-label="결제 주기 선택"
            className="mx-auto mt-8 inline-flex items-center rounded-full border border-border bg-white p-1 shadow-sm"
          >
            {[
              { id: false, label: "월간 결제" },
              { id: true, label: "연간 결제" },
            ].map((opt) => (
              <button
                key={String(opt.id)}
                onClick={() => {
                  setAnnual(opt.id);
                  trackEvent("pricing_toggle_change", { annual: opt.id });
                }}
                aria-pressed={annual === opt.id}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  annual === opt.id
                    ? "bg-brand text-brand-foreground shadow"
                    : "text-navy/70 hover:text-navy"
                }`}
              >
                {opt.label}
                {opt.id && (
                  <span className="ml-2 rounded-full bg-mint/60 px-2 py-0.5 text-[10px] font-bold text-navy">
                    2개월 무료
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`relative flex flex-col rounded-3xl border p-8 shadow-sm ${
                  p.featured
                    ? "border-brand bg-gradient-to-b from-brand/10 to-white ring-2 ring-brand/40"
                    : "border-border bg-white"
                }`}
              >
                {p.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">
                    {p.badge}
                  </span>
                )}
                <h2 className="text-lg font-bold text-navy">{p.name}</h2>
                <p className="mt-1 text-xs text-muted-foreground">{p.target}</p>
                <div className="mt-6">
                  <div className="text-3xl font-bold text-navy">
                    {annual ? p.yearly : p.monthly}
                  </div>
                  {annual && p.yearlyNote && (
                    <div className="mt-1 text-xs font-semibold text-brand">
                      {p.yearlyNote}
                    </div>
                  )}
                </div>
                <ul className="mt-6 flex-1 space-y-2.5 text-sm text-navy/80">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <ContactScrollButton
                    fullWidth
                    variant={p.featured ? "primary" : "outline"}
                    event="pricing_contact_click"
                    ariaLabel={`${p.name} 요금제 문의하기`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PricingComparison />
      <PricingFAQ />
      <ContactSection />
    </>
  );
}

/* ------------------------ Comparison table -------------------------------- */
const compareRows: {
  label: string;
  values: [React.ReactNode, React.ReactNode, React.ReactNode, React.ReactNode];
}[] = [
  { label: "월 콘텐츠 생성 수", values: ["5개", "30개", "100개", "협의"] },
  { label: "블로그 콘텐츠", values: [<Yes />, <Yes />, <Yes />, <Yes />] },
  { label: "SNS 콘텐츠", values: [<Yes />, <Yes />, <Yes />, <Yes />] },
  { label: "쇼츠 대본", values: [<Yes />, <Yes />, <Yes />, <Yes />] },
  { label: "리뷰 분석", values: ["기본", "강점 분석", "고급 분석", "맞춤"] },
  { label: "해시태그 추천", values: ["기본", <Yes />, <Yes />, <Yes />] },
  { label: "브랜드 문체 저장", values: [<No />, <No />, <Yes />, <Yes />] },
  { label: "다중 매장 관리", values: [<No />, <No />, <Yes />, <Yes />] },
  { label: "고객 지원", values: ["-", "이메일", "우선 지원", "전담 지원"] },
  { label: "API 연동", values: [<No />, <No />, <No />, <Yes />] },
];

function Yes() {
  return <Check className="mx-auto h-4 w-4 text-brand" aria-label="지원" />;
}
function No() {
  return <Minus className="mx-auto h-4 w-4 text-muted-foreground" aria-label="미지원" />;
}

function PricingComparison() {
  return (
    <section className="bg-secondary/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            요금제 상세 비교
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            매장에 맞는 요금제를 자세히 비교해보세요.
          </p>
        </div>
        <div className="mt-10 overflow-x-auto rounded-3xl border border-border bg-white shadow-sm">
          <table className="min-w-[720px] w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/60">
                <th className="sticky left-0 z-10 bg-secondary/60 px-5 py-4 text-left font-semibold text-navy">
                  기능
                </th>
                {plans.map((p) => (
                  <th
                    key={p.name}
                    className="px-5 py-4 text-center font-semibold text-navy"
                  >
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compareRows.map((r) => (
                <tr key={r.label} className="border-b border-border last:border-0">
                  <td className="sticky left-0 z-10 bg-white px-5 py-3.5 font-medium text-navy">
                    {r.label}
                  </td>
                  {r.values.map((v, i) => (
                    <td key={i} className="px-5 py-3.5 text-center text-navy/80">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ FAQ -------------------------------------- */
const faqs = [
  {
    q: "무료 체험 후 자동 결제되나요?",
    a: "현재 정책을 준비 중이며, 정식 출시 시 상세 내용을 안내드릴 예정입니다.",
  },
  {
    q: "생성한 콘텐츠는 상업적으로 사용할 수 있나요?",
    a: "AI Smarter에서 생성한 콘텐츠는 매장 홍보 목적으로 자유롭게 사용하실 수 있도록 준비 중입니다. 세부 이용 범위는 정식 출시 시 안내드립니다.",
  },
  {
    q: "요금제는 언제든 변경할 수 있나요?",
    a: "현재 정책을 준비 중이며, 정식 출시 시 상세 내용을 안내드릴 예정입니다.",
  },
  {
    q: "사용하지 않은 콘텐츠 생성 횟수는 이월되나요?",
    a: "현재 정책을 준비 중이며, 정식 출시 시 상세 내용을 안내드릴 예정입니다.",
  },
  {
    q: "여러 매장을 등록할 수 있나요?",
    a: "프로 요금제 이상에서 여러 매장 관리를 지원할 예정입니다. 자세한 내용은 문의해 주세요.",
  },
  {
    q: "세금계산서 발행이 가능한가요?",
    a: "현재 정책을 준비 중이며, 정식 출시 시 상세 내용을 안내드릴 예정입니다.",
  },
  {
    q: "구독을 언제든 해지할 수 있나요?",
    a: "현재 정책을 준비 중이며, 정식 출시 시 상세 내용을 안내드릴 예정입니다.",
  },
];

function PricingFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
            자주 묻는 질문
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            궁금한 점을 먼저 확인해보세요
          </h2>
        </div>
        <div className="mt-10 divide-y divide-border rounded-3xl border border-border bg-white shadow-sm">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  id={`faq-trigger-${i}`}
                  onClick={() => {
                    setOpen(isOpen ? null : i);
                    if (!isOpen) trackEvent("faq_open", { index: i });
                  }}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-navy hover:bg-secondary/40"
                >
                  <span className="text-base font-semibold">{f.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-brand transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    role="region"
                    id={`faq-panel-${i}`}
                    aria-labelledby={`faq-trigger-${i}`}
                    className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground"
                  >
                    {f.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}