import { useState } from "react";
import { CheckCircle2, X } from "lucide-react";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  buildMailtoFromGoogleForm,
  inquiryCategories,
  siteConfig,
  trackEvent,
  type GoogleFormValues,
  type InquiryCategory,
} from "@/data/siteConfig";

type GoogleFormModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const emptyForm: GoogleFormValues = {
  category: "",
  businessName: "",
  author: "",
  phone: "",
  authorEmail: "",
  content: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function RequiredMark() {
  return <span className="ml-1 text-[#d93025]">*</span>;
}

function QuestionCard({
  title,
  required,
  description,
  error,
  children,
}: {
  title: string;
  required?: boolean;
  description?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`rounded-lg border bg-white p-6 shadow-sm transition-shadow ${
        error ? "border-[#d93025]" : "border-[#dadce0] hover:shadow-md"
      }`}
    >
      <p className="text-base font-normal text-[#202124]">
        {title}
        {required && <RequiredMark />}
      </p>
      {description && (
        <p className="mt-1 text-xs text-[#5f6368]">{description}</p>
      )}
      <div className="mt-4">{children}</div>
      {error && <p className="mt-2 text-xs text-[#d93025]">{error}</p>}
    </div>
  );
}

function GoogleFormInput({
  value,
  onChange,
  placeholder,
  type = "text",
  hasError,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  hasError?: boolean;
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full border-0 border-b bg-transparent py-2 text-sm text-[#202124] outline-none transition-colors placeholder:text-[#9aa0a6] ${
        hasError
          ? "border-b-2 border-[#d93025]"
          : "border-[#dadce0] focus:border-b-2 focus:border-[#673ab7]"
      }`}
    />
  );
}

function GoogleFormTextarea({
  value,
  onChange,
  placeholder,
  hasError,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  hasError?: boolean;
}) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={4}
      className={`w-full resize-y border-0 border-b bg-transparent py-2 text-sm text-[#202124] outline-none transition-colors placeholder:text-[#9aa0a6] ${
        hasError
          ? "border-b-2 border-[#d93025]"
          : "border-[#dadce0] focus:border-b-2 focus:border-[#673ab7]"
      }`}
    />
  );
}

function SuccessScreen({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col items-center px-6 py-16 text-center">
      <div className="grid h-16 w-16 place-items-center rounded-full bg-[#e6f4ea]">
        <CheckCircle2 className="h-9 w-9 text-[#188038]" aria-hidden="true" />
      </div>
      <h3 className="mt-6 text-2xl font-normal text-[#202124]">
        응답이 기록되었습니다
      </h3>
      <p className="mt-3 max-w-sm text-sm text-[#5f6368]">
        문의 내용이 담당자에게 전달됩니다. 확인 후 순차적으로 연락드리겠습니다.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-8 text-sm font-medium text-[#673ab7] hover:underline"
      >
        다른 응답 제출
      </button>
    </div>
  );
}

export function GoogleFormModal({ open, onOpenChange }: GoogleFormModalProps) {
  const [values, setValues] = useState<GoogleFormValues>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof GoogleFormValues, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const update =
    (field: keyof GoogleFormValues) => (value: string) => {
      setValues((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const validate = () => {
    const next: Partial<Record<keyof GoogleFormValues, string>> = {};
    if (!values.category) next.category = "응답을 선택해 주세요.";
    if (!values.author.trim()) next.author = "응답을 입력해 주세요.";
    if (!values.authorEmail.trim()) {
      next.authorEmail = "응답을 입력해 주세요.";
    } else if (!emailPattern.test(values.authorEmail.trim())) {
      next.authorEmail = "올바른 이메일 형식을 입력해 주세요.";
    }
    if (!values.content.trim()) next.content = "응답을 입력해 주세요.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const reset = () => {
    setValues(emptyForm);
    setErrors({});
    setSubmitted(false);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) reset();
    onOpenChange(nextOpen);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    trackEvent("google_form_submit", { category: values.category });
    window.location.href = buildMailtoFromGoogleForm(values);
    setSubmitted(true);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        className="max-h-[92vh] w-[calc(100%-2rem)] max-w-[640px] gap-0 overflow-hidden border-0 bg-[#f0ebf8] p-0 shadow-xl sm:rounded-lg [&>button]:hidden"
        aria-describedby={undefined}
      >
        <DialogTitle className="sr-only">{siteConfig.serviceName} 문의서</DialogTitle>

        <button
          type="button"
          onClick={() => handleOpenChange(false)}
          className="absolute right-3 top-3 z-10 grid h-8 w-8 cursor-pointer place-items-center rounded-full text-[#5f6368] transition-colors hover:bg-black/5"
          aria-label="닫기"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="max-h-[92vh] overflow-y-auto">
          {!submitted ? (
            <>
              <div className="relative overflow-hidden rounded-t-lg border border-b-0 border-[#dadce0] bg-white">
                <div className="h-2.5 bg-[#673ab7]" />
                <div className="px-6 pb-6 pt-5 sm:px-8">
                  <h2 className="text-[32px] font-normal leading-tight text-[#202124]">
                    {siteConfig.serviceName} 문의서
                  </h2>
                  <p className="mt-3 text-sm text-[#5f6368]">
                    {siteConfig.serviceTagline}
                  </p>
                  <p className="mt-4 text-xs text-[#d93025]">
                    <span className="text-[#d93025]">*</span> 필수 질문
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3 px-3 pb-8 pt-3 sm:px-4" noValidate>
                <QuestionCard
                  title="문의분류"
                  required
                  description="문의 유형을 선택해 주세요."
                  error={errors.category}
                >
                  <fieldset className="space-y-3">
                    <legend className="sr-only">문의분류</legend>
                    {inquiryCategories.map((category) => {
                      const selected = values.category === category;
                      return (
                        <label
                          key={category}
                          className="flex cursor-pointer items-center gap-3 rounded-md px-1 py-1.5 transition-colors hover:bg-[#f8f9fa]"
                        >
                          <span
                            className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 transition-colors ${
                              selected
                                ? "border-[#673ab7]"
                                : "border-[#5f6368]"
                            }`}
                          >
                            {selected && (
                              <span className="h-2.5 w-2.5 rounded-full bg-[#673ab7]" />
                            )}
                          </span>
                          <input
                            type="radio"
                            name="inquiry-category"
                            value={category}
                            checked={selected}
                            onChange={() => {
                              update("category")(category as InquiryCategory);
                            }}
                            className="sr-only"
                          />
                          <span className="text-sm text-[#202124]">{category}</span>
                        </label>
                      );
                    })}
                  </fieldset>
                </QuestionCard>

                <QuestionCard title="상호" description="매장 또는 업체 상호를 입력해 주세요.">
                  <GoogleFormInput
                    value={values.businessName}
                    onChange={update("businessName")}
                    placeholder="내 응답"
                  />
                </QuestionCard>

                <QuestionCard title="작성자" required error={errors.author}>
                  <GoogleFormInput
                    value={values.author}
                    onChange={update("author")}
                    placeholder="내 응답"
                    hasError={!!errors.author}
                  />
                </QuestionCard>

                <QuestionCard title="연락처">
                  <GoogleFormInput
                    value={values.phone}
                    onChange={update("phone")}
                    placeholder="010-0000-0000"
                    type="tel"
                  />
                </QuestionCard>

                <QuestionCard title="이메일" required error={errors.authorEmail}>
                  <GoogleFormInput
                    value={values.authorEmail}
                    onChange={update("authorEmail")}
                    placeholder="you@example.com"
                    type="email"
                    hasError={!!errors.authorEmail}
                  />
                </QuestionCard>

                <QuestionCard title="문의 내용" required error={errors.content}>
                  <GoogleFormTextarea
                    value={values.content}
                    onChange={update("content")}
                    placeholder="문의하실 내용을 자세히 작성해 주세요."
                    hasError={!!errors.content}
                  />
                </QuestionCard>

                <div className="flex items-center justify-between px-2 pt-2">
                  <button
                    type="submit"
                    className="cursor-pointer rounded px-6 py-2.5 text-sm font-medium text-white transition-colors bg-[#673ab7] hover:bg-[#5e35b1]"
                  >
                    제출
                  </button>
                  <button
                    type="button"
                    onClick={reset}
                    className="cursor-pointer text-sm text-[#673ab7] hover:underline"
                  >
                    양식 지우기
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="rounded-lg border border-[#dadce0] bg-white">
              <div className="h-2.5 rounded-t-lg bg-[#673ab7]" />
              <SuccessScreen onReset={reset} />
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
