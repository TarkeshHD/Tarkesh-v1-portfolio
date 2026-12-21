# Project memory

## Product intent & audience

- Personal portfolio site for Tarkesh (TarkeshHD), targeting recruiters/hiring managers in cloud/DevOps roles.
- Portfolio includes a hero section, experience timeline, contact section, and footer.

## Brand personality & voice

- Professional, technical personal-brand site suited to a Cloud/DevOps engineer.

## Visual design & UX direction

- Social links (GitHub, LinkedIn) appear in multiple places and must stay consistent: hero, contact section, and footer.
- Lucide icons used for logos/social buttons (per `.bolt/prompt` conventions).

## Decisions, constraints & rationale

- Current role at AutoVrse retitled to "Cloud and DevOps Engineer" (previously "DevOps Intern"); all role references updated consistently.
- Canonical profile URLs stored in code:
  - GitHub: https://github.com/TarkeshHD
  - LinkedIn: https://www.linkedin.com/in/tarkesh-hd-4bb729261
- Social/profile links centralized where possible to avoid future duplication drift.

## Open questions & assumptions

- No authentication yet; no secrets should be stored in the repo (contact form backend, if added later, should use secure env storage).
- Employment dates/description for the retitled AutoVrse role may need future refinement (is it a promotion or retitle?).