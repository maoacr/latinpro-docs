---
title: Índice de ADR
description: Architecture Decision Records de LatinPro.
sidebar:
  order: 0
---

Cada decisión técnica tiene un Architecture Decision Record (ADR).

## Convenciones

- Nombre de archivo: `NNNN-titulo-corto.md` (con ceros a la izquierda, nunca se reutiliza).
- Estado: `Propuesto`, `Aceptado`, `Reemplazado por ADR-NNNN` u `Obsoleto`.
- Un ADR aceptado cambia solo con una entrada del [Registro de requerimientos](/es/log/), nombrada en el ADR junto a lo que cambió. Una decisión que se reemplaza completa crea un ADR nuevo que reemplaza al anterior.
- Lo que un ADR decide y la app todavía no hace se marca "todavía sin construir".
- Cada ADR nombra su topic key de Engram para mantener memoria y docs sincronizados.
- Cada ADR existe en inglés (`decisions/`) y en español (`es/decisions/`), con el mismo nombre de archivo.

## Plantilla

```text
---
title: 'ADR-NNNN: Título'
description: Resumen de una línea.
---

- **Estado**: Propuesto | Aceptado | Reemplazado por ADR-NNNN
- **Fecha**: AAAA-MM-DD
- **Engram**: latinpro/<tema>

## Contexto
## Decisión
## Consecuencias
```

## Registros

| ADR | Título | Estado |
| --- | --- | --- |
| [0001](/es/decisions/0001-multi-repo-umbrella/) | Folder paraguas multi-repo | Aceptado |
| [0002](/es/decisions/0002-pnpm/) | pnpm como package manager | Aceptado |
| [0003](/es/decisions/0003-starlight-docs/) | Astro Starlight para la documentación | Aceptado |
| [0004](/es/decisions/0004-bilingual-docs/) | Documentación bilingüe (inglés y español) | Aceptado |
| [0005](/es/decisions/0005-public-landing-entry/) | Landing pública como punto de entrada | Aceptado |
| [0006](/es/decisions/0006-admin-provisioned-accounts/) | Cuentas creadas por el admin y formato de usuario | Aceptado |
| [0007](/es/decisions/0007-document-as-password/) | Documento de identidad como contraseña permanente | Aceptado (riesgo aceptado) |
| [0008](/es/decisions/0008-disciplines-gymnastics-first/) | Disciplinas — primero gimnasia, porras después | Aceptado |
| [0009](/es/decisions/0009-modalities-levels-packages/) | Modalidades, niveles y paquetes de clases | Aceptado |
| [0010](/es/decisions/0010-schedules-and-reminders/) | Horarios de grupos y recordatorios de clases | Aceptado |
| [0011](/es/decisions/0011-colombia-cop/) | País y moneda — Colombia, COP | Aceptado |
| [0012](/es/decisions/0012-manual-payments-receipts/) | Pagos manuales por transferencia y comprobante | Aceptado |
| [0013](/es/decisions/0013-plan-selection-and-attendance/) | Selección de plan por la deportista y asistencia | Aceptado |
| [0014](/es/decisions/0014-file-storage-retention/) | Almacenamiento, compresión y retención de archivos | Aceptado |
| [0015](/es/decisions/0015-supabase-auth/) | Supabase Auth con login por usuario | Aceptado |
| [0016](/es/decisions/0016-supabase-postgres/) | Postgres de Supabase como base de datos principal | Aceptado |
| [0017](/es/decisions/0017-vercel-deploy/) | Deploy en Vercel | Aceptado |
| [0018](/es/decisions/0018-nextjs-app-router/) | Next.js App Router para la PWA | Aceptado |
| [0019](/es/decisions/0019-docs-on-vercel/) | Sitio de docs desplegado en Vercel | Aceptado |
| [0020](/es/decisions/0020-supabase-environments/) | Proyectos de Supabase separados para producción y desarrollo | Aceptado |
| [0021](/es/decisions/0021-terms-and-data-consent/) | Términos y autorización de datos en el primer login | Aceptado |
| [0022](/es/decisions/0022-first-login-onboarding/) | Onboarding del primer login — autorización y después datos personales | Aceptado |
| [0023](/es/decisions/0023-phase-1-scope/) | Alcance de la fase 1 | Aceptado |
| [0024](/es/decisions/0024-tailwind-shadcn/) | Tailwind CSS y shadcn/ui | Aceptado |
| [0025](/es/decisions/0025-testing-and-ci/) | Estrategia de pruebas y CI | Aceptado |
| [0026](/es/decisions/0026-accessibility-wcag-aa/) | Accesibilidad: WCAG 2.2 AA | Aceptado |
| [0027](/es/decisions/0027-offline-support/) | Soporte sin conexión | Aceptado |
| [0028](/es/decisions/0028-scheduled-jobs/) | Tareas programadas con pg_cron de Supabase | Aceptado |
| [0029](/es/decisions/0029-landing-seo/) | SEO de la landing | Aceptado |
| [0030](/es/decisions/0030-claude-design-system/) | Sistema de diseño desde Claude Design | Aceptado |
| [0031](/es/decisions/0031-design-system-adjustments/) | Tokens del sistema de diseño y ajustes | Aceptado |
| [0032](/es/decisions/0032-supabase-ipv4/) | Conexiones a Supabase por IPv4 | Aceptado |
| [0033](/es/decisions/0033-athlete-documents/) | Módulo de documentos | Aceptado |
| [0034](/es/decisions/0034-bre-b-transfer-key/) | Llave Bre-B para transferencias | Aceptado |
| [0035](/es/decisions/0035-my-account-module/) | Módulo "Mi cuenta" para cada rol | Aceptado |
| [0036](/es/decisions/0036-design-review-decisions/) | Decisiones de la revisión del diseño de gestión | Aceptado |
| [0037](/es/decisions/0037-manual-payments-credits-charge/) | Pagos manuales, créditos de personalizados y cobro mensual | Aceptado |
| [0038](/es/decisions/0038-hours-closures-personalized-booking/) | Horario de la academia, cierres y reserva de personalizadas | Aceptado |
| [0039](/es/decisions/0039-notices-and-web-push/) | Avisos y Web Push | Aceptado |
| [0040](/es/decisions/0040-photos-and-videos/) | Permiso para publicar fotos y videos | Aceptado |
| [0041](/es/decisions/0041-speed/) | Velocidad, esquemas de carga y lo que se guarda | Aceptado |
| [0042](/es/decisions/0042-compact-scale/) | Escala compacta | Aceptado |
