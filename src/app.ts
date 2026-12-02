import express, { type Request, type Response } from 'express';

export const app = express();

app.use(express.json());

// (Do not modify) Health check endpoint
app.get('/health', function (_, res) {
  res.sendStatus(200);
});

/**
 * Parse a single query-string operand into a finite number.
 * Returns null when the value is missing, empty/whitespace, repeated
 * (array), or not a valid finite number (e.g. "foo", "1abc", "Infinity").
 */
function parseOperand(value: unknown): number | null {
  if (typeof value !== 'string' || value.trim() === '') {
    return null;
  }
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
}

/**
 * Read and validate `a` and `b` from the query string.
 * Sends a 400 { error: 'Invalid operands' } and returns null if either is invalid.
 */
function getOperands(req: Request, res: Response): { a: number; b: number } | null {
  const a = parseOperand(req.query.a);
  const b = parseOperand(req.query.b);
  if (a === null || b === null) {
    res.status(400).json({ error: 'Invalid operands' });
    return null;
  }
  return { a, b };
}

app.get('/api/v1/add', function (req, res) {
  const ops = getOperands(req, res);
  if (!ops) return;
  res.status(200).json({ result: ops.a + ops.b });
});

app.get('/api/v1/subtract', function (req, res) {
  const ops = getOperands(req, res);
  if (!ops) return;
  res.status(200).json({ result: ops.a - ops.b });
});

app.get('/api/v1/multiply', function (req, res) {
  const ops = getOperands(req, res);
  if (!ops) return;
  res.status(200).json({ result: ops.a * ops.b });
});

app.get('/api/v1/divide', function (req, res) {
  const ops = getOperands(req, res);
  if (!ops) return;
  if (ops.b === 0) {
    res.status(400).json({ error: 'Division by zero' });
    return;
  }
  res.status(200).json({ result: ops.a / ops.b });
});
