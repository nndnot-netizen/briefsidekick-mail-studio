import { site } from './config.mjs';

export const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

const googleConnections = 'https://myaccount.google.com/connections';
const googlePolicy = 'https://developers.google.com/terms/api-services-user-data-policy';
const contact = site.privacyEmail
  ? `<a href="mailto:${escape(site.privacyEmail)}">${escape(site.privacyEmail)}</a>`
  : 'the support email shown on the Briefsight Google consent screen';

const retention = [
  ['Device cache', site.retention.device],
  ['Mailbox records', site.retention.mailbox],
  ['Logs and backups', site.retention.logsAndBackups],
].filter(([, value]) => value).map(([label, value]) =>
  `<li><strong>${label}.</strong> ${escape(value)}</li>`).join('');

const preview = [
  site.operator, site.privacyEmail, site.effectiveDate, ...Object.values(site.retention),
].some((value) => !value.trim());

const policyNotice = preview
  ? '<p class="note">Draft for the Gmail verification build. Policy details are being confirmed before submission.</p>'
  : '';

const policyDetails = [
  site.operator && `Operated by ${escape(site.operator)}.`,
  site.effectiveDate && `Effective ${escape(site.effectiveDate)}.`,
].filter(Boolean).join(' ');

const revoke = `Open <a href="${googleConnections}">Google Account connections</a>, select the Briefsight connection for access to your Google Account, and choose <strong>Remove access</strong>.`;

const disconnect = site.inAppDisconnectVerified
  ? '<p>In the app, open your Gmail account screen, choose <strong>Disconnect Gmail</strong>, and confirm. This revokes access, removes the Briefsight mailbox index and alert registration, and clears Briefsight’s mailbox cache and drafts on that device.</p>'
  : '';

const accountDeletion = site.inAppAccountDeletionVerified
  ? '<p>Open the Gmail account screen and select <strong>Delete Briefsight account</strong>. Verify your password and confirm the request.</p>'
  : '';

const requestDeletion = `For data or account deletion, contact ${contact} from the address associated with your Briefsight account. Specify whether you want to remove your connected Gmail data or delete the entire Briefsight account. Never include passwords, verification codes, or email contents in your request.`;

export const pages = {
  '/': {
    title: 'Briefsight — Your inbox. In perspective.',
    description: 'Briefsight is a mobile app for reviewing Gmail, following email conversations, and preparing drafts with read-only Gmail access.',
    home: true,
    content: `
      <section class="hero">
        <div>
          <p class="eyebrow">A mobile app for Gmail</p>
          <h1>Your inbox. <span>In perspective.</span></h1>
          <p class="lead">Find the emails that need your attention, follow conversations by person, and prepare replies to review yourself.</p>
          <div class="actions">
            <a class="button" href="#features">See how it works</a>
            <a href="/privacy/">Privacy Policy</a>
          </div>
        </div>
        <figure class="device">
          <div class="screen">
            <p class="eyebrow">Generate</p>
            <h2>Your briefing</h2>
            <ul>
              <li><strong>Sign the studio agreement</strong><small>Due Friday</small></li>
              <li><strong>Review the Q3 deck</strong><small>Reply to Maya before Tuesday</small></li>
              <li><strong>Flight time changed</strong><small>New departure at 9:40 a.m.</small></li>
            </ul>
          </div>
          <figcaption>Illustrative briefing with sample email.</figcaption>
        </figure>
      </section>
      <section id="features" aria-labelledby="features-heading">
        <h2 id="features-heading">From inbox to next action</h2>
        <div class="features">
          <article class="feature"><h3>Generate</h3><p>Review email updates and deadlines in a briefing you request.</p></article>
          <article class="feature"><h3>Inbox and Chat</h3><p>Open Gmail messages and attachments, search your synced mail, and follow correspondence grouped by person.</p></article>
          <article class="feature"><h3>Write</h3><p>Prepare a draft, get a thread summary, or draft a reply using the email you choose as context.</p></article>
        </div>
      </section>
      <section class="band">
        <h2>Read-only Gmail access</h2>
        <p>Briefsight reads the Gmail data needed for these features after you connect your account. Briefsight does not change your Gmail messages or send mail on your behalf. Learn how the app handles your data and how to revoke access.</p>
        <div class="actions"><a href="/google-data-use/">Google Data Use</a><a href="/data-management/">Manage your data</a></div>
      </section>`,
  },
  '/privacy/': {
    title: 'Privacy Policy',
    description: 'How Briefsight accesses, uses, stores, and shares information, including Gmail data.',
    content: `
      ${policyNotice}
      ${policyDetails ? `<p>${policyDetails}</p>` : ''}
      <p>This policy covers the Briefsight website and mobile app. The app uses the information below to provide your account, connected mailbox features, and support.</p>
      <h2>Information we access and use</h2>
      <ul>
        <li><strong>Briefsight account.</strong> We use Supabase Auth to handle sign-in. We use your sign-in email, account identifier, and linked mailbox records to authenticate you and associate your data with your account.</li>
        <li><strong>Gmail account.</strong> With your permission, we read your Gmail address and account identifier, message and thread IDs, labels, timestamps, subject lines, and sender and recipient information. These power inbox sync, search, and conversations. We access previews, message text, and attachment information to display your mail and provide the features you use. Attachment files can be retrieved when you open them.</li>
        <li><strong>Drafts and briefings.</strong> The app uses instructions you enter and relevant mail context to prepare the drafts, summaries, or briefings you request. Briefsight does not send mail, update messages, or delete messages in Gmail.</li>
        <li><strong>Optional alerts.</strong> When you enable Gmail notifications, we use a push token, mailbox routing details, and Gmail sync state to deliver new-mail alerts.</li>
      </ul>
      <h2>Where information is processed and stored</h2>
      <ul>
        <li><strong>Your device.</strong> Briefsight uses encrypted SQLite on your device for mailbox snapshots, indexed mail, and local drafts. Opening or sharing an attachment can create a temporary app cache file. A copy shared into another app is controlled by the receiving app.</li>
        <li><strong>Google Cloud and Supabase.</strong> The Cloud Run gateway connects to Gmail and processes requests. Supabase stores Briefsight account and connected mailbox records, encrypted Gmail refresh credentials, sync and watch state, optional notification registrations, and an index of message metadata and conversation relationships. The index is used for sync, Inbox, and Chat. Full email bodies and attachment files are retrieved through the gateway when needed and are not part of the persistent mailbox index.</li>
        <li><strong>Notification delivery.</strong> Google Cloud Pub/Sub routes mailbox change events. When Android notifications are enabled, Expo Push and Firebase Cloud Messaging receive the push token, generic alert text, and mailbox and message identifiers used to route the tap. The alert omits the subject and body.</li>
        <li><strong>Operations and support.</strong> Hosting services may process IP addresses and request details for service delivery and security. If you contact support, we receive the contact information and details you choose to send.</li>
      </ul>
      <h2>Cloud AI</h2>
      <p>In the Gmail verification build described here, cloud AI processing of real Gmail content is disabled. The Cloud Run gateway processes Gmail data to operate your mailbox features.</p>
      <h2>Retention and deletion</h2>
      <p>Mailbox credentials and the server index support your connection and sync. Revoking Google access stops future retrieval. To remove data already held by Briefsight, use the steps on our <a href="/data-management/">Data Management</a> page.</p>
      ${retention ? `<ul>${retention}</ul>` : ''}
      <h2>Google Limited Use</h2>
      <p>Briefsight’s use and transfer of information received from Google APIs adheres to the <a href="${googlePolicy}">Google API Services User Data Policy</a>, including its Limited Use requirements. We restrict Gmail data to the user-facing features described here. We do not sell Gmail data, use it for advertising, or use it to train general-purpose AI models.</p>
      <h2>Privacy questions and requests</h2>
      <p>Contact ${contact} for access, correction, or deletion requests and other questions about this policy.</p>`,
  },
  '/google-data-use/': {
    title: 'Google Data Use',
    description: 'Why Briefsight requests read-only Gmail access and what it does with Google user data.',
    content: `
      <p>Briefsight uses <code>https://www.googleapis.com/auth/gmail.readonly</code> to sync and display mail, group correspondence by person, and open message text and attachments. Message headers alone are insufficient to open a full email or its attachments.</p>
      <h2>What happens when you connect</h2>
      <p>Google Cloud Run reads Gmail on your behalf. Supabase stores mailbox details, an encrypted authorization credential, and an index containing message and thread IDs, subjects, participants, labels, timestamps, and conversation relationships. Briefsight also stores mailbox data and drafts on your device. Opened messages and attachments pass through the gateway when requested.</p>
      <h2>Use and sharing</h2>
      <p>Gmail data is used for the features you see in the app. Optional Android alerts use Expo Push and Firebase Cloud Messaging with generic alert text and routing identifiers. The Gmail verification build keeps real Gmail content out of cloud AI. See the <a href="/privacy/">Privacy Policy</a> for details on storage, service providers, and deletion.</p>
      <h2>Google Limited Use</h2>
      <p>Briefsight’s use and transfer of information received from Google APIs adheres to the <a href="${googlePolicy}">Google API Services User Data Policy</a>, including its Limited Use requirements.</p>
      <h2>Remove access</h2>
      <p>${revoke} See <a href="/data-management/">Data Management</a> to request removal of data already held by Briefsight.</p>`,
  },
  '/data-management/': {
    title: 'Data Management',
    description: 'Manage Gmail access, email alerts, and Briefsight data.',
    content: `
      <h2>Disconnect Gmail</h2>
      ${disconnect}
      <p>${revoke} Revoking access in Google stops future Gmail retrieval. It does not by itself erase copies Briefsight already holds.</p>
      <h2>Turn off Gmail alerts</h2>
      <p>On Android, open the Gmail account screen and turn off Gmail alerts. You can also disable Briefsight notifications in Android settings.</p>
      <h2>Request removal of stored data</h2>
      <p>${requestDeletion} See <a href="/delete-account/">Delete Account</a> for account deletion.</p>
      <p>Your original messages stay in Gmail. Attachment copies you exported to other apps can be removed in those apps.</p>`,
  },
  '/delete-account/': {
    title: 'Delete Account',
    description: 'How to request deletion of your Briefsight account and data.',
    content: `
      ${accountDeletion}
      <p>${requestDeletion}</p>
      <p>To revoke Gmail access immediately, use <a href="/data-management/">Data Management</a>. Deleting your Briefsight account leaves your original Gmail messages in Gmail.</p>`,
  },
  '/security/': {
    title: 'Security',
    description: 'How Briefsight limits and protects Gmail access.',
    content: `
      <p>Briefsight requests read-only Gmail access through Google OAuth. Our gateway checks your Briefsight session and mailbox ownership before serving mailbox data. Gmail refresh credentials and the app’s primary local mailbox cache are encrypted at rest. Attachment files opened for sharing may be held temporarily in the app’s device cache.</p>
      <p>See the <a href="/privacy/">Privacy Policy</a> for what is stored and <a href="/data-management/">Data Management</a> for how to revoke access.</p>
      <p>To report a security concern, contact ${contact} with a description and avoid including credentials or private email content.</p>`,
  },
  '/ai-transparency/': {
    title: 'AI Transparency',
    description: 'How the Gmail verification build handles briefings, summaries, and drafts.',
    content: `
      <p>In the Gmail verification build described here, cloud AI processing of real Gmail content is disabled. The app can use on-device processing for features such as briefings and drafts. Development tests on Gemini Free use only synthetic examples.</p>
      <p>Review summaries and drafts against the source email before acting. Drafts are yours to review and edit. Briefsight does not send them through Gmail.</p>
      <p>See <a href="/google-data-use/">Google Data Use</a> for how the app reads and stores Gmail data.</p>`,
  },
  '/support/': {
    title: 'Support',
    description: 'Contact Briefsight for help with your account or Gmail connection.',
    content: `
      <p>For help with Briefsight or its Gmail connection, contact ${contact}.</p>
      <ul>
        <li><a href="/data-management/">Disconnect Gmail and manage alerts</a></li>
        <li><a href="/delete-account/">Request account deletion</a></li>
        <li><a href="/privacy/">Read the Privacy Policy</a></li>
      </ul>`,
  },
  '/about/': {
    title: 'About Briefsight',
    description: 'Briefsight is a mobile app for reviewing and organizing Gmail conversations.',
    content: `<p>Briefsight is a mobile email app for finding the messages that need your attention, following conversations, and preparing replies. The first mailbox provider is Gmail.</p><p>Learn about our <a href="/google-data-use/">read-only Gmail connection</a>.</p>`,
  },
  '/terms/': {
    title: 'Terms of Service',
    description: 'Terms for using the Briefsight Gmail verification build.',
    content: `
      ${policyNotice}
      ${policyDetails ? `<p>${policyDetails}</p>` : ''}
      <p>Briefsight gives you tools to review a Gmail mailbox you are authorized to use, organize conversations, and prepare drafts and briefings. You can revoke mailbox access at any time.</p>
      <h2>Use of the service</h2>
      <p>Use Briefsight only for mailboxes you own or have permission to access. Do not use the service to access someone else’s data without permission, interfere with the service, or distribute spam.</p>
      <h2>Review before acting</h2>
      <p>Sync, alerts, and generated text can be delayed or incomplete. Review source messages and drafts before relying on them. Your Gmail account and original messages are managed by Google.</p>
      <h2>Data and support</h2>
      <p>The <a href="/privacy/">Privacy Policy</a> explains how we handle data. Visit <a href="/data-management/">Data Management</a> to disconnect Gmail or contact ${contact} for support.</p>`,
  },
  '/404.html': {
    title: 'Page not found',
    description: 'This Briefsight page could not be found.',
    content: '<p><a href="/">Return to the Briefsight homepage</a>.</p>',
  },
};
