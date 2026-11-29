// Build-time social cards (1200x630 PNG) in the site's type and colors.
// satori lays out text as SVG paths; sharp rasterizes and applies the duotone.
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { siteConfig, currentRole, location } from '../data/config';

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

const color = {
  bg: '#f6f5f1',
  ink: '#1a1a18',
  muted: '#6b6860',
  rule: 'rgba(26, 26, 24, 0.14)',
  accent: '#1f3d8a',
};

const fromRoot = (path: string) => resolve(process.cwd(), path);

let fonts: Promise<Parameters<typeof satori>[1]['fonts']> | undefined;
const loadFonts = () =>
  (fonts ??= Promise.all([
    ['Source Serif', 400, '@fontsource/source-serif-4/files/source-serif-4-latin-400-normal.woff'],
    ['Source Serif', 600, '@fontsource/source-serif-4/files/source-serif-4-latin-600-normal.woff'],
    ['Hanken Grotesk', 400, '@fontsource/hanken-grotesk/files/hanken-grotesk-latin-400-normal.woff'],
    ['Hanken Grotesk', 500, '@fontsource/hanken-grotesk/files/hanken-grotesk-latin-500-normal.woff'],
  ].map(async ([name, weight, file]) => ({
    name: name as string,
    weight: weight as 400 | 500 | 600,
    style: 'normal' as const,
    data: await readFile(fromRoot(`node_modules/${file}`)),
  }))));

/** Grayscale under one accent layer blended with `screen`, matching the CSS duotone. */
async function duotone(path: string, width: number, height: number) {
  const png = await sharp(path)
    .rotate()
    .resize(width, height, { fit: 'cover', position: 'attention' })
    .grayscale()
    .linear(1.08, -4)
    .composite([{ input: { create: { width, height, channels: 3, background: color.accent } }, blend: 'screen' }])
    .png()
    .toBuffer();
  return `data:image/png;base64,${png.toString('base64')}`;
}

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: (Node | string | false | undefined)[]): Node => ({
  type,
  props: { style: { display: 'flex', ...style }, children: children.filter(Boolean) },
});

const titleSize = (text: string, wide: boolean) => {
  const n = text.length * (wide ? 1 : 1.45);
  return n <= 34 ? 84 : n <= 60 ? 68 : n <= 90 ? 56 : 46;
};

export async function renderOg(opts: {
  kicker: string;
  title: string;
  /** Absolute path of an image to show at the right, duotoned. */
  image?: string;
  /** Square portrait instead of a full-height panel. */
  portrait?: boolean;
  footer?: string;
}) {
  const panelWidth = opts.image && !opts.portrait ? 440 : 0;
  const img = opts.image
    ? await duotone(opts.image, opts.portrait ? 300 : panelWidth, opts.portrait ? 300 : OG_HEIGHT)
    : undefined;

  const text = h(
    'div',
    { flexDirection: 'column', justifyContent: 'space-between', flexGrow: 1, height: '100%', padding: '64px 72px' },
    h(
      'div',
      {
        justifyContent: 'space-between',
        alignItems: 'baseline',
        paddingBottom: 22,
        borderBottom: `1px solid ${color.rule}`,
        fontFamily: 'Hanken Grotesk',
        fontSize: 26,
      },
      h('div', { color: color.ink, fontWeight: 500 }, siteConfig.name),
      h('div', { color: color.muted }, new URL(siteConfig.url).host),
    ),
    h(
      'div',
      { flexDirection: 'column' },
      h(
        'div',
        { alignItems: 'center', fontFamily: 'Hanken Grotesk', fontSize: 26, fontWeight: 500, color: color.accent, marginBottom: 22 },
        h('div', { width: 12, height: 12, borderRadius: 6, background: color.accent, marginRight: 14 }),
        opts.kicker,
      ),
      h(
        'div',
        {
          fontFamily: 'Source Serif',
          fontSize: titleSize(opts.title, !panelWidth),
          lineHeight: 1.1,
          letterSpacing: '-0.01em',
          color: color.ink,
          maxWidth: panelWidth ? 620 : opts.portrait ? 640 : 960,
        },
        opts.title,
      ),
    ),
    h('div', { fontFamily: 'Hanken Grotesk', fontSize: 24, color: color.muted }, opts.footer ?? `${currentRole} · ${location}`),
  );

  const tree = h(
    'div',
    { width: OG_WIDTH, height: OG_HEIGHT, background: color.bg, position: 'relative' },
    text,
    img && !opts.portrait && { type: 'img', props: { src: img, width: panelWidth, height: OG_HEIGHT, style: { flexShrink: 0 } } },
    img &&
      opts.portrait && {
        type: 'img',
        props: {
          src: img,
          width: 300,
          height: 300,
          style: { position: 'absolute', right: 72, top: 165, borderRadius: 4 },
        },
      },
  );

  const svg = await satori(tree as never, { width: OG_WIDTH, height: OG_HEIGHT, fonts: await loadFonts() });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: false }).toBuffer();
}

export const headshotSource = () => fromRoot('src/assets/dom-headshot.jpg');
