---
title: 'ADR-0022: First-login onboarding — consent, then personal data'
description: On first login the athlete accepts the terms and then must complete her personal data form, including date of birth.
---

- **Status**: Accepted (form fields pending)
- **Date**: 2026-12-26
- **Engram**: latinpro/consent
- **Log**: L25

## Decision

First login of an athlete follows this mandatory order:

1. Terms and data-processing consent (ADR-0021).
2. **Personal data form.** The athlete must complete it before using the app. It includes the **date of birth**,
   from which the system derives her age.
3. Plan selection (ADR-0013).

## Consequences

- Age is always derived from the date of birth, never stored as a number.
- If the date of birth shows an adult while the account was registered as a minor (or the opposite), the admin is alerted to review it.

## Open

- The list of personal data fields.
