"use client";

import { ChangeEvent, FormEvent, useDeferredValue, useState } from "react";
import { X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { business } from "@/lib/business";

const SERVICE_OPTIONS = [
  "Domestic",
  "Commercial",
  "House / Office Rewire",
  "EICR / Landlord EICR",
  "Consumer Unit",
  "EV Charger Installation",
  "Indoor / Outdoor Lighting",
  "Soffit Lighting",
  "Sockets / Switches",
  "Small Electrical Job",
];

const MAX_FILES = 5;
const MAX_TOTAL_SIZE = 4 * 1024 * 1024;

type SubmissionState = {
  message: string;
  type: "idle" | "success" | "error";
};

function formatFileSize(size: number) {
  if (size < 1024 * 1024) {
    return `${Math.round(size / 102.4) / 10} KB`;
  }

  return `${Math.round((size / (1024 * 1024)) * 10) / 10} MB`;
}

export function ContactForm() {
  const [selectedService, setSelectedService] = useState(SERVICE_OPTIONS[0]);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const deferredFiles = useDeferredValue(selectedFiles);
  const [submissionState, setSubmissionState] = useState<SubmissionState>({
    message: "",
    type: "idle",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalSelectedBytes = deferredFiles.reduce(
    (total, file) => total + file.size,
    0,
  );

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const newFiles = Array.from(event.currentTarget.files ?? []);
    const updatedFiles = [...selectedFiles, ...newFiles];

    if (updatedFiles.length > MAX_FILES) {
      event.currentTarget.value = "";
      setSelectedFiles([]);
      setSubmissionState({
        message: `Please attach up to ${MAX_FILES} files.`,
        type: "error",
      });
      return;
    }

    const totalSize = updatedFiles.reduce((total, file) => total + file.size, 0);

    if (totalSize > MAX_TOTAL_SIZE) {
      event.currentTarget.value = "";
      setSubmissionState({
        message: "Attachments must total 4MB or less. Please remove a file or choose smaller images or videos.",
        type: "error",
      });
      return;
    }

    const invalidFile = updatedFiles.find(
      (file) =>
        !file.type.startsWith("image/") && !file.type.startsWith("video/"),
    );

    if (invalidFile) {
      event.currentTarget.value = "";
      setSelectedFiles([]);
      setSubmissionState({
        message: "Please upload image or video files only.",
        type: "error",
      });
      return;
    }

    setSelectedFiles(updatedFiles);

    // Reset native input value so selecting the same file triggers change again
    event.currentTarget.value = "";

    if (submissionState.type === "error") {
      setSubmissionState({ message: "", type: "idle" });
    }
  }

  function handleRemoveFile(indexToRemove: number) {
    setSelectedFiles((prev) => prev.filter((_, index) => index !== indexToRemove));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmissionState({ message: "", type: "idle" });

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.set("service", selectedService);

    // Manually serialize files from the React state instead of the native input
    formData.delete("attachments");
    selectedFiles.forEach((file) => {
      formData.append("attachments", file);
    });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json().catch(() => null)) as
        | { error?: string; message?: string }
        | null;

      if (!response.ok) {
        throw new Error(
          data?.error ?? "The enquiry could not be sent right now.",
        );
      }

      form.reset();
      setSelectedService(SERVICE_OPTIONS[0]);
      setSelectedFiles([]);
      setSubmissionState({
        message:
          data?.message ??
          "Thanks. Your enquiry has been sent to Liam successfully.",
        type: "success",
      });
    } catch (error) {
      setSubmissionState({
        message:
          error instanceof Error
            ? error.message
            : "The enquiry could not be sent right now.",
        type: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-white/80">Name *</Label>
          <Input
            id="name"
            name="name"
            required
            minLength={2}
            autoComplete="name"
            placeholder="Your name"
            className="h-11 rounded-2xl border-white/12 bg-white/8 text-white placeholder:text-white/40"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-white/80">Email *</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            className="h-11 rounded-2xl border-white/12 bg-white/8 text-white placeholder:text-white/40"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone" className="text-white/80">Phone</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="Best number to call back"
            className="h-11 rounded-2xl border-white/12 bg-white/8 text-white placeholder:text-white/40"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="area" className="text-white/80">Postcode / area</Label>
          <Input
            id="area"
            name="area"
            placeholder="Where is the job?"
            className="h-11 rounded-2xl border-white/12 bg-white/8 text-white placeholder:text-white/40"
          />
        </div>
      </div>

      <div className="space-y-3">
        <Label className="text-white/80">What do you need help with?</Label>
        <input type="hidden" name="service" value={selectedService} />
        <div className="flex flex-wrap gap-2">
          {SERVICE_OPTIONS.map((service) => (
            <button
              key={service}
              type="button"
              aria-pressed={selectedService === service}
              onClick={() => setSelectedService(service)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                selectedService === service
                  ? "border-[#ffd33d] bg-[#ffd33d] text-[#0c1a4b]"
                  : "border-white/12 bg-white/8 text-white/70 hover:bg-white/12",
              )}
            >
              {service}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message" className="text-white/80">Project details *</Label>
        <Textarea
          id="message"
          name="message"
          required
          minLength={20}
          rows={5}
          placeholder="Tell Liam what the issue is, what you want installed, and anything useful he should know before replying."
          className="rounded-[1.5rem] border-white/12 bg-white/8 px-4 py-3 text-white placeholder:text-white/40"
        />
      </div>

      <div className="hidden">
        <Label htmlFor="website">Website</Label>
        <Input
          id="website"
          name="website"
          autoComplete="off"
          tabIndex={-1}
        />
      </div>

      <div className="rounded-[1.5rem] border border-dashed border-white/18 bg-white/5 p-4">
        <div className="space-y-2">
          <Label htmlFor="attachments" className="text-white/80">Attach images or videos</Label>
          <Input
            id="attachments"
            name="attachments"
            type="file"
            multiple
            accept="image/*,video/*"
            onChange={handleFileChange}
            className="h-auto cursor-pointer rounded-2xl border-white/12 bg-white/8 px-3 py-2.5 text-white file:mr-3 file:inline-flex file:h-9 file:items-center file:justify-center file:rounded-full file:border-0 file:bg-[#ffd33d] file:px-4 file:py-0 file:text-sm file:font-medium file:leading-none file:text-[#0c1a4b]"
          />
          <p className="text-sm leading-6 text-white/55">
            Up to {MAX_FILES} files, 4MB total. Images and short video clips
            are accepted.
          </p>
        </div>

        {deferredFiles.length > 0 && (
          <div className="mt-3 space-y-2">
            <p className="text-sm font-medium text-white">
              {deferredFiles.length} file{deferredFiles.length > 1 ? "s" : ""}{" "}
              selected
              <span className="ml-2 text-white/55">
                {formatFileSize(totalSelectedBytes)} total
              </span>
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {deferredFiles.map((file, index) => (
                <div
                  key={`${file.name}-${file.lastModified}`}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/8 px-3.5 py-2.5 text-sm"
                >
                  <div className="min-w-0 flex-1 pr-2">
                    <p className="truncate font-medium text-white">
                      {file.name}
                    </p>
                    <p className="mt-0.5 text-xs text-white/55">
                      {formatFileSize(file.size)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveFile(index)}
                    className="text-white/40 hover:text-red-400 transition-colors p-1"
                    aria-label={`Remove ${file.name}`}
                  >
                    <X className="size-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {submissionState.type !== "idle" && (
        <div
          role="status"
          className={cn(
            "rounded-[1.2rem] border px-4 py-3 text-sm leading-7",
            submissionState.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-red-200 bg-red-50 text-red-700",
          )}
        >
          {submissionState.message}
          {submissionState.type === "error" && <p className="mt-2">You can also <a href={business.phoneHref} className="font-semibold underline">call Liam on {business.phone}</a> or <a href={business.emailHref} className="font-semibold underline">email him directly</a>.</p>}
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="h-11 rounded-full bg-[#ffd33d] px-6 text-[#0c1a4b] hover:bg-[#ffd33d]/90"
      >
        {isSubmitting ? "Sending enquiry..." : "Send enquiry to Liam"}
      </Button>
      <p className="text-xs leading-6 text-white/70">Your details are used to respond to your enquiry. Read our <Link href="/privacy" className="underline hover:text-[#ffd33d]">privacy policy</Link>.</p>
    </form>
  );
}
