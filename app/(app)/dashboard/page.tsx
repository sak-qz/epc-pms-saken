import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSilverBook, normalizeClause } from "@/lib/clauses";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("contract_clauses").select("*");

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Dashboard</CardTitle>
          <CardDescription>Unable to load `contract_clauses`.</CardDescription>
        </CardHeader>
        <CardContent>
          <pre className="overflow-auto rounded-md border bg-muted/30 p-3 text-xs">
            {error.message}
          </pre>
        </CardContent>
      </Card>
    );
  }

  const clauses = (data ?? []).map((row) =>
    normalizeClause(row as Record<string, unknown>),
  );
  const silver = clauses.filter(isSilverBook);
  const rows = silver.length ? silver : clauses;

  const firstTab = rows[0]?.id?.toString() ?? "none";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="text-lg font-semibold">Silver Book Dashboard</div>
          <div className="text-sm text-muted-foreground">
            Live data from Supabase table <code>contract_clauses</code>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary">{rows.length} clauses</Badge>
          {silver.length ? <Badge>Silver Book</Badge> : <Badge>All</Badge>}
        </div>
      </div>

      {rows.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>No clauses found</CardTitle>
            <CardDescription>
              Add rows to <code>contract_clauses</code> in Supabase.
            </CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <Tabs defaultValue={firstTab} className="space-y-4">
          <TabsList className="h-auto w-full flex-wrap justify-start">
            {rows.map((c, idx) => {
              const label = c.number ?? c.title ?? `Clause ${idx + 1}`;
              const value = c.id?.toString() ?? String(idx);
              return (
                <TabsTrigger key={value} value={value} className="text-left">
                  <span className="max-w-[18ch] truncate">{label}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {rows.map((c, idx) => {
            const value = c.id?.toString() ?? String(idx);
            return (
              <TabsContent key={value} value={value} className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex flex-wrap items-center gap-2">
                      <span>{c.number ? `Clause ${c.number}` : "Clause"}</span>
                      {c.book ? (
                        <Badge variant="secondary">{c.book}</Badge>
                      ) : null}
                    </CardTitle>
                    {c.title ? (
                      <CardDescription>{c.title}</CardDescription>
                    ) : null}
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {c.body ? (
                      <div className="whitespace-pre-wrap leading-7">
                        {c.body}
                      </div>
                    ) : (
                      <div className="text-sm text-muted-foreground">
                        No clause body field detected. Showing raw row below.
                      </div>
                    )}

                    <div className="rounded-md border">
                      <Table>
                        <TableBody>
                          {Object.entries(c.raw).map(([k, v]) => (
                            <TableRow key={k}>
                              <TableCell className="w-[220px] font-mono text-xs">
                                {k}
                              </TableCell>
                              <TableCell className="text-xs">
                                {typeof v === "string" || typeof v === "number"
                                  ? String(v)
                                  : JSON.stringify(v)}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            );
          })}
        </Tabs>
      )}
    </div>
  );
}

