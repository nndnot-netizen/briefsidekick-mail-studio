// These settings describe the Gmail verification build. Confirm them against
// the deployed app and gateway before using the site for OAuth submission.
export const site = {
  origin: 'https://briefsight.app',
  operator: '',
  privacyEmail: '',
  effectiveDate: '',
  retention: {
    device: '',
    mailbox: '',
    logsAndBackups: '',
  },
  inAppDisconnectVerified: false,
  inAppAccountDeletionVerified: false,
};
