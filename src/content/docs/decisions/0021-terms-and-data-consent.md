---
title: 'ADR-0021: Terms and data-processing consent on first login'
description: A blocking modal collects versioned consent, given by the guardian for minors, and records it with evidence.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/consent
- **Log**: L22, L23

## Context

Law 1581 of 2012 and Decree 1377 of 2013 (art. 12) require authorization to process personal data, and for minors
that authorization must come from their legal representative. Guardians have no account (ADR-0006).

## Decision

- On first login, before anything else, a blocking **"Terms and Conditions"** modal is shown. The app cannot be used until it is accepted.
- The modal has **two separate checkboxes**: Terms and Conditions, and the Personal Data Processing Policy.
- **Minor accounts:** the modal collects the guardian's full name, ID document, and relationship, and the guardian accepts
  with an explicit declaration of acting as the athlete's legal representative.
- **Adult accounts** (coaches, adult athletes) accept for themselves.
- Each acceptance stores: user, accepted document versions, timestamp (America/Bogota), IP address, user agent, and,
  for minors, the guardian's data.
- Documents are **versioned**; when a new version is published, users must accept it again on their next login.
- Acceptance records are append-only (never updated or deleted while the account exists).

## Consequences

- Knowing whether an account belongs to a minor requires the date of birth at registration (pending confirmation; extends ADR-0006).
- The legal texts must be reviewed by a lawyer; this ADR defines the mechanism, not the legal content.
