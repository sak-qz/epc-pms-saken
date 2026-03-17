import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FidicEmailPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>FIDIC Email</CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        Coming next: structured FIDIC correspondence drafting, templates, and
        traceability to clauses.
      </CardContent>
    </Card>
  );
}

