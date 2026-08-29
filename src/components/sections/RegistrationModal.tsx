import { useState, type FormEvent } from "react";
import { Modal } from "@/components/ui/Modal";
import { registrationService } from "@/services/hackathonService";
import type { RegistrationConfig } from "@/types";

interface RegistrationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  config: RegistrationConfig;
}

const inputClass =
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground";

export function RegistrationModal({ open, onOpenChange, config }: RegistrationModalProps) {
  const isOpen = config.state === "open" && Boolean(config.submitUrl);
  const [hopeCitizen, setHopeCitizen] = useState<"Yes" | "No">("No");
  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setSubmitting(true);
    setMessage(null);
    const result = await registrationService.submit(
      {
        name: String(form.get("name") ?? ""),
        email: String(form.get("email") ?? ""),
        hopeCitizen,
        batchNumber: String(form.get("batchNumber") ?? "") || undefined,
        teamMembers: String(form.get("teamMembers") ?? "") || undefined,
      },
      config,
    );
    setSubmitting(false);
    setMessage(result.message);
    if (result.ok) event.currentTarget.reset();
  }

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={config.ctaLabel}
      description={config.teamRule}
    >
      {isOpen ? (
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div>
            <label htmlFor="reg-name" className="mb-1.5 block text-sm font-bold">
              Full name
            </label>
            <input id="reg-name" name="name" required className={inputClass} />
          </div>
          <div>
            <label htmlFor="reg-email" className="mb-1.5 block text-sm font-bold">
              Email
            </label>
            <input id="reg-email" name="email" type="email" required className={inputClass} />
          </div>
          <div>
            <label htmlFor="reg-hopecitizen" className="mb-1.5 block text-sm font-bold">
              Are you a HopeCitizen?
            </label>
            <select
              id="reg-hopecitizen"
              value={hopeCitizen}
              onChange={(event) => setHopeCitizen(event.target.value as "Yes" | "No")}
              className={inputClass}
            >
              <option value="No">No</option>
              <option value="Yes">Yes</option>
            </select>
          </div>
          {hopeCitizen === "Yes" ? (
            <div>
              <label htmlFor="reg-batch" className="mb-1.5 block text-sm font-bold">
                Batch number
              </label>
              <input id="reg-batch" name="batchNumber" required className={inputClass} />
            </div>
          ) : null}
          <div>
            <label htmlFor="reg-team" className="mb-1.5 block text-sm font-bold">
              Team members (comma separated, optional)
            </label>
            <textarea id="reg-team" name="teamMembers" rows={3} className={inputClass} />
          </div>
          <button type="submit" disabled={submitting} className="btn-base btn-brand">
            {submitting ? "Submitting…" : "Submit registration"}
          </button>
        </form>
      ) : (
        <p className="text-sm leading-relaxed text-muted-foreground">{config.closedMessage}</p>
      )}
      {message ? (
        <p role="status" className="mt-4 rounded-xl bg-secondary px-4 py-3 text-sm font-semibold text-secondary-foreground">
          {message}
        </p>
      ) : null}
    </Modal>
  );
}
