const tabs = {
  Generate: ['M12 2 9 9 2 12l7 3 3 7 3-7 7-3-7-3Z'],
  Inbox: ['M4 6h16l2 6v8H2v-8Z', 'M2 12h6l2 3h4l2-3h6'],
  Chat: ['M7 20 2 22l2-5a9 9 0 1 1 3 3Z'],
  Write: ['M11 4H4v16h16v-7', 'm10 14 1-4 8-8 3 3-8 8Z'],
};

function phone(title, screen) {
  const tabBar = Object.entries(tabs).map(([label, paths]) => `
    <span class="${label === title ? 'active' : ''}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true">${paths.map((d) => `<path d="${d}"/>`).join('')}</svg>
      ${label}
    </span>`).join('');
  return `<div class="phone" role="img" aria-label="Illustrative ${title} screen using sample email">
    <div class="phone-screen" aria-hidden="true">
      <div class="camera"></div>
      <div class="phone-title">${title}</div>
      <div class="phone-body">${screen}</div>
      <div class="phone-tabs">${tabBar}</div>
    </div>
  </div>`;
}

const screens = {
  Generate: `<p class="muted">Today · 6 things worth your time</p>
    <div class="phone-brief"><small>Briefing</small><p>Contract from Halden Studio needs a signature by Friday. Two invoices are due this week.</p></div>
    <small>Actions</small>
    ${[['Sign Halden agreement', 'Due Fri'], ['Confirm Lisbon dinner', 'Today'], ['Review Q3 deck from Maya', 'Tue']].map(([action, date]) => `<div class="phone-action"><span>${action}</span><span class="muted">${date}</span></div>`).join('')}
    <small>Good to know</small><p class="phone-fill">Your flight to Lisbon moved to 9:40.</p>`,
  Inbox: `<p class="phone-fill muted">Search mail</p>
    <div class="phone-chips"><span>All</span><span>Action needed</span><span>Waiting</span></div>
    ${[
      ['Maya Chen', 'Q3 review deck', 'Attached the final version. Happy to walk through…', '9:41'],
      ['Halden Studio', 'Agreement ready', 'Please find the agreement for signature…', '8:12'],
      ['Tomás Ruiz', 'Dinner Thursday?', 'We booked the place near the river…', 'Yest.'],
      ['Northwind Air', 'Schedule change', 'Your departure time has been updated…', 'Yest.'],
      ['Priya Nair', 'Intro: design lead', 'Wanted to connect you two…', 'Mon'],
    ].map(([sender, subject, preview, time]) => `<div class="mail-row"><div><strong>${sender}</strong><span class="muted">${time}</span></div><div>${subject}</div><p class="muted">${preview}</p></div>`).join('')}`,
  Chat: `<div class="chat-name"><span>MC</span><div><strong>Maya Chen</strong><br><span class="muted">12 emails · 3 threads</span></div></div>
    <div class="chat-bubbles"><p>Attached the final Q3 deck. Can you look before Tuesday?</p><p>Of course. I’ll send notes tomorrow morning.</p><p>Perfect. Slide 14 is the one I’m least sure about.</p><p>Noted. Looks strong overall.</p></div>
    <div class="phone-action muted">Draft a reply…</div>`,
  Write: `<div class="phone-chips"><span>Describe</span><span>Reply</span><span>Summarize</span></div>
    <p class="phone-action muted">“Politely move Thursday’s dinner to Friday, same time.”</p>
    <div class="phone-fill"><small>Draft</small><p>Hi Tomás, would Friday at the same time work instead? Something came up Thursday evening. Looking forward to it.</p></div>
    <div class="phone-chips"><span>Edit</span><span>Use draft</span></div><p class="muted">Review and edit your draft before sharing it.</p>`,
};

const features = [
  ['Generate', 'Briefings and actions', 'Know what needs your attention.', 'A concise briefing of the email actions, deadlines, and details worth remembering.', ['Actions pulled from your email', 'Deadlines surfaced in the briefing', 'Important information, summarized']],
  ['Chat', 'Email as conversations', 'Email that feels like messaging.', 'Follow your existing email correspondence in conversations grouped by person.', ['Conversations grouped by person', 'Less quoted history in the conversation view', 'Draft replies in context']],
  ['Inbox', 'Organized and searchable', 'Everything in its place.', 'A synchronized Gmail inbox with search and focused filters.', ['Search your synced mail', 'Filter for what needs action', 'Open messages and attachments']],
  ['Write', 'Drafts you control', 'Find the right words, faster.', 'Describe what you want to say, draft a reply in context, or summarize a long thread.', ['Describe what you want to write', 'Draft a reply using the source email', 'Summarize a thread into key points']],
];

export const home = `
  <section class="hero">
    <p class="eyebrow">AI email briefing for Gmail</p>
    <h1>Your inbox.<br><span>In perspective.</span></h1>
    <p class="lead">See which emails need attention, follow conversations by person, and prepare replies you can review.</p>
    <div class="actions"><a class="button" href="#features">See how it works</a><a href="/privacy/">Privacy Policy</a></div>
    <div class="hero-phones">
      ${phone('Generate', screens.Generate)}
      ${phone('Chat', screens.Chat)}
    </div>
    <p class="preview-caption">Illustrative app screens with sample email</p>
  </section>
  <section id="features" class="feature-strip" aria-label="Briefsight features">
    <div class="shell">${[features[0], features[2], features[1], features[3]].map(([label, description], i) =>
      `<div><small>0${i + 1}</small><strong>${label}</strong><span>${description}</span></div>`).join('')}</div>
  </section>
  ${features.map(([label, , heading, description, points], i) => `
    <section class="shell feature ${i % 2 ? 'feature-reversed' : ''}">
      <div><p class="eyebrow">0${i + 1} · ${label}</p>
      <h2>${heading}</h2><p class="lead">${description}</p>
      <ul>${points.map((point) => `<li>${point}</li>`).join('')}</ul></div>
      ${phone(label, screens[label])}
    </section>
    ${label === 'Chat' ? `<section class="comparison"><div class="shell">
      <div><p>Traditional thread</p><blockquote>Re: Re: Fwd: Q3 review deck<br>&gt; On Monday, Maya wrote:<br>&gt; Attached the final version…</blockquote></div>
      <div><p>In Briefsight</p><div class="chat-bubbles"><p>Attached the final Q3 deck.</p><p>Thanks. I’ll send notes tomorrow.</p></div></div>
    </div></section>` : ''}
  `).join('')}
  <section id="privacy" class="privacy-band">
    <div class="shell">
      <p class="eyebrow">Privacy &amp; control</p>
      <h2>Your email. Your control.</h2>
      <div class="privacy-grid">
        <div><h3>Read-only Gmail access</h3><p>Briefsight reads Gmail after you connect it. Briefsight does not send, edit, or delete Gmail messages.</p></div>
        <div><h3>Device and cloud storage</h3><p>Your phone keeps an encrypted cache. Briefsight’s server stores a Gmail metadata index for sync and conversations.</p></div>
        <div><h3>Control Gmail access</h3><p>Revoke access in your Google Account. See our data management steps to request deletion of data Briefsight already holds.</p></div>
      </div>
      <div class="actions"><a href="/privacy/">Privacy Policy</a><a href="/google-data-use/">Google Data Use</a><a href="/data-management/">Manage your data</a></div>
    </div>
  </section>
  <section id="availability" class="availability shell">
    <h2>A little more clarity in every day.</h2>
    <p class="lead">Briefsight is preparing its first release for Gmail.</p>
    <a href="/support/">Contact Briefsight</a>
  </section>`;
