import { env } from 'node:process';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

const base = env.BASE_PATH?.replace(/^\/+|\/+$/g, '') || undefined;

if (
	base
		?.split('/')
		.some((segment) => !/^[A-Za-z0-9_.-]+$/.test(segment) || segment === '.' || segment === '..')
) {
	throw new Error('BASE_PATH must contain URL path segments such as /mylair');
}

export default defineConfig({
	server: {
		host: '127.0.0.1',
		port: 5174,
		strictPort: true,
		forwardConsole: { unhandledErrors: true, logLevels: ['warn', 'error'] },
	},
	preview: { host: '127.0.0.1', port: 4174, strictPort: true },
	plugins: [
		tailwindcss(),
		sveltekit({
			adapter: adapter({ pages: 'dist', assets: 'dist', precompress: true, strict: true }),
			paths: { base: base ? `/${base}` : '' },
		}),
	],
});
