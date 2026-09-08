import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const publicDir = path.resolve(__dirname, 'public');

// Garante que o diretório public existe
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

// 1. Copia imagens da raiz do projeto para o diretório public se existirem
const rootFiles = ['imagem 1.jpg', 'imagem 2.avif', 'imagem2'];
rootFiles.forEach(file => {
  const src = path.join(__dirname, file);
  const dest = path.join(publicDir, file);
  if (fs.existsSync(src)) {
    try {
      fs.copyFileSync(src, dest);
      console.log(`[Asset Copier] Copiado ${file} -> public/${file}`);
    } catch (err) {
      console.error(`[Asset Copier] Erro ao copiar ${file}:`, err);
    }
  }
});

// 2. Busca o logo 3D gerado no diretório de artefatos do sistema
const brainDir = 'C:\\Users\\paulo\\.gemini\\antigravity-ide\\brain\\1eef95bb-8ee7-40f8-a187-cbe584160ba6';
if (fs.existsSync(brainDir)) {
  const files = fs.readdirSync(brainDir);
  const logoFile = files.find(f => f.startsWith('logo_3d_') && f.endsWith('.png'));
  if (logoFile) {
    const srcLogo = path.join(brainDir, logoFile);
    const destLogoPng = path.join(publicDir, 'logo_3d.png');
    const destLogoJpg = path.join(publicDir, 'imagem 1.jpg');
    try {
      fs.copyFileSync(srcLogo, destLogoPng);
      fs.copyFileSync(srcLogo, destLogoJpg);
      console.log(`[Asset Copier] Logo 3D copiado com sucesso para public/logo_3d.png e public/imagem 1.jpg`);
    } catch (err) {
      console.error(`[Asset Copier] Erro ao copiar logo 3D:`, err);
    }
  }
}

// 3. Cria um SVG 3D Fallback em vector-art caso nenhuma imagem PNG/JPG esteja disponível
const svg3dContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <defs>
    <radialGradient id="bgGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fff5f7" />
      <stop offset="100%" stop-color="#fce7f3" />
    </radialGradient>
    <linearGradient id="gold3d" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fef08a" />
      <stop offset="50%" stop-color="#f59e0b" />
      <stop offset="100%" stop-color="#b45309" />
    </linearGradient>
    <linearGradient id="choc3d" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#78350f" />
      <stop offset="50%" stop-color="#451a03" />
      <stop offset="100%" stop-color="#270a00" />
    </linearGradient>
    <linearGradient id="pink3d" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f472b6" />
      <stop offset="50%" stop-color="#ec4899" />
      <stop offset="100%" stop-color="#be185d" />
    </linearGradient>
    <filter id="shadow3d" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="3" dy="8" stdDeviation="6" flood-color="#451a03" flood-opacity="0.35" />
    </filter>
  </defs>
  <circle cx="100" cy="100" r="90" fill="url(#bgGlow)" stroke="url(#gold3d)" stroke-width="6" filter="url(#shadow3d)" />
  <g filter="url(#shadow3d)">
    <path d="M 60 135 L 70 165 L 130 165 L 140 135 Z" fill="url(#gold3d)" />
    <path d="M 50 135 Q 100 120 150 135 Q 155 110 140 95 Q 100 80 60 95 Q 45 110 50 135 Z" fill="url(#pink3d)" />
    <path d="M 65 100 Q 100 70 135 100 Q 140 75 125 60 Q 100 40 75 60 Q 60 75 65 100 Z" fill="url(#choc3d)" />
    <circle cx="100" cy="45" r="14" fill="url(#pink3d)" />
    <circle cx="96" cy="41" r="4" fill="#ffffff" opacity="0.8" />
  </g>
</svg>`;

fs.writeFileSync(path.join(publicDir, 'logo_3d.svg'), svg3dContent, 'utf-8');
console.log(`[Asset Copier] SVG 3D Fallback gerado em public/logo_3d.svg`);
