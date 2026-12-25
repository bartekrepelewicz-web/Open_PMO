# Security status — v0.9
Development preview only. Use synthetic data. Report vulnerabilities privately to the repository owner; never post credentials in public issues.

Implemented: strict client-side portfolio validation before rendering imported, stored and cloud data; safe project IDs; CSV formula neutralization; baseline CSP and referrer policy; AI server HTTP timeouts; automated regression checks.

Release blockers: test Supabase RLS with separate owner/editor/viewer/anonymous accounts and hostile payloads; enforce equivalent validation in database RPC and inserts; review concurrent membership revocation; verify authentication and token handling; replace or audit the legacy XLSX 0.18.5 dependency (known security concerns), pin and audit CDN dependencies; test CSP and all browser workflows; configure per-user AI quotas and authorization; test Stripe webhook replay and subscription lifecycle; verify backups, privacy terms, deletion and recovery. No real payment or confidential data until these are resolved. CSP permits HTTPS connections and inline styles; it is not a complete isolation boundary. Client validation is not authorization.
