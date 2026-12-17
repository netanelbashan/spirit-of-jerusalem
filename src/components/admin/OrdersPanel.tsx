import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const KEY = ["admin", "orders"];
const STATUSES = ["awaiting_payment", "paid", "shipped", "completed", "cancelled"];

export function statusLabel(status: string): string {
  return status.replace(/_/g, " ");
}

export function OrdersPanel() {
  const queryClient = useQueryClient();
  const { data: orders, isPending } = useQuery({
    queryKey: KEY,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("orders")
        .select("*, order_items(id, product_name, unit_price_ils, quantity)")
        .order("created_at", { ascending: false })
        .limit(200);
      if (error) throw new Error(error.message);
      return data;
    },
  });

  const setStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { error } = await supabase.from("orders").update({ status }).eq("id", id);
      if (error) throw new Error(error.message);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
    onError: (error) => toast.error(error.message),
  });

  return (
    <div>
      <h2 className="text-3xl">Orders</h2>
      {isPending ? (
        <p className="mt-8 text-muted-foreground">Loading…</p>
      ) : !orders || orders.length === 0 ? (
        <p className="mt-8 text-muted-foreground">No orders yet.</p>
      ) : (
        <ul className="mt-8 space-y-6">
          {orders.map((order) => (
            <li key={order.id} className="border border-border bg-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-serif text-2xl">{order.order_number}</p>
                  <p className="text-xs text-muted-foreground">{new Date(order.created_at).toLocaleString("en-GB")}</p>
                </div>
                <label className="text-xs tracking-[0.12em] text-muted-foreground uppercase">
                  Status
                  <select
                    value={order.status}
                    className="ms-3 cursor-pointer border border-input bg-transparent px-2 py-1.5 text-base text-foreground normal-case"
                    onChange={(event) => setStatus.mutate({ id: order.id, status: event.target.value })}
                  >
                    {STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {statusLabel(status)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="mt-5 grid gap-6 text-sm md:grid-cols-2">
                <div className="space-y-1">
                  <p className="font-medium">{order.customer_name}</p>
                  <p>
                    <a href={`mailto:${order.customer_email}`} className="link-line">
                      {order.customer_email}
                    </a>{" "}
                    · {order.customer_phone}
                  </p>
                  <p className="text-muted-foreground">
                    {order.address_line}, {order.city} {order.postal_code ?? ""}, {order.country}
                  </p>
                  {order.notes && <p className="mt-2 text-muted-foreground italic">“{order.notes}”</p>}
                </div>
                <div>
                  <ul className="divide-y divide-border border-y border-border">
                    {order.order_items.map((item) => (
                      <li key={item.id} className="flex justify-between gap-4 py-2">
                        <span>
                          {item.product_name} × {item.quantity}
                        </span>
                        <span>₪{item.unit_price_ils * item.quantity}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 flex justify-between font-serif text-xl">
                    <span>Total</span>
                    <span>₪{order.total_ils}</span>
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
