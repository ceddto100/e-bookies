// @ts-expect-error — Vite raw-import query, typed via src/env.d.ts
import csvText from './books.csv?raw';

export interface Book {
  id: number;
  slug: string;
  title: string;
  genre: string;
  tagline: string;
  description: string;
  pages: number;
  price: string;
  buyUrl: string;
  ctaLabel: string;
  coverImageUrl: string;
  gradient: string;
  accentHex: string;
}

/** Parses RFC 4180-style CSV text (quoted fields, embedded commas) into rows of cells. */
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (inQuotes) {
      if (char === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        field += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
    } else if (char === ',') {
      row.push(field);
      field = '';
    } else if (char === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (char === '\r') {
      // skip — \n handles the line break
    } else {
      field += char;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows.filter((r) => !(r.length === 1 && r[0] === ''));
}

const [header, ...dataRows] = parseCsv(csvText);

export const BOOKS: Book[] = dataRows.map((cols) => {
  const record: Record<string, string> = {};
  header.forEach((key, i) => {
    record[key.trim()] = (cols[i] ?? '').trim();
  });

  return {
    id: Number(record.id),
    slug: record.slug,
    title: record.title,
    genre: record.genre,
    tagline: record.tagline,
    description: record.description,
    pages: Number(record.pages),
    price: record.price,
    buyUrl: record.buyUrl,
    ctaLabel: record.ctaLabel,
    coverImageUrl: record.coverImageUrl,
    gradient: record.gradient,
    accentHex: record.accentHex,
  };
});
