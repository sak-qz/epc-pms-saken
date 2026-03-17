import { redirect } from "next/navigation";

import { AppShell } from "@/components/app/app-shell";
import { Button } from "@/components/ui/button";
import { createSupabaseServerClient } from "@/lib/supabase/server";

import { signOut } from "./actions";

export default async function AppLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  return (
    <AppShell
      userEmail={user.email}
      signOutForm={
        <form action={signOut}>
          <Button size="sm" variant="outline" type="submit">
            Sign out
          </Button>
        </form>
      }
    >
      {children}
    </AppShell>
  );
}

