/**
 * Écrit src/app/logos.ts : les tracés SVG des logos de technologies, tirés du paquet `simple-icons` (licence CC0).
 * On n'embarque que les logos listés ici (pas les 3 000 du paquet) et le site n'a aucune requête externe pour les afficher.
 * Usage : node scripts/generer-logos.mjs   (après `npm install`)
 * Une technologie sans logo dans simple-icons (Java, SQL Server, Playwright, Karma...) est affichée avec un monogramme (voir app.component).
 */
import fs from 'node:fs';
import * as si from 'simple-icons';

// clé utilisée dans app.component.ts -> slug simple-icons
const LOGOS = {
  javascript: 'javascript',
  typescript: 'typescript',
  java: 'openjdk',
  php: 'php',
  html: 'html5',
  css: 'css',
  angular: 'angular',
  react: 'react',
  vue: 'vuedotjs',
  quasar: 'quasar',
  astro: 'astro',
  preact: 'preact',
  tailwind: 'tailwindcss',
  primeng: 'primeng',
  chartjs: 'chartdotjs',
  electron: 'electron',
  capacitor: 'capacitor',
  jquery: 'jquery',
  node: 'nodedotjs',
  express: 'express',
  spring: 'springboot',
  django: 'django',
  jwt: 'jsonwebtokens',
  gemini: 'googlegemini',
  mysql: 'mysql',
  mongodb: 'mongodb',
  git: 'git',
  github: 'github',
  cloudflare: 'cloudflare',
  vitest: 'vitest',
  jasmine: 'jasmine',
  searchconsole: 'googlesearchconsole',
  appsscript: 'googleappsscript',
};

const parSlug = new Map(Object.values(si).filter((v) => v && typeof v === 'object' && v.slug).map((v) => [v.slug, v]));
const lignes = [];
for (const [cle, slug] of Object.entries(LOGOS)) {
  const icone = parSlug.get(slug);
  if (!icone) throw new Error(`logo introuvable dans simple-icons : ${slug}`);
  lignes.push(`  ${cle}: { titre: ${JSON.stringify(icone.title)}, chemin: ${JSON.stringify(icone.path)} },`);
}
fs.writeFileSync(
  new URL('../src/app/logos.ts', import.meta.url),
  `// Fichier généré par scripts/generer-logos.mjs (logos du paquet simple-icons, licence CC0) : ne pas modifier à la main.\nexport interface Logo {\n  titre: string;\n  /** Tracé SVG dans une boîte de 24 x 24. */\n  chemin: string;\n}\n\nexport const LOGOS: Record<string, Logo> = {\n${lignes.join('\n')}\n};\n`,
);
console.log(`${lignes.length} logos écrits dans src/app/logos.ts`);
