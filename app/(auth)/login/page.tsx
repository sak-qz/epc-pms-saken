import Link from "next/link";

import { signInWithEmail } from "./actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default async function LoginPage(props: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const searchParams = (await props.searchParams) ?? {};
  const sent = searchParams.sent === "1";
  const email =
    typeof searchParams.email === "string" ? searchParams.email : undefined;
  const next =
    typeof searchParams.next === "string" ? searchParams.next : "/dashboard";
  const error =
    typeof searchParams.error === "string" ? searchParams.error : undefined;

  return (
    <Card>
      <CardHeader className="space-y-1">
        <CardTitle className="text-xl">EPC PMS Ecosystem</CardTitle>
        <p className="text-sm text-muted-foreground">
          Sign in with an email magic link (Supabase).
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {error ? (
          <div className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
            {error}
          </div>
        ) : null}
        {sent ? (
          <div className="rounded-md border bg-muted/40 px-3 py-2 text-sm">
            Magic link sent{email ? ` to ${email}` : ""}. Check your inbox.
          </div>
        ) : null}

        <form className="space-y-3" action={signInWithEmail}>
          <input type="hidden" name="next" value={next} />
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="you@company.com"
              autoComplete="email"
              required
            />
          </div>
          <Button className="w-full" type="submit">
            Send magic link
          </Button>
        </form>

        <div className="text-xs text-muted-foreground">
          By continuing, you agree to your organization’s access policies.
        </div>

        <div className="text-xs">
          <Link className="underline underline-offset-4" href="/dashboard">
            Go to dashboard
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

