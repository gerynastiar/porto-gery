"use client";

import { useActionState } from "react";
import { AtSign, MapPin, MessageSquare, Send } from "lucide-react";
import { site, activeSocials } from "@/content/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Prompt } from "@/components/ui/prompt";

type FormState = {
  status: "idle" | "sending" | "success" | "error";
  message?: string;
};

const INITIAL: FormState = { status: "idle" };

async function submitContact(_prev: FormState, fd: FormData): Promise<FormState> {
  // Replace with actual API call / email service integration
  await new Promise((r) => setTimeout(r, 900));
  const name = fd.get("name");
  const email = fd.get("email");
  const body = fd.get("message");
  if (!name || !email || !body) {
    return { status: "error", message: "All fields are required." };
  }
  return { status: "success" };
}

export function ContactSection() {
  const [state, action, pending] = useActionState(submitContact, INITIAL);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="px-frame border-t border-line py-10 md:py-14"
    >
      <SectionHeading
        id="contact-heading"
        title="Get in touch"
        intro="Open to interesting projects, full-time roles, or a quick chat. The fastest way is email."
        path="~/contact"
        command="send --message"
      />

      <div className="mt-12 grid gap-12 md:grid-cols-12">
        {/* Info pane */}
        <Reveal className="md:col-span-4 space-y-7">
          {/* Prompt identity block */}
          <div className="rounded-xl border border-line bg-muted p-5 font-mono text-[13px]">
            <Prompt path="~/contact" command="info" className="mb-4" />
            <ul className="space-y-2.5 text-fg-2">
              {site.email ? (
                <li className="flex items-center gap-3">
                  <AtSign size={13} strokeWidth={1.75} className="shrink-0 text-accent-ink" aria-hidden />
                  <a href={`mailto:${site.email}`} className="link-underline hover:text-fg">{site.email}</a>
                </li>
              ) : null}
              {site.location ? (
                <li className="flex items-center gap-3">
                  <MapPin size={13} strokeWidth={1.75} className="shrink-0 text-accent-ink" aria-hidden />
                  <span>{site.location}</span>
                </li>
              ) : null}
              {site.availability.open ? (
                <li className="flex items-center gap-3">
                  <MessageSquare size={13} strokeWidth={1.75} className="shrink-0 text-signal" aria-hidden />
                  <span className="text-signal">{site.availability.label}</span>
                </li>
              ) : null}
            </ul>
          </div>

          {/* Socials */}
          {activeSocials.length > 0 ? (
            <div>
              <h3 className="label mb-3">Elsewhere</h3>
              <ul className="space-y-2">
                {activeSocials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2.5 font-mono text-[13px] text-fg-2 transition-colors hover:text-fg"
                    >
                      <span className="truncate">{s.handle || s.label}</span>
                      <span className="label shrink-0">{s.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Reveal>

        {/* Form pane */}
        <Reveal delay={0.06} className="md:col-span-7 md:col-start-6">
          {state.status === "success" ? (
            <div className="flex flex-col items-start gap-4 rounded-xl border border-signal/30 bg-signal-soft p-6">
              <Prompt path="~/contact" command="send --done" />
              <p className="text-[14px] text-fg-2">
                Message received — I&rsquo;ll get back to you as soon as I can.
              </p>
            </div>
          ) : (
            <form action={action} className="space-y-4" noValidate>
              <fieldset disabled={pending} className="space-y-4 disabled:opacity-60">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field id="name" label="Name" type="text" placeholder="Ada Lovelace" required />
                  <Field id="email" label="Email" type="email" placeholder="ada@example.com" required />
                </div>
                <div>
                  <label htmlFor="message" className="label mb-2 block">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about your project…"
                    required
                    className="w-full resize-none rounded-xl border border-line bg-muted p-4 font-sans text-[14px] text-fg placeholder:text-fg-3 transition-[border-color] hover:border-line-strong focus:border-accent-ink focus:outline-none"
                  />
                </div>
              </fieldset>

              {state.status === "error" && state.message ? (
                <p role="alert" className="font-mono text-[12.5px] text-red-400">
                  {state.message}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={pending}
                className="inline-flex items-center gap-2 rounded-lg border border-accent-ink bg-accent-ink px-5 py-2.5 font-mono text-[13.5px] text-white shadow transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send size={14} strokeWidth={1.75} aria-hidden />
                {pending ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  type,
  placeholder,
  required,
}: {
  id: string;
  label: string;
  type: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="label mb-2 block">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        required={required}
        className="h-11 w-full rounded-xl border border-line bg-muted px-4 font-sans text-[14px] text-fg placeholder:text-fg-3 transition-[border-color] hover:border-line-strong focus:border-accent-ink focus:outline-none"
      />
    </div>
  );
}
