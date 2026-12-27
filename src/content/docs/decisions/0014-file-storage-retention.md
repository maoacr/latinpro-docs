---
title: 'ADR-0014: File storage, compression, and retention'
description: Files live in a private Supabase Storage bucket, are compressed before upload, and expire by type.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/file-storage
- **Log**: L15, L16

## Context

The system stores payment receipts (mostly images) and documents (PDF). Storage must be efficient,
and personal data must be kept only as long as needed (Law 1581, ADR-0011).

## Decision

**Location.** Files are stored in a **private Supabase Storage bucket**, never as database blobs.
The database keeps only metadata (owner, type, size, checksum, upload date, expiry). Files are served
through short-lived signed URLs.

**Compression and conversion.**

- Images are compressed in the browser before upload: converted to WebP, resized to a maximum dimension,
  and stripped of EXIF metadata (including GPS location).
- PDFs get a maximum size and a light server-side optimization.
- The server validates real file type and size on every upload.

**Retention.**

| File | Retention |
| --- | --- |
| Payment receipt image | Deleted automatically after a period configurable by the admin (default 12 months). |
| Athlete PDF documents | Kept while the athlete is active; deleted immediately when the admin deactivates the athlete. |

Deleting a receipt file never deletes the payment record (amount, period, status history, who confirmed).

## Consequences

- A scheduled job deletes expired files and records each deletion.
- A deactivated athlete who returns must upload her documents again.
