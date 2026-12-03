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
  bg: '#08090a',
  ink: '#f7f8f8',
  muted: '#8a8f98',
  rule: 'rgba(255, 255, 255, 0.08)',
  accent: '#2563ff',
};

const fromRoot = (path: string) => resolve(process.cwd(), path);

let fonts: Promise<Parameters<typeof satori>[1]['fonts']> | undefined;
const loadFonts = () =>
  (fonts ??= Promise.all([
    ['Inter Tight', 700, '@fontsource/inter-tight/files/inter-tight-latin-700-normal.woff'],
    ['Inter Tight', 800, '@fontsource/inter-tight/files/inter-tight-latin-800-normal.woff'],
    ['Inter', 500, '@fontsource/inter/files/inter-latin-500-normal.woff'],
    ['Inter', 700, '@fontsource/inter/files/inter-latin-700-normal.woff'],
  ].map(async ([name, weight, file]) => ({
    name: name as string,
    weight: weight as 500 | 700 | 800,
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
        fontFamily: 'Inter',
        fontSize: 26,
      },
      h('div', { color: color.ink, fontWeight: 700, fontFamily: 'Inter Tight' }, siteConfig.name),
      h('div', { color: color.muted, fontWeight: 500 }, new URL(siteConfig.url).host),
    ),
    h(
      'div',
      { flexDirection: 'column' },
      h(
        'div',
        {
          alignItems: 'center',
          fontFamily: 'Inter',
          fontSize: 22,
          fontWeight: 500,
          color: color.accent,
          marginBottom: 22,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
        },
        h('div', { width: 12, height: 12, borderRadius: 4, background: color.accent, marginRight: 14 }),
        opts.kicker,
      ),
      h(
        'div',
        {
          fontFamily: 'Inter Tight',
          fontWeight: 700,
          fontSize: titleSize(opts.title, !panelWidth),
          lineHeight: 1.05,
          letterSpacing: '-0.04em',
          color: color.ink,
          maxWidth: panelWidth ? 620 : opts.portrait ? 640 : 960,
        },
        opts.title,
      ),
    ),
    h('div', { fontFamily: 'Inter', fontSize: 24, fontWeight: 500, color: color.muted }, opts.footer ?? `${currentRole} · ${location}`),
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
          style: { position: 'absolute', right: 72, top: 165, borderRadius: 14 },
        },
      },
  );

  const svg = await satori(tree as never, { width: OG_WIDTH, height: OG_HEIGHT, fonts: await loadFonts() });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: false }).toBuffer();
}

export const headshotSource = () => fromRoot('src/assets/dom-headshot.jpg');
