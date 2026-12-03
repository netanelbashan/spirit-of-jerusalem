import { useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { InquiriesPanel, MessagesPanel } from "@/components/admin/InquiriesPanel";
import { OrdersPanel } from "@/components/admin/OrdersPanel";
import { ProductsPanel } from "@/components/admin/ProductsPanel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Studio admin — Spirit of Jerusalem" },
      { name: "description", content: "Manage products, stock, orders and inquiries." },
      { property: "og:title", content: "Studio admin — Spirit of Jerusalem" },
      { property: "og:description", content: "Manage products, stock, orders and inquiries." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Admin,
});

function Admin() {
  const { user } = Route.useRouteContext();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // The page only decides what to show; every table and file is protected by the admin role in the database.
  const { data: isAdmin, isPending } = useQuery({
    queryKey: ["admin", "role", user.id],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("has_role", { _user_id: user.id, _role: "admin" });
      if (error) throw new Error(error.message);
      return data;
    },
  });

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    void navigate({ to: "/auth", replace: true });
  }

  const tab = "cursor-pointer rounded-none border-b border-transparent px-0 py-3 text-xs tracking-[0.14em] uppercase data-[state=active]:border-navy data-[state=active]:bg-transparent data-[state=active]:shadow-none";

  return (
    <div className="mx-auto max-w-6xl px-5 pt-14 md:px-10" dir="ltr">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Studio</p>
          <h1 className="mt-3 text-5xl">Admin</h1>
        </div>
        <div className="text-end text-sm text-muted-foreground">
          <p>{user.email}</p>
          <button type="button" className="link-line mt-1 cursor-pointer text-xs tracking-[0.14em] uppercase" onClick={() => void signOut()}>
            Sign out
          </button>
        </div>
      </div>

      {isPending ? (
        <p className="mt-16 text-muted-foreground">Loading…</p>
      ) : !isAdmin ? (
        <div className="mt-16 border border-border bg-card p-10 text-center">
          <h2 className="text-3xl">This account does not manage the studio</h2>
          <p className="mt-3 text-muted-foreground">Sign in with the studio's admin account to continue.</p>
        </div>
      ) : (
        <Tabs defaultValue="products" className="mt-10">
          <TabsList className="h-auto w-full justify-start gap-8 rounded-none border-b border-border bg-transparent p-0">
            <TabsTrigger value="products" className={tab}>
              Products
            </TabsTrigger>
            <TabsTrigger value="orders" className={tab}>
              Orders
            </TabsTrigger>
            <TabsTrigger value="inquiries" className={tab}>
              Inquiries
            </TabsTrigger>
            <TabsTrigger value="messages" className={tab}>
              Messages
            </TabsTrigger>
          </TabsList>
          <TabsContent value="products" className="pt-10">
            <ProductsPanel />
          </TabsContent>
          <TabsContent value="orders" className="pt-10">
            <OrdersPanel />
          </TabsContent>
          <TabsContent value="inquiries" className="pt-10">
            <InquiriesPanel />
          </TabsContent>
          <TabsContent value="messages" className="pt-10">
            <MessagesPanel />
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
