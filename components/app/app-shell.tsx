import Link from "next/link";

import { SidebarNav } from "./sidebar-nav";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function AppShell({
  title,
  userEmail,
  signOutForm,
  children,
}: Readonly<{
  title?: string;
  userEmail?: string | null;
  signOutForm: React.ReactNode;
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-dvh bg-background">
      <aside className="hidden w-64 shrink-0 border-r bg-sidebar text-sidebar-foreground md:flex md:flex-col">
        <div className="flex h-14 items-center px-4">
          <Link href="/dashboard" className="text-sm font-semibold">
            EPC PMS Ecosystem
          </Link>
        </div>
        <Separator className="bg-sidebar-border" />
        <div className="flex-1">
          <SidebarNav />
        </div>
        <Separator className="bg-sidebar-border" />
        <div className="p-3 text-xs text-sidebar-foreground/70">
          {userEmail ?? "Signed in"}
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center justify-between gap-3 border-b px-4">
          <div className="flex items-center gap-2">
            <Sheet>
              <SheetTrigger
                render={
                  <Button variant="outline" size="sm" className="md:hidden" />
                }
              >
                Menu
              </SheetTrigger>
              <SheetContent side="left" className="w-72 p-0">
                <div className="flex h-14 items-center px-4">
                  <Link href="/dashboard" className="text-sm font-semibold">
                    EPC PMS Ecosystem
                  </Link>
                </div>
                <Separator />
                <SidebarNav />
                <Separator />
                <div className="p-3 text-xs text-muted-foreground">
                  {userEmail ?? "Signed in"}
                </div>
              </SheetContent>
            </Sheet>
            <div className="min-w-0">
              <div className="truncate text-sm font-medium">
                {title ?? "Dashboard"}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {signOutForm}
          </div>
        </header>

        <main className="min-w-0 flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}

