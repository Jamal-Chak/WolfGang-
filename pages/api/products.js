import { readFileSync } from 'fs';
import { join } from 'path';

export default function handler(req, res) {
  const f = join(process.cwd(), 'data', 'products.json');
  try {
    const raw = readFileSync(f, 'utf8');
    const data = JSON.parse(raw);
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load products' });
  }
}
