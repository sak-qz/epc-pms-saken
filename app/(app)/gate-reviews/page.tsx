import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function GateReviewsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Gate Reviews</CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        Coming next: stage-gate checklists, approvals, evidence packs, and audit
        trails.
      </CardContent>
    </Card>
  );
}

