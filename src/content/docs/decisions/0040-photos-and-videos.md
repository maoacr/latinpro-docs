---
title: 'ADR-0040: Permission to publish photos and videos'
description: A yes or a no apart from the terms, signed by the guardian of a minor, that can be left for later and withdrawn at any time; no answer is a no, and the admin sees whom the academy cannot publish.
---

- **Status**: Accepted, built
- **Date**: 2026-12-31
- **Engram**: latinpro/image-use
- **Log**: L95, L102

## Context

The academy takes photos and videos in training and tournaments, and publishes them. Most athletes are minors. Accepting
the terms does not authorize it: Law 1581 of 2012 and Decree 1377 of 2013 ask for a prior, express and informed
authorization, for each purpose, given by the legal representative **after hearing the opinion of the minor** (art. 12), and
silence is never a yes (art. 7).

## Decision

- The permission is **a legal document of its own**, versioned like the terms (ADR-0021), and is never accepted together with them. There are two texts: one for the guardian of a minor (`image_use_minor`) and one for an adult (`image_use_adult`), so the record only holds the one that was signed.
- It is asked **after the terms, with a yes and a no of the same size and none chosen before**. Both let her in, and she trains the same.
- **No answer is a no.** So is an answer to an older text.
- **A minor:** the yes needs the guardian who accepted the terms, the declaration of being the legal representative, and that the athlete was heard. **A no needs nothing.** An adult answers and signs for herself.
- **A yes is signed** (log L95): drawn on a white space with the finger, a stylus or the mouse, or with an image of the signature. A ticked option without a signature is not a yes.
- **Signing never blocks anybody.** Whoever leaves it for later uses the app, and the permission waits in "Documentos" until it is signed or refused.
- **It is changed or withdrawn at any time** in "Documentos", the only place for it after the first login. Every answer stays, with its date, version, IP address and user agent, and the last one counts.
- **The admin reads and never answers for anyone.**

## How it was built

- **When it is asked:** in the first login, right after the terms; and on the next visit, to whoever already uses the app or answered an older version.
- **"Responder después"** and "Firmar después" go on without an answer, because the guardian may not be there. It is not asked again for the same text: from then on it is one more pending item in "Documentos", and it also counts in "Inicio", in "Mi cuenta" and in what the admin sees of her documents. It belongs to the app, so nobody edits it or takes it off the list.
- **Another main guardian (log L102):** the answer of the one before stops counting when the new one accepts the terms, although the text is the same, and the new one is asked. Until she answers it is a no: the profile says "Fotos: sin permiso". The earlier answers stay.
- **Turning 18:** the yes of the guardian stops counting on that day, by her birth date. She answers when the admin changes her mark of minor. Until then nobody can say yes, because she writes her own birth date and it must not let a minor decide.
- **A minor whose terms were accepted without a guardian** (she was registered as an adult by mistake) cannot get a yes until a guardian accepts them.
- **The admin sees it** as "Fotos: con permiso" or "Fotos: sin permiso" in the header of every profile, with each answer in "Términos"; and the list of athletes has a filter, where "Sin permiso" also has whoever has not answered. **"Permiso retirado"** marks a no after a yes, because there may be something to take down.
- **The space to sign** goes from side to side on a phone and up to 512 px on larger screens, always white. The page does not move while she signs, turning the phone keeps the strokes, and it can be cleared. A dot or a short line is refused. The image is also the way in for whoever cannot draw (ADR-0026).
- **The image:** JPG, PNG or WebP of up to 20 MB, also from an iPhone. The browser makes it smaller, and the server checks it, refuses an empty one and rebuilds it as WebP without metadata (ADR-0014).
- **What is kept with a signature:** the version of the text, name, document and relationship of who signs, name and document of the athlete, date and time, IP address, device, whether it was drawn or uploaded, and a SHA-256 of all of it with the image. The screen says so before she signs. Nobody changes it afterwards, and a change made in the database shows in the record.
- **The record** is a PDF with the text, the data and the signature. The athlete's account and the admins open it. It stays after the permission is withdrawn, with the date, and it does not say what it is worth before the law.
- **The signature is a file of its own private bucket** (`image-signatures`), where only the server writes. The account that signed and the admins read it; coaches do not. It signs one answer and nothing else.
- **Coaches do not see it**, and are not asked for their own image. Both are [open topics](/project/open-topics/).
- The rules live in the database: `image_authorizations` only grows, its trigger writes who and when, and `image_use_state()` says what counts.

## Consequences

- **The app cannot prove who answers.** The account belongs to the athlete and the guardian has none (ADR-0006), so the athlete could sign for her guardian. The owner chose not to add a code sent to the guardian's email (log L95). Whether the signature is enough is for the lawyer.
- **The text is provisional**, like the terms: publishing the reviewed one is a new version of each, and everybody answers and signs again.
- **One permission covers social media, the website and advertising.** If the lawyer asks for one apart for advertising, it is another document of the same kind of table.
- **How long it is kept:** the answers and their signatures stay while the account exists, also when she is retired, and go away with it, like the acceptances. The hourly job deletes the files that are left (ADR-0028). What must be kept as proof afterwards is for the lawyer.
- The app does not know which photos are published: taking them down is done by the academy.
- No artboard covers it: it reuses the terms sheet, the options of "elegir plan" and the cards of the record (ADR-0030).
