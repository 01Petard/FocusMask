/**
 * [INPUT]: Vite、Vue、Sharp 和扩展入口。
 * [OUTPUT]: 生成四档图标和 dist 发布目录。
 * [POS]: 打包前构建扩展。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import { build } from 'vite';
import vue from '@vitejs/plugin-vue';
import sharp from 'sharp';
import { mkdir, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
await mkdir('public/icons', { recursive: true });
const icon = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">
  <defs><linearGradient id="jade" x2=".85" y2="1">
    <stop stop-color="#10a48d"/><stop offset="1" stop-color="#03463f"/>
  </linearGradient></defs>
  <rect width="128" height="128" rx="30" fill="url(#jade)"/>
  <path d="M24 98V30Q24 22 32 22H95Q104 22 104 31T95 40H44V98Q44 107 34 107T24 98" fill="#fff"/>
  <path d="M40 55H65V75H40Z" fill="#fff"/>
  <path d="M65 55h10v10H65zM75 65h10v10H75zM85 55h10v10H85z" fill="#a1ffdb"/>
  <path d="M65 65h10v10H65zM75 55h10v10H75zM95 65h10v10H95z" fill="#48caa9"/>
  <path d="M62 69 107 85 89 91 102 105 93 113 80 98 73 113Z" fill="#ffde83" stroke="#06554d" stroke-width="5" stroke-linejoin="round"/>
</svg>`);
for (const size of [16, 32, 48, 128]) await sharp(icon).resize(size).png().toFile(`public/icons/${size}.png`);
await build({ plugins: [vue()], build: { outDir: 'dist', emptyOutDir: true, sourcemap: false, rollupOptions: { input: { popup: resolve('popup/index.html'), options: resolve('options/index.html'), background: resolve('src/background/index.ts') }, output: { entryFileNames: chunk => chunk.name === 'background' ? 'background.js' : 'assets/[name]-[hash].js' } } } });
await build({ publicDir: false, build: { outDir: 'dist', emptyOutDir: false, sourcemap: false, lib: { entry: resolve('src/content/index.ts'), name: 'FocusMaskContent', formats: ['iife'], fileName: () => 'content.js' } } });
await rm('dist/.DS_Store', { force: true });
