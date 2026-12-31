---
title: 'ADR-0033: Athlete documents module'
description: Athletes upload their PDFs from a "Documentos" section of their profile; the admin can upload or delete one, all of one athlete, or all athletes' documents, always with confirmation.
---

- **Status**: Accepted (document types pending)
- **Date**: 2026-12-27
- **Engram**: latinpro/file-storage
- **Log**: L39, L45, L46

## Decision

- Each athlete profile has a **"Documentos"** section. The athlete uploads her documents there.
- She can delete her own documents, with confirmation, and documents do not expire (log L45).
- The admin can **upload** documents to any athlete and **delete** one document, all documents of one athlete, or all documents of all athletes.
- **Every** upload replacement and deletion asks for confirmation; deleting all documents of one athlete or of all athletes is a destructive action confirmed by typing.

## Consequences

- Storage, compression, and retention follow ADR-0014 (deleted immediately when she becomes "Retirada"; kept while she is "Inactiva", log L46).
- Every upload and deletion is audited (who, what, when); bulk deletions record the count.
- RLS: an athlete only reads, uploads and deletes her own documents; the admin manages all.
- The module is **not built yet**: "Documentos" is in the menu of the admin and opens nothing.

## Open

- Which document types exist (e.g. medical certificate, ID copy). The proposal is free-named documents, without a list (ADR-0036).
