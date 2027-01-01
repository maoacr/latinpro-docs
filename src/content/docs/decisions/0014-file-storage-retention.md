---
title: 'ADR-0014: File storage, compression, and retention'
description: Files live in a private Supabase Storage bucket, are compressed before upload, and expire by type.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/file-storage
- **Log**: L15, L16, L45, L46, L57, L66, L87, L88, L94, L95, L100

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
- PDFs get a maximum size and a light server-side optimization (below).
- The server validates real file type and size on every upload.

**Lighter PDFs (log L87).** The weight of a PDF is almost always the photos of a scan. The server rewrites only those images: at most
2200 pixels on the long side (about 190 dots per inch on a letter page) and JPEG of quality 70. Text, fonts and drawings stay as they are.

- Measured with invented files: a scan of 3 pages from a phone goes from 11.4 MB to 0.8 MB, one from an office scanner from 1.8 MB to 0.2 MB, and one of digital text stays at a few KB. Text of 7 points reads the same.
- The original is kept when it cannot get at least 5 % lighter, and when touching it could damage it: with a password, with a digital signature, damaged, or with colors for a printing press.
- The same step takes the **PDF receipts**. If it fails, the receipt is submitted as it came: weight never stops a payment.
- Images are not converted again on the server: they arrive as WebP, or as JPEG from an iPhone.

**Path of a document (log L87).** A function of Vercel takes less than a document can weigh, so the browser leaves the file in the private
bucket `document-inbox`, where nobody reads. The server takes it from there, checks its real content, makes it lighter and keeps it in the private bucket
`documents`, where no browser writes. A file opens only while its row exists and only for whoever can read that row, with links of 60 seconds.

**Retention.**

| File | Retention |
| --- | --- |
| Payment receipt image | Deleted automatically after a period configurable by the admin (6 to 60 months, default 12). A change counts for the receipts uploaded from then on (log L94). |
| Athlete PDF documents | They do not expire (log L45). Kept while the athlete is active or "Inactiva"; deleted immediately when she becomes "Retirada" (ADR-0036, log L46). |
| Documents of a coach | They do not expire. Kept after "Dar de baja", only for the admins; deleted with the account (ADR-0033, log L88). |
| Profile photo (log L66) | Deleted at once when it is replaced or removed. |
| Signature of the permission for photos and videos (ADR-0040, log L95) | Kept while the account exists, also after the permission is withdrawn; deleted with the account. |

**Profile photos (log L66).** Their bucket is separate and nobody writes to it from the browser: the server checks the real content,
rebuilds the file without metadata and uploads it. Only the owner and active admins can open a photo, with links of 5 minutes.

Deleting a receipt file never deletes the payment record (amount, period, status history, who confirmed).

**Deleting the expired receipts (log L100).** The job `receipt-retention` looks every hour for the receipts whose date already passed (ADR-0028).

- Each submission keeps its own date, so a receipt that was rejected and replaced by another one is deleted too, on its own day.
- One still "Por confirmar" is never deleted, even past its date: it waits until the admin confirms or rejects it.
- The file is deleted first. The database writes it down only when the file is really gone, so a run that stops halfway is finished by the next one, and running it twice changes nothing.
- The athlete and the admin read "Comprobante eliminado por antigüedad" where the receipt was. The month, the amount, the dates, the reference and the history stay the same. "Auditoría" says that the system deleted it.
- A deleted receipt cannot be recovered from the app.

## Consequences

- A scheduled job deletes the expired receipts and records each deletion. None expires before 6 months, the shortest time the admin can choose.
- A receipt rejected and replaced before this job existed had no date of its own. It is kept 60 months, the longest time there is, so nothing is deleted early.
- A retired athlete who returns must upload her documents again (ADR-0033).
- The hourly job `document-cleanup` deletes the files that no document and no permission uses: an upload left halfway, or a deletion that did not reach the file (ADR-0028).
- Size limits: receipts 5 MB and documents 10 MB (settings, log L57). They count before the optimization, because the file has to travel.
