// Central configuration for AI Smarter marketing site.
// TODO: Replace temporary contact URLs with production values before launch.
export const siteConfig = {
  serviceName: "AI Smarter",
  serviceDescription: "소상공인을 위한 AI 마케팅 콘텐츠 자동화 솔루션",
  serviceTagline: "고객 리뷰를 블로그, SNS, 쇼츠 콘텐츠로 바꾸는 AI 마케팅 솔루션",
  // TODO: replace with real support email before launch
  contactEmail: "support@example.com",
  // TODO: replace with real Google Form URL before launch
  googleFormUrl: "https://forms.google.com/",
  // TODO: replace with real Kakao Open Chat URL before launch
  kakaoOpenChatUrl: "https://open.kakao.com/",
  contactSectionId: "contact",
  responseGuide: "문의 확인 후 영업일 기준으로 순차적으로 답변드립니다.",
  emailSubject: "AI Smarter 서비스 도입 문의",
  emailBody: `안녕하세요.
AI Smarter 서비스 도입에 대해 문의드립니다.

업체명:
업종:
운영 매장 수:
문의 내용:
`,
  businessHours: "평일 오전 10시부터 오후 6시",
  copyright: "© 2026 AI Smarter. All rights reserved.",
};

export const navigation = [
  { label: "서비스 소개", href: "/#features" },
  { label: "가격", href: "/pricing" },
  { label: "활용효과", href: "/benefits" },
  { label: "이용방법", href: "/#how" },
  { label: "자주 묻는 질문", href: "/pricing#faq" },
];

export const footerLinks = [
  { label: "서비스 소개", href: "/#features" },
  { label: "가격", href: "/pricing" },
  { label: "활용효과", href: "/benefits" },
  { label: "이용약관", href: "/#contact" },
  { label: "개인정보처리방침", href: "/#contact" },
  { label: "고객센터", href: "/#contact" },
];

// Lightweight analytics hook — swap for real provider later.
export function trackEvent(event: string, payload?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  // eslint-disable-next-line no-console
  console.debug("[analytics]", event, payload ?? {});
}

export function buildMailto() {
  const subject = encodeURIComponent(siteConfig.emailSubject);
  const body = encodeURIComponent(siteConfig.emailBody);
  return `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`;
}

export type ContactFormValues = {
  title: string;
  content: string;
  businessName: string;
  author: string;
  authorEmail: string;
  phone: string;
};

export const inquiryCategories = [
  "도입문의",
  "가격문의",
  "제휴문의",
  "광고문의",
  "기타",
] as const;

export type InquiryCategory = (typeof inquiryCategories)[number];

export type GoogleFormValues = {
  category: InquiryCategory | "";
  businessName: string;
  author: string;
  phone: string;
  authorEmail: string;
  content: string;
};

// Compose a mailto link to our company inbox from the modal form values.
// The user's mail client opens pre-filled so they can review before actually sending.
export function buildMailtoFromForm(values: ContactFormValues) {
  const subject = encodeURIComponent(values.title || siteConfig.emailSubject);
  const body = encodeURIComponent(
    [
      values.content,
      "",
      "------------------------------",
      `상호: ${values.businessName}`,
      `작성자: ${values.author}`,
      `이메일: ${values.authorEmail}`,
      `연락처: ${values.phone}`,
    ].join("\n"),
  );
  return `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`;
}

export function buildMailtoFromGoogleForm(values: GoogleFormValues) {
  const subject = encodeURIComponent(
    `[${values.category}] ${siteConfig.serviceName} 문의서`,
  );
  const body = encodeURIComponent(
    [
      `문의분류: ${values.category}`,
      "",
      values.content,
      "",
      "------------------------------",
      `상호: ${values.businessName}`,
      `작성자: ${values.author}`,
      `이메일: ${values.authorEmail}`,
      `연락처: ${values.phone}`,
    ].join("\n"),
  );
  return `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`;
}