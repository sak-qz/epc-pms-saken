import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function RisksPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Risks</CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        Coming next: risk register, mitigation actions, owners, due dates, and
        reporting.
      </CardContent>
    </Card>
  );
}

