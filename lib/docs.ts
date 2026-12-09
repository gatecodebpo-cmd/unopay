export type Rows = readonly (readonly [string, string])[];
export type Block =
  | { t: "p"; text: string }
  | { t: "btn"; text: string }
  | { t: "box"; label: string; rows: Rows; id?: string }
  | { t: "note"; title: string; text: string }
  | { t: "cards"; items: readonly (readonly [string, string])[] }
  | { t: "refs"; items: readonly string[] };

export type Section = { id: string; title: string; blocks: Block[]; sub?: [string, string] };
export type Guide = {
  slug: string;
  nav: string;
  a: string;
  b: string;
  lead: string;
  note: [string, string];
  sections: Section[];
};

const DISCLAIMER = (what: string): [string, string] => [
  "Illustrative APIs — not a published specification.",
  `All ${what} below are non-functional demonstration data, not a published UNOPE API. Confirm endpoints, amount units and verification requirements before implementation.`,
];

export const GUIDES: Guide[] = [
  {
    slug: "getting-started",
    nav: "Getting Started",
    a: "Getting",
    b: "Started",
    lead: "Your first payment workflow, from a sandbox key to a reviewable outcome. This guide explains the integration approach before you plan live access.",
    note: DISCLAIMER("URLs, fields and status values"),
    sections: [
      { id: "s1", title: "Set up your sandbox", blocks: [
        { t: "p", text: "Request access with your work email, company and intended use case. Choose Payouts, Collections or UPI. Sandbox account activated instantly; live access subject to onboarding. Use test recipients and synthetic payment data only." },
        { t: "btn", text: "Request sandbox access" },
      ] },
      { id: "s2", title: "Authenticate on your server", blocks: [
        { t: "p", text: "Open Settings → API keys in your sandbox workspace. Save the key in a server-side environment variable. Send it in the Authorization header; never embed it in a browser, mobile app or public repository. Keep Sandbox and Live credentials separate and rotate keys when access changes." },
        { t: "box", label: "CONNECTION DETAILS", rows: [["Sandbox URL", "https://sandbox.unope.example"], ["API key", "uno_test_nila_1042_not_valid"]] },
      ] },
      { id: "s3", title: "Make your first request", sub: ["s3b", "Illustrative payout"], blocks: [
        { t: "p", text: "Choose an eligible recipient and supported rail. Attach a reference to the business operation, such as vendor_1042. Confirm required recipient fields, supported amounts and duplicate-request handling in the API reference. The minimal payload below demonstrates the pattern, not a complete production request." },
        { t: "box", id: "s3b", label: "ILLUSTRATIVE PAYOUT · NOT A SPECIFICATION", rows: [["Operation", "Create a payout"], ["Amount", "2,500,000 (illustrative units)"], ["Currency and rail", "INR · IMPS"], ["Business reference", "vendor_1042"], ["Example outcome", "Processing · payment ID pay_1042"]] },
        { t: "note", title: "Accepted does not mean completed", text: "Store the payment ID with your business reference. A processing response is not a completed transfer. Resolve the final outcome through status checks and verified webhook events; reconcile it with the original operation." },
      ] },
      { id: "s4", title: "Handle webhook events", blocks: [
        { t: "p", text: "Configure a server endpoint in Settings. Validate callbacks using the documented verification method, then persist each event before processing it. Handle duplicates safely and acknowledge only after your service has accepted the event. Do not mark an operation successful from an unverified callback." },
        { t: "box", label: "ILLUSTRATIVE WEBHOOK EVENT", rows: [["Event", "Payout processed"], ["Event ID", "evt_sample_1042"], ["Payment ID", "pay_1042"], ["Business reference", "vendor_1042"], ["Outcome", "Success · example acknowledgement: received"]] },
      ] },
      { id: "s5", title: "Test errors and uncertain outcomes", blocks: [
        { t: "p", text: "A timeout does not prove a payout failed. Check the original payment status and reference before creating another request. Test invalid credentials, incomplete recipients, pending outcomes and repeated events before live access." },
        { t: "cards", items: [["401 Authentication", "Check the environment and server-side key. Never include secrets in logs."], ["400 Validation", "Review required fields and supported values. Correct the request before retrying."], ["429 Request limit", "Follow documented retry guidance. Avoid a burst of identical requests."], ["5xx / timeout Uncertain", "Inspect the original operation first; use documented retry and duplicate protection."]] },
      ] },
      { id: "s6", title: "Choose your next reference", blocks: [{ t: "refs", items: ["Payouts API", "Collections API", "UPI API", "Webhooks", "Error codes"] }] },
      { id: "s7", title: "Live access", blocks: [{ t: "p", text: "Confirm business eligibility, enabled capabilities, access scopes, recipient flows, data handling and event verification during onboarding. Live access is separate from sandbox activation." }] },
    ],
  },
  {
    slug: "authentication",
    nav: "Authentication / API key",
    a: "Authentication",
    b: "and API keys",
    lead: "How your server proves who it is. Create a key, send it safely, keep environments apart and know which capability each API needs.",
    note: DISCLAIMER("header names, key formats and scope names"),
    sections: [
      { id: "a1", title: "Create a sandbox API key", blocks: [
        { t: "p", text: "Open Settings → API keys in your sandbox workspace and create a key for the product you are testing. The full key is shown once; copy it into a server-side secret store straight away. If you lose it, create a new key instead of looking for the old one." },
        { t: "box", label: "ILLUSTRATIVE KEY", rows: [["Environment", "Sandbox"], ["Key", "uno_test_nila_1042_not_valid"], ["Created for", "Payouts · Collections"]] },
      ] },
      { id: "a2", title: "Send the key on every request", blocks: [
        { t: "p", text: "Send the key in the Authorization header from your server. Every request must be made over HTTPS, and requests without a valid key are rejected before any money moves." },
        { t: "box", label: "ILLUSTRATIVE REQUEST HEADER", rows: [["Header", "Authorization"], ["Value", "Bearer uno_test_nila_1042_not_valid"], ["Transport", "HTTPS only"]] },
        { t: "note", title: "Keep keys on the server", text: "Never embed a key in a browser, a mobile app, a public repository or a log line. If a key may have been exposed, rotate it immediately." },
      ] },
      { id: "a3", title: "Keep sandbox and live separate", blocks: [
        { t: "p", text: "Sandbox and live use different keys and different base URLs. A sandbox key never works against live, and live access is enabled separately during onboarding. Store each in its own environment variable so a deploy can never mix them." },
      ] },
      { id: "a4", title: "Rotate and revoke keys", blocks: [
        { t: "p", text: "Rotate keys on a schedule and whenever a teammate with access leaves or a key may have leaked. Create the new key, deploy it, confirm traffic has moved, then revoke the old one. Revoked keys fail with a 401 response." },
      ] },
      { id: "a5", title: "Payouts API", blocks: [
        { t: "p", text: "Needed to add recipients, create payouts and read their status. Use a key scoped to Payouts only on services that move money out." },
        { t: "box", label: "ILLUSTRATIVE ACCESS SCOPE", rows: [["Capability", "Create and read payouts"], ["Used for", "Vendor, partner and customer payments"], ["Pairs with", "Payout webhook events"]] },
      ] },
      { id: "a6", title: "Collections API", blocks: [
        { t: "p", text: "Needed to create customer-specific virtual accounts and read funds alerts. Receiving funds does not require a payout scope." },
        { t: "box", label: "ILLUSTRATIVE ACCESS SCOPE", rows: [["Capability", "Create accounts, read funds alerts"], ["Used for", "Matching incoming payments to customers"], ["Pairs with", "Funds-received webhook events"]] },
      ] },
      { id: "a7", title: "UPI API", blocks: [
        { t: "p", text: "Needed to create merchant UPI IDs and QR codes and read the resulting payments. Give checkout services only this scope." },
        { t: "box", label: "ILLUSTRATIVE ACCESS SCOPE", rows: [["Capability", "Create UPI IDs and QR codes"], ["Used for", "Checkout and in-person payments"], ["Pairs with", "UPI payment webhook events"]] },
      ] },
    ],
  },
  {
    slug: "webhooks",
    nav: "Webhooks",
    a: "Webhooks and",
    b: "payment events",
    lead: "Webhooks tell your server what finally happened to a payment. Treat them as the source of truth for outcomes, and handle them carefully.",
    note: DISCLAIMER("event names, payloads and verification details"),
    sections: [
      { id: "w1", title: "Add an endpoint", blocks: [
        { t: "p", text: "Configure a server endpoint in Settings → Webhooks. It must be reachable over HTTPS, respond quickly and do its heavy work after acknowledging. Use a separate endpoint for sandbox and for live." },
        { t: "box", label: "ILLUSTRATIVE ENDPOINT", rows: [["URL", "https://api.example.com/unope/events"], ["Environment", "Sandbox"], ["Events", "Payouts · Collections · UPI"]] },
      ] },
      { id: "w2", title: "Verify every callback", blocks: [
        { t: "p", text: "Validate each callback using the documented verification method before trusting it. Reject anything that fails verification, and never mark an operation successful from an unverified callback." },
        { t: "note", title: "Verification comes first", text: "Verify the signature on the raw request body before parsing it, and compare it in constant time." },
      ] },
      { id: "w3", title: "Persist before processing", blocks: [
        { t: "p", text: "Store each verified event first, then process it. If your handler fails halfway you can replay the stored event instead of losing it." },
      ] },
      { id: "w4", title: "Handle duplicates and ordering", blocks: [
        { t: "p", text: "The same event can arrive more than once, and events for one payment may not arrive in order. Use the event ID to ignore repeats and the payment ID plus your business reference to decide what the latest state is." },
        { t: "box", label: "ILLUSTRATIVE WEBHOOK EVENT", rows: [["Event", "Payout processed"], ["Event ID", "evt_sample_1042"], ["Payment ID", "pay_1042"], ["Business reference", "vendor_1042"], ["Outcome", "Success"]] },
      ] },
      { id: "w5", title: "Know the events", blocks: [
        { t: "box", label: "ILLUSTRATIVE EVENT TYPES", rows: [["Payout processed", "A transfer reached a final successful state"], ["Payout failed", "A transfer reached a final unsuccessful state"], ["Funds received", "Money arrived in a virtual account"], ["UPI payment received", "A UPI or QR payment was completed"]] },
      ] },
      { id: "w6", title: "Acknowledge and retry", blocks: [
        { t: "p", text: "Acknowledge only after your service has accepted the event. If you do not acknowledge, expect the event to be sent again, so make handlers idempotent. If an outcome is still unclear, query the payment status rather than waiting." },
      ] },
    ],
  },
  {
    slug: "sandbox",
    nav: "Sandbox",
    a: "Test in the",
    b: "sandbox",
    lead: "A safe place to build and break things. Use synthetic data to rehearse the full flow before you plan live access.",
    note: DISCLAIMER("recipients, accounts and outcomes"),
    sections: [
      { id: "b1", title: "Request sandbox access", blocks: [
        { t: "p", text: "Request access with your work email, company and intended use case. Choose Payouts, Collections or UPI. The sandbox account is activated instantly; live access is subject to onboarding." },
        { t: "btn", text: "Request sandbox access" },
      ] },
      { id: "b2", title: "What the sandbox is for", blocks: [
        { t: "p", text: "Use it to build your integration, rehearse webhooks and test error handling. No real money moves, and results are not a promise of live behaviour, rails or timing." },
      ] },
      { id: "b3", title: "Use synthetic test data", blocks: [
        { t: "p", text: "Use test recipients and synthetic payment data only. Never put real customer details in the sandbox." },
        { t: "box", label: "ILLUSTRATIVE TEST DATA", rows: [["Recipient", "Test Vendor · account ending 0042"], ["UPI ID", "test.vendor@example"], ["Amount", "2,500,000 (illustrative units)"], ["Business reference", "vendor_1042"]] },
      ] },
      { id: "b4", title: "Rehearse different outcomes", blocks: [
        { t: "p", text: "Exercise each result your product must handle before you go live, including the ones that are not a clean success." },
        { t: "cards", items: [["Success", "The payment reaches a final successful state and a verified event arrives."], ["Pending", "The payment stays in processing. Poll status and wait for the event."], ["Failed", "The payment ends unsuccessfully. Surface it and reconcile the reference."], ["Duplicate event", "The same event arrives twice. Your handler must ignore the repeat."]] },
      ] },
      { id: "b5", title: "Move toward live access", blocks: [
        { t: "p", text: "Live access is separate from sandbox activation. Confirm business eligibility, enabled capabilities, access scopes and data handling during onboarding, then swap in live credentials and endpoints." },
        { t: "refs", items: ["Authentication / API key", "Webhooks", "Error codes"] },
      ] },
    ],
  },
  {
    slug: "error-codes",
    nav: "Error codes",
    a: "Error codes and",
    b: "uncertain outcomes",
    lead: "What each failure means and what to do next. Most errors are safe to fix and retry; a few leave the outcome unknown and need a check first.",
    note: DISCLAIMER("codes, messages and retry guidance"),
    sections: [
      { id: "e1", title: "Read the response first", blocks: [
        { t: "p", text: "Check the HTTP status, then the error code and message in the body. Log the request reference, the payment ID if one exists and your business reference — never the key itself." },
        { t: "box", label: "ILLUSTRATIVE ERROR BODY", rows: [["Status", "400"], ["Code", "invalid_recipient"], ["Message", "Recipient details are incomplete"], ["Request reference", "req_sample_1042"]] },
      ] },
      { id: "e2", title: "Fix the request", blocks: [
        { t: "p", text: "These mean the request was refused, so nothing was created. Correct the request and send it again." },
        { t: "cards", items: [["400 Validation", "Review required fields and supported values. Correct the request before retrying."], ["401 Authentication", "Check the environment and server-side key. Never include secrets in logs."], ["403 Not permitted", "The key lacks the scope or capability. Check access during onboarding."], ["404 Not found", "The reference does not exist in this environment. Check sandbox versus live."]] },
      ] },
      { id: "e3", title: "Respect request limits", blocks: [
        { t: "p", text: "A 429 response means you are sending too many requests. Follow documented retry guidance, back off between attempts and avoid a burst of identical requests." },
      ] },
      { id: "e4", title: "Handle server errors and timeouts", blocks: [
        { t: "p", text: "A 5xx response or a timeout does not prove a payout failed. Inspect the original operation first, and use documented retry and duplicate protection before creating anything again." },
        { t: "note", title: "Check before you retry", text: "Look up the original payment by its business reference. Create a new request only when you are sure the first one did not go through." },
      ] },
      { id: "e5", title: "Resolve uncertain outcomes", blocks: [
        { t: "p", text: "When the result is unclear, query the payment status and wait for the verified webhook event. Reconcile the final outcome with your original operation before closing it." },
        { t: "box", label: "ILLUSTRATIVE RESOLUTION", rows: [["Step 1", "Look up the payment by business reference"], ["Step 2", "Read the current status"], ["Step 3", "Wait for the verified event"], ["Step 4", "Reconcile and close the record"]] },
      ] },
    ],
  },
];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
