---
title: 'ADR-0033: Athlete documents module'
description: Athletes upload their PDFs and photos, with the name they want, from a "Documentos" section of their profile; the admin can upload or delete one, all of one athlete, or all athletes' documents, always with confirmation.
---

- **Status**: Accepted, built
- **Date**: 2026-12-27
- **Engram**: latinpro/file-storage
- **Log**: L39, L45, L46, L69, L87

## Decision

- Each athlete profile has a **"Documentos"** section. The athlete uploads her documents there.
- She can delete her own documents, with confirmation, and documents do not expire (log L45).
- A document has a **free name**, written by whoever uploads it. There is no list of types (log L87).
- A coach **reads** the documents of the athletes of her groups and changes none (ADR-0036, log L69).
- The admin can **upload** documents to any athlete and **delete** one document, all documents of one athlete, or all documents of all athletes.
- **Every** upload replacement and deletion asks for confirmation; deleting all documents of one athlete or of all athletes is a destructive action confirmed by typing.

## Consequences

- Storage, compression, and retention follow ADR-0014 (deleted immediately when she becomes "Retirada"; kept while she is "Inactiva", log L46).
- Every upload and deletion is audited (who, what, when); bulk deletions record the count.
- RLS: an athlete only reads, uploads and deletes her own documents; the admin manages all; a coach reads the ones of her active athletes.

## How it was built (log L87)

- **Where:** the athlete enters from "Mi cuenta"; the admin, from the "Documentos" tab of the profile, or from "Documentos" in the menu, which lists the ones of everybody and searches by athlete, name and date; the coach, from "Resumen" of her athlete.
- **PDF or photo,** up to 10 MB before the server makes it lighter (ADR-0014).
- **Two documents of one athlete never share a name,** without looking at capitals. Uploading one with a name in use asks first, and then replaces it.
- **"Subido por la academia"** marks what an admin uploaded. The athlete can delete it too, like any document of hers.
- **Deleting many is all or nothing,** and says how many before the word "ELIMINAR". If the number changed meanwhile, nothing is deleted. That is why the artboard with a part left to retry is not used.
- **Retiring an athlete** deletes her documents in the same transaction. She takes no new ones until she is reactivated.
- **The audit** records uploading, replacing and deleting one with its name, and deleting many with only the count.
- The artboards with documents that expire or wait for a signature are not used: ADR-0036 left both out.
