type AnyRecord = Record<string, unknown>;

export type ClauseView = {
  id?: string | number;
  book?: string;
  number?: string;
  title?: string;
  body?: string;
  raw: AnyRecord;
};

function firstString(obj: AnyRecord, keys: string[]): string | undefined {
  for (const k of keys) {
    const v = obj[k];
    if (typeof v === "string" && v.trim()) return v;
    if (typeof v === "number") return String(v);
  }
  return undefined;
}

export function normalizeClause(row: AnyRecord): ClauseView {
  const id = row.id;
  const book = firstString(row, ["book", "fidic_book", "contract_book"]);
  const number = firstString(row, [
    "clause_no",
    "clause_number",
    "number",
    "clause",
  ]);
  const title = firstString(row, ["title", "clause_title", "heading", "name"]);
  const body = firstString(row, [
    "body",
    "text",
    "clause_text",
    "content",
    "description",
  ]);

  return { id: typeof id === "string" || typeof id === "number" ? id : undefined, book, number, title, body, raw: row };
}

export function isSilverBook(clause: ClauseView) {
  const book = (clause.book ?? "").toLowerCase();
  return book.includes("silver");
}

