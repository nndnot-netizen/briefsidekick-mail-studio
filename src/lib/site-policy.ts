export const SITE_ORIGIN = "https://briefsight.app";
export const PRIVACY_PATH = "/privacy/";
export const GOOGLE_CONNECTIONS_URL = "https://myaccount.google.com/connections";
export const GOOGLE_DATA_POLICY_URL = "https://developers.google.com/terms/api-services-user-data-policy";

type PolicyDetails = {
  operator: string;
  effectiveDate: string;
  privacyEmail: string;
  supportEmail: string;
  deviceRetention: string;
  mailboxRetention: string;
  waitlistRetention: string;
  logsAndBackupsRetention: string;
};

export const policy: PolicyDetails = {
  operator: "",
  effectiveDate: "",
  privacyEmail: "",
  supportEmail: "",
  deviceRetention: "",
  mailboxRetention: "",
  waitlistRetention: "",
  logsAndBackupsRetention: "",
};

// Support can use the same verified inbox as privacy and deletion requests.
export const supportEmail = policy.supportEmail || policy.privacyEmail;
export const policyReady = [
  policy.operator,
  policy.effectiveDate,
  policy.privacyEmail,
  policy.deviceRetention,
  policy.mailboxRetention,
  policy.waitlistRetention,
  policy.logsAndBackupsRetention,
].every((value) => value.trim().length > 0);
