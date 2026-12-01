"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleCheck, LoaderCircle, Send } from "lucide-react";
import {
  budgetRanges,
  contactSchema,
  projectTypes,
  type ContactInput,
} from "@/lib/validation/contact";
import { cn } from "@/lib/utils/cn";

type Status = "idle" | "sending" | "success" | "error";

const TYPE_LABELS: Record<ContactInput["projectType"], string> = {
  collaboration: "Collaboration",
  freelance: "Freelance project",
  "full-time": "Full-time role",
  other: "Something else",
};

const BUDGET_LABELS: Record<(typeof budgetRanges)[number], string> = {
  "": "No preference",
  "<1k": "Under $1k",
  "1-3k": "$1k — $3k",
  "3-5k": "$3k — $5k",
  "5k+": "$5k+",
};

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { projectType: "collaboration", budget: "", website: "" },
  });

  const onSubmit = async (values: ContactInput) => {
    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as { message?: string };
      if (!res.ok) {
        throw new Error(data.message ?? "Something went wrong — please try again.");
      }
      setStatus("success");
      reset();
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Network error — please try again."
      );
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-400/25 bg-emerald-400/5 p-10 text-center">
        <CircleCheck className="mx-auto size-10 text-emerald-400" />
        <p className="mt-5 font-serif text-2xl italic text-zinc-100">
          Message received.
        </p>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
          Thanks for reaching out — I&apos;ll get back to you as soon as I
          can.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-zinc-200 transition-colors hover:border-electric"
        >
          Send another message
        </button>
      </div>
    );
  }

  const fieldClass =
    "w-full rounded-lg border border-white/10 bg-graphite-2/70 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-electric focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-white/10 bg-graphite-2/50 p-6 lg:p-8"
    >
      {/* honeypot — hidden from real users */}
      <input
        {...register("website")}
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="kicker mb-2 block text-zinc-500">
            Name
          </label>
          <input
            id="name"
            {...register("name")}
            placeholder="Your name"
            className={cn(fieldClass, errors.name && "border-red-400/60")}
          />
          {errors.name ? (
            <p className="mt-1.5 text-xs text-red-300">{errors.name.message}</p>
          ) : null}
        </div>
        <div>
          <label htmlFor="email" className="kicker mb-2 block text-zinc-500">
            Email
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            placeholder="you@example.com"
            className={cn(fieldClass, errors.email && "border-red-400/60")}
          />
          {errors.email ? (
            <p className="mt-1.5 text-xs text-red-300">{errors.email.message}</p>
          ) : null}
        </div>
        <div>
          <label
            htmlFor="projectType"
            className="kicker mb-2 block text-zinc-500"
          >
            Project type
          </label>
          <select
            id="projectType"
            {...register("projectType")}
            className={fieldClass}
          >
            {projectTypes.map((t) => (
              <option key={t} value={t}>
                {TYPE_LABELS[t]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="budget" className="kicker mb-2 block text-zinc-500">
            Budget <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <select
            id="budget"
            {...register("budget")}
            className={fieldClass}
          >
            {budgetRanges.map((b) => (
              <option key={b} value={b}>
                {BUDGET_LABELS[b]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="kicker mb-2 block text-zinc-500">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          {...register("message")}
          placeholder="What are we building? Timeline, links, context — anything helps."
          className={cn(fieldClass, "resize-none", errors.message && "border-red-400/60")}
        />
        {errors.message ? (
          <p className="mt-1.5 text-xs text-red-300">{errors.message.message}</p>
        ) : null}
      </div>

      {status === "error" && serverError ? (
        <p
          role="alert"
          className="mt-4 rounded-lg border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200"
        >
          {serverError}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "sending"}
        data-cursor
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-electric px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-violet disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? (
          <>
            <LoaderCircle className="size-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            Send message <Send className="size-4" />
          </>
        )}
      </button>
    </form>
  );
}
