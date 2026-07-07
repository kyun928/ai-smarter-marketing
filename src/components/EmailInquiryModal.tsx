import { useState } from "react";
import { Send } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  buildMailtoFromForm,
  siteConfig,
  trackEvent,
  type ContactFormValues,
} from "@/data/siteConfig";

type EmailInquiryModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const emptyForm: ContactFormValues = {
  title: "",
  content: "",
  businessName: "",
  author: "",
  authorEmail: "",
  phone: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function EmailInquiryModal({ open, onOpenChange }: EmailInquiryModalProps) {
  const [values, setValues] = useState<ContactFormValues>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});

  const update =
    (field: keyof ContactFormValues) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((prev) => ({ ...prev, [field]: e.target.value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const validate = () => {
    const next: Partial<Record<keyof ContactFormValues, string>> = {};
    if (!values.title.trim()) next.title = "제목을 입력해 주세요.";
    if (!values.content.trim()) next.content = "문의 내용을 입력해 주세요.";
    if (!values.author.trim()) next.author = "작성자를 입력해 주세요.";
    if (!values.authorEmail.trim()) {
      next.authorEmail = "이메일을 입력해 주세요.";
    } else if (!emailPattern.test(values.authorEmail.trim())) {
      next.authorEmail = "올바른 이메일 형식을 입력해 주세요.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    trackEvent("email_inquiry_submit");
    window.location.href = buildMailtoFromForm(values);
    onOpenChange(false);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setValues(emptyForm);
      setErrors({});
    }
    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>이메일로 문의하기</DialogTitle>
          <DialogDescription>
            아래 내용을 작성한 뒤 전송하면 {siteConfig.serviceName} 담당자 이메일로 문의가
            전달됩니다.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
          <div className="grid gap-1.5">
            <Label htmlFor="inquiry-title">
              제목 <span className="text-destructive">*</span>
            </Label>
            <Input
              id="inquiry-title"
              value={values.title}
              onChange={update("title")}
              placeholder="예) AI Smarter 서비스 도입 문의"
              aria-invalid={!!errors.title}
            />
            {errors.title && <p className="text-xs text-destructive">{errors.title}</p>}
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="inquiry-content">
              내용 <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="inquiry-content"
              value={values.content}
              onChange={update("content")}
              placeholder="문의하실 내용을 자세히 작성해 주세요."
              className="min-h-[120px]"
              aria-invalid={!!errors.content}
            />
            {errors.content && <p className="text-xs text-destructive">{errors.content}</p>}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <Label htmlFor="inquiry-business-name">상호</Label>
              <Input
                id="inquiry-business-name"
                value={values.businessName}
                onChange={update("businessName")}
                placeholder="매장 또는 업체 상호"
              />
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="inquiry-author">
                작성자 <span className="text-destructive">*</span>
              </Label>
              <Input
                id="inquiry-author"
                value={values.author}
                onChange={update("author")}
                placeholder="이름"
                aria-invalid={!!errors.author}
              />
              {errors.author && <p className="text-xs text-destructive">{errors.author}</p>}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <Label htmlFor="inquiry-phone">연락처</Label>
              <Input
                id="inquiry-phone"
                type="tel"
                value={values.phone}
                onChange={update("phone")}
                placeholder="010-0000-0000"
              />
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="inquiry-email">
                작성자 이메일 <span className="text-destructive">*</span>
              </Label>
              <Input
                id="inquiry-email"
                type="email"
                value={values.authorEmail}
                onChange={update("authorEmail")}
                placeholder="you@example.com"
                aria-invalid={!!errors.authorEmail}
              />
              {errors.authorEmail && (
                <p className="text-xs text-destructive">{errors.authorEmail}</p>
              )}
            </div>
          </div>

          <DialogFooter className="mt-2 gap-2">
            <Button type="button" variant="outline" onClick={() => handleOpenChange(false)}>
              취소
            </Button>
            <Button type="submit">
              <Send className="h-4 w-4" aria-hidden="true" />
              이메일로 전송
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
