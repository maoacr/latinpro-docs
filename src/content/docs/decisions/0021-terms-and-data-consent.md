---
title: 'ADR-0021: Terms and data-processing consent on first login'
description: A blocking modal collects versioned consent, given by the guardian for minors, and records it with evidence.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/consent
- **Log**: L22, L23, L24, L72, L83, L89, L92, L95

## Context

Law 1581 of 2012 and Decree 1377 of 2013 (art. 12) require authorization to process personal data, and for minors
that authorization must come from their legal representative. Guardians have no account (ADR-0006).

## Decision

- On first login, before anything else, a blocking **"Terms and Conditions"** modal is shown. The app cannot be used until it is accepted.
- The modal has **two separate checkboxes**: Terms and Conditions, and the Personal Data Processing Policy.
- **Minor accounts:** the modal collects the guardian's name in four fields (log L72), ID document (CC or TI, log L83), and relationship, and the guardian accepts
  with an explicit declaration of acting as the athlete's legal representative.
- **Adult accounts** (coaches, adult athletes) accept for themselves.
- Each acceptance stores: user, accepted document versions, timestamp (America/Bogota), IP address, user agent, and,
  for minors, the guardian's data.
- Documents are **versioned**; when a new version is published, users must accept it again on their next login.
- Acceptance records are append-only (never updated or deleted while the account exists).

## Consequences

- **Minor by default (L24):** every athlete account is created as a minor unless the admin marks it as an adult at registration.
  The date of birth is asked later, in the personal data form (ADR-0022); the admin may write it at registration if the academy has it (log L92). Coach accounts are adults.
- **The guardian who accepted stays as accepted (log L89):** her name and relationship do not change in "Mi cuenta", only the mobile phone. How another guardian takes her place is an [open topic](/project/open-topics/).
- **Whoever accepts is the main guardian (log L92):** a guardian the academy registered before is only a contact, and is never written for whoever accepts. When another person accepts, that person becomes the main guardian and takes the place of the registered one.
- **The admin reads the acceptances and never accepts for anyone (log L92):** the profile of the athlete shows each document with its version, the date and who accepted, or that it is pending.
- Age-based tournament categories, if needed, are decided with the tournaments topic.
- The legal texts must be reviewed by a lawyer; this ADR defines the mechanism, not the legal content. The app still holds a placeholder text, and production stays closed to the public until the reviewed one is published (log L62).
- **Photos and videos are not in the terms (log L95):** they have their own permission, with a yes and a no (ADR-0040).
- Publishing a new version has no admin screen yet.
