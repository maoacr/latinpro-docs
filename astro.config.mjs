// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: { en: 'LatinPro Docs', es: 'LatinPro Docs' },
			description:
				'Technical decisions and architecture for the LatinPro artistic gymnastics and cheerleading academy platform.',
			defaultLocale: 'root',
			locales: {
				root: { label: 'English', lang: 'en' },
				es: { label: 'Español', lang: 'es' },
			},
			sidebar: [
				{
					label: 'Project',
					translations: { es: 'Proyecto' },
					items: [{ autogenerate: { directory: 'project' } }],
				},
				{
					label: 'Architecture',
					translations: { es: 'Arquitectura' },
					items: [{ autogenerate: { directory: 'architecture' } }],
				},
				{
					label: 'Decisions (ADR)',
					translations: { es: 'Decisiones (ADR)' },
					items: [{ autogenerate: { directory: 'decisions' } }],
				},
				{
					label: 'Requirements log',
					translations: { es: 'Registro de requerimientos' },
					items: [{ autogenerate: { directory: 'log' } }],
				},
			],
		}),
	],
});
