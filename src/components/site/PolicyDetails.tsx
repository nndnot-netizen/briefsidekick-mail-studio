import type { ReactNode } from "react";
import { GOOGLE_DATA_POLICY_URL, policy, policyReady } from "@/lib/site-policy";

export const policyLink = "text-primary underline underline-offset-2";

export function PolicyStatus() {
  if (!policyReady) {
    return <p className="rounded-xl bg-secondary px-4 py-3 text-sm">Draft for the Gmail verification build. Operator, contact, and retention details are pending confirmation.</p>;
  }

  return <p>Operated by {policy.operator}. Effective {policy.effectiveDate}.</p>;
}

export function PolicyHeading({ children }: { children: ReactNode }) {
  return <h2 className="pt-4 text-xl font-semibold tracking-tight">{children}</h2>;
}

export function GoogleLimitedUse() {
  return (
    <p>
      Briefsight’s use and transfer of information received from Google APIs adheres to the{" "}
      <a className={policyLink} href={GOOGLE_DATA_POLICY_URL}>Google API Services User Data Policy</a>, including its Limited Use requirements.
    </p>
  );
}
