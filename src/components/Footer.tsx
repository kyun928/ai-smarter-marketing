import { Sparkles } from "lucide-react";
import { footerLinks, siteConfig } from "@/data/siteConfig";

export function Footer() {
  return (
    <footer className="border-t border-border bg-navy text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10">
              <Sparkles className="h-5 w-5 text-mint" aria-hidden="true" />
            </span>
            <span className="text-lg font-bold text-white">
              <span className="text-mint">AI</span> Smarter
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
            {siteConfig.serviceDescription}
          </p>
          <p className="mt-6 text-xs text-white/50">
            {/* TODO: 임시 회사 정보 — 실제 사업자 정보로 교체 필요 */}
            (주) 임시 회사명 · 대표 홍길동 · 사업자등록번호 000-00-00000
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">바로가기</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {footerLinks.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="text-white/70 transition-colors hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">고객 지원</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              이메일:{" "}
              <a
                className="text-white hover:text-mint"
                href={`mailto:${siteConfig.contactEmail}`}
              >
                {siteConfig.contactEmail}
              </a>
            </li>
            <li>운영시간: {siteConfig.businessHours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-5 text-xs text-white/50 sm:px-6 lg:px-8">
          {siteConfig.copyright}
        </div>
      </div>
    </footer>
  );
}