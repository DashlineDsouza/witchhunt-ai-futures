import { Copy, ExternalLink, Heart, Users } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Modal } from "@/components/ui/Modal";
import type { DonationInfo, EligibilityCriteria, MentorVolunteerInfo } from "@/types";

interface ContributeSectionProps {
  donation: DonationInfo;
  mentor: MentorVolunteerInfo;
}

function EligibilityButton({
  label,
  items,
  dialogTitle,
}: {
  label: string;
  items: EligibilityCriteria[keyof EligibilityCriteria];
  dialogTitle: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="btn-base btn-on-ink text-sm">
        {label}
      </button>
      <Modal open={open} onOpenChange={setOpen} title={dialogTitle}>
        <ul className="grid gap-3">
          {items.map((item) => (
            <li
              key={item}
              className="rounded-xl bg-secondary px-4 py-3 text-sm text-secondary-foreground"
            >
              {item}
            </li>
          ))}
        </ul>
      </Modal>
    </>
  );
}

function CopyField({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-left transition-colors hover:bg-white/10"
      onClick={() => {
        void navigator.clipboard.writeText(value);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1600);
      }}
      aria-label={`Copy ${label}`}
    >
      <span>
        <span className="block text-[0.65rem] font-bold uppercase tracking-[0.14em] text-on-ink-muted">
          {label}
        </span>
        <span className="text-sm font-semibold">{value}</span>
      </span>
      <span className="inline-flex items-center gap-1 text-xs text-on-ink-muted">
        <Copy className="size-3.5" aria-hidden="true" />
        {copied ? "Copied" : "Copy"}
      </span>
    </button>
  );
}

export function ContributeSection({ donation, mentor }: ContributeSectionProps) {
  return (
    <section id="contribute" className="section-pad surface-ink">
      <div className="shell">
        <SectionHeading
          tone="ink"
          eyebrow="Get Involved"
          title="Fuel the Movement"
          subtitle="Contribute as a donor, mentor, or volunteer — every role moves the mission forward."
        />

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="card-glass p-6 md:p-8">
            <div className="flex items-center gap-3">
              <span
                className="grid size-11 place-items-center rounded-xl text-primary-foreground"
                style={{ background: "var(--gradient-brand)" }}
              >
                <Heart className="size-5" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-extrabold">Donate</h3>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="text-center">
                {donation.razorpayQr ? (
                  <img
                    src={donation.razorpayQr}
                    alt="Razorpay QR code"
                    loading="lazy"
                    className="mx-auto aspect-square w-full max-w-44 rounded-2xl bg-white object-contain p-2"
                  />
                ) : (
                  <div
                    className="mx-auto grid aspect-square w-full max-w-44 place-items-center rounded-2xl border border-dashed border-white/25 text-xs text-on-ink-muted"
                    aria-hidden="true"
                  >
                    Razorpay QR
                  </div>
                )}
                <a
                  href={donation.razorpayUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn-base btn-brand mt-4 w-full text-sm"
                >
                  Donate via Razorpay
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
                {donation.razorpayNote ? (
                  <p className="mt-2 text-xs text-on-ink-muted">{donation.razorpayNote}</p>
                ) : null}
              </div>
              <div className="text-center">
                {donation.upiQr ? (
                  <img
                    src={donation.upiQr}
                    alt="UPI QR code"
                    loading="lazy"
                    className="mx-auto aspect-square w-full max-w-44 rounded-2xl bg-white object-contain p-2"
                  />
                ) : (
                  <div
                    className="mx-auto grid aspect-square w-full max-w-44 place-items-center rounded-2xl border border-dashed border-white/25 text-xs text-on-ink-muted"
                    aria-hidden="true"
                  >
                    UPI QR
                  </div>
                )}
                <p className="mt-4 text-xs text-on-ink-muted">Scan with any UPI app</p>
              </div>
            </div>

            {donation.accountNumber ? (
              <div className="mt-6 grid gap-2.5">
                <p className="eyebrow text-brand-pink">Bank Transfer</p>
                {donation.bankAccountName ? (
                  <CopyField label="Account Name" value={donation.bankAccountName} />
                ) : null}
                <CopyField label="Account Number" value={donation.accountNumber} />
                {donation.ifscCode ? <CopyField label="IFSC" value={donation.ifscCode} /> : null}
                {donation.accountType ? (
                  <p className="text-xs text-on-ink-muted">
                    {donation.accountType}.{" "}
                    {donation.forexContact ? (
                      <>
                        Foreign contributions:{" "}
                        <a href={`mailto:${donation.forexContact}`} className="underline">
                          {donation.forexContact}
                        </a>
                      </>
                    ) : null}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="card-glass flex flex-col p-6 md:p-8">
            <div className="flex items-center gap-3">
              <span
                className="grid size-11 place-items-center rounded-xl text-primary-foreground"
                style={{ background: "var(--gradient-brand)" }}
              >
                <Users className="size-5" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-extrabold">Mentor & Volunteer</h3>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-on-ink-muted">{mentor.intro}</p>
            <div className="mt-auto pt-6">
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={mentor.registerUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn-base btn-brand text-sm"
                >
                  Register interest
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
                <EligibilityButton
                  label="Volunteer eligibility"
                  dialogTitle="Volunteer Eligibility"
                  items={mentor.eligibility.volunteer}
                />
                <EligibilityButton
                  label="Mentor eligibility"
                  dialogTitle="Mentor Eligibility"
                  items={mentor.eligibility.mentor}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
