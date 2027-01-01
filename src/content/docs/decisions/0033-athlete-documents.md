---
title: 'ADR-0033: Documents module'
description: The admin decides which documents the academy asks of the athletes and of the coaches; each person sees which ones are pending and delivers one file for each; the admin can upload or delete any, always with confirmation.
---

- **Status**: Accepted, built
- **Date**: 2026-12-27
- **Engram**: latinpro/file-storage
- **Log**: L39, L45, L46, L69, L87, L88, L90, L91, L95

## Decision

- The admin keeps **the list of requested documents**, one for the athletes and another one for the coaches. Nobody writes the name of a document or uploads something outside the list (log L88, replaces the free names of L87).
- Each athlete and each coach sees **what the academy asks, pending or delivered**, and delivers it there.
- There is **never more than one file** for the same document of a person. A new one replaces the previous one.
- She can delete her own documents, with confirmation, and documents do not expire (log L45).
- A coach **reads** the documents of the athletes of her groups and changes none (ADR-0036, log L69). **Hers are only for her and the admins** (log L88).
- The admin can **upload** a requested document for any athlete or coach and **delete** one document, all documents of one person, or all documents of all athletes or of all coaches.
- **Every** upload replacement and deletion asks for confirmation; deleting all documents of one person or of everybody is a destructive action confirmed by typing.

## Consequences

- Storage, compression, and retention follow ADR-0014 (deleted immediately when she becomes "Retirada"; kept while she is "Inactiva", log L46).
- Every upload and deletion is audited (who, what, when); bulk deletions record the count.
- RLS: each person only reads, uploads and deletes her own documents; the admin manages all; a coach also reads the ones of her active athletes.

## How it was built (logs L87 and L88)

- **Where:** the athlete and the coach enter from "Documentos" in the main menu in every size, and from "Mis documentos" in the user menu and in "Mi cuenta", which says how many are missing (log L90); the admin, from the profile of the person, or from "Documentos" in the menu, which has the two lists and every delivered file, with a search by person, document and date; the coach reads the ones of her athlete in "Resumen".
- **The permission for photos and videos** is first in the list of an athlete, pending until it is signed or refused. It counts with the rest, belongs to the app and cannot be edited, deleted or taken off (ADR-0040, log L95).
- **"Inicio" of the athlete** says how many are missing, only while there are some (log L95).
- **One file per document is a rule of the database** (`documents_one_per_request`), so two uploads at the same time cannot leave two. The second one asks whether to replace.
- **Replacing never loses the previous file:** it is deleted only after the new one is saved.
- **A name is not repeated** in a list, without looking at capitals. Correcting it changes it for everybody.
- **"Dejar de pedir"** takes a document out of the pending ones. The files already delivered stay, visible for their owner and the admin with the mark "Ya no se pide", and they can be deleted but not replaced. "Volver a pedir" brings it back with its files. A requested document is never deleted.
- **There are two states,** "Pendiente" and "Entregado". Nobody approves a document: an admin who does not accept a file deletes it, and it is pending again.
- **The admin sees "Entregado por 12 de 40 deportistas"** in each document of the list, and what a person still owes in her profile. Only active people count.
- **Whoever still has to deliver a document is told** when it is asked for, on the phone and in "Notificaciones" (ADR-0039, L91).
- **PDF or photo,** up to 10 MB before the server makes it lighter (ADR-0014). A document with two sides goes as one PDF, or as two documents of the list.
- **"Subido por la academia"** marks what an admin uploaded. Its owner can delete it too, like any document of hers.
- **Deleting many is all or nothing,** and says how many before the word "ELIMINAR". If the number changed meanwhile, nothing is deleted. That is why the artboard with a part left to retry is not used.
- **Retiring an athlete** deletes her documents in the same transaction. She takes no new ones until she is reactivated.
- **"Dar de baja" keeps the documents of a coach,** like the rest of her history (ADR-0036). Only the admins see them, and can delete them. Deleting her account deletes them.
- **The audit** records the changes of the lists, uploading, replacing and deleting one with its name, and deleting many with only the count.
- The artboards with documents that expire or wait for a signature are not used: ADR-0036 left both out. The lists of the admin have no artboard: they use the rows and the form of the Bre-B keys.
