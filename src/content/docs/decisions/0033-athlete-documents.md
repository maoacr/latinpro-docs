---
title: 'ADR-0033: Athlete documents module'
description: Athletes upload their PDFs from a "Documentos" section of their profile; the admin can upload or delete one, all of one athlete, or all athletes' documents, always with confirmation.
---

- **Status**: Accepted (document types pending)
- **Date**: 2026-12-27
- **Engram**: latinpro/file-storage
- **Log**: L39

## Decision

- Each athlete profile has a **"Documentos"** section. The athlete uploads her documents there.
- The admin can **upload** documents to any athlete and **delete** one document, all documents of one athlete, or all documents of all athletes.
- **Every** upload replacement and deletion asks for confirmation; deleting all documents of one athlete or of all athletes is a destructive action confirmed by typing.

## Consequences

- Storage, compression, and retention follow ADR-0014 (deleted immediately when the athlete is deactivated).
- Every upload and deletion is audited (who, what, when); bulk deletions record the count.
- RLS: an athlete only reads and uploads her own documents; the admin manages all.

## Open

- Which document types exist (e.g. medical certificate, ID copy) and whether the athlete can delete her own documents.
