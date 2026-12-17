import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const INQUIRIES = ["admin", "inquiries"];
const MESSAGES = ["admin", "messages"];
const STATUSES = ["new", "in_progress", "done"];

function StatusSelect({ value, onChange }: { value: string; onChange: (status: string) => void }) {
  return (
    <label className="text-xs tracking-[0.12em] text-muted-foreground uppercase">
      Status
      <select
        value={value}
        className="ms-3 cursor-pointer border border-input bg-transparent px-2 py-1.5 text-base text-foreground normal-case"
        onChange={(event) => onChange(event.target.value)}
      >
        {STATUSES.map((status) => (
          <option key={status} value={status}>
            {status.replace(/_/g, " ")}
          </option>
        ))}
      </select>
    </label>
  );
}

export function InquiriesPanel() {
  const queryClient = useQueryClient();
  const { data: inquiries, isPending } = useQuery({
    queryKey: INQUIRIES,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("custom_inquiries")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200);
      if (error) throw new Error(error.message);
      // Reference images are private: create short-lived links for the admin.
      return Promise.all(
        data.map(async (inquiry) => {
          if (inquiry.reference_image_paths.length === 0) return { ...inquiry, imageUrls: [] as string[] };
          const { data: signed } = await supabase.storage
            .from("inquiry-references")
            .createSignedUrls(inquiry.reference_image_paths, 3600);
          return { ...inquiry, imageUrls: (signed ?? []).flatMap((item) => (item.signedUrl ? [item.signedUrl] : [])) };
        }),
      );
    },
  });

  const setStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { error } = await supabase.from("custom_inquiries").update({ status }).eq("id", id);
      if (error) throw new Error(error.message);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: INQUIRIES }),
    onError: (error) => toast.error(error.message),
  });

  return (
    <div>
      <h2 className="text-3xl">Custom, kit and workshop inquiries</h2>
      {isPending ? (
        <p className="mt-8 text-muted-foreground">Loading…</p>
      ) : !inquiries || inquiries.length === 0 ? (
        <p className="mt-8 text-muted-foreground">No inquiries yet.</p>
      ) : (
        <ul className="mt-8 space-y-6">
          {inquiries.map((inquiry) => (
            <li key={inquiry.id} className="border border-border bg-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-serif text-2xl">{inquiry.name}</p>
                  <p className="text-xs text-muted-foreground">{new Date(inquiry.created_at).toLocaleString("en-GB")}</p>
                </div>
                <StatusSelect value={inquiry.status} onChange={(status) => setStatus.mutate({ id: inquiry.id, status })} />
              </div>
              <dl className="mt-5 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-[9rem_1fr]">
                <dt className="text-muted-foreground">Contact</dt>
                <dd>
                  <a href={`mailto:${inquiry.email}`} className="link-line">
                    {inquiry.email}
                  </a>
                  {inquiry.phone ? ` · ${inquiry.phone}` : ""}
                </dd>
                <dt className="text-muted-foreground">Piece</dt>
                <dd>{inquiry.desired_product}</dd>
                {inquiry.event_date && (
                  <>
                    <dt className="text-muted-foreground">Date</dt>
                    <dd>{inquiry.event_date}</dd>
                  </>
                )}
                {inquiry.budget && (
                  <>
                    <dt className="text-muted-foreground">Budget</dt>
                    <dd>{inquiry.budget}</dd>
                  </>
                )}
                {inquiry.materials && (
                  <>
                    <dt className="text-muted-foreground">Materials</dt>
                    <dd className="whitespace-pre-wrap">{inquiry.materials}</dd>
                  </>
                )}
                {inquiry.design_preferences && (
                  <>
                    <dt className="text-muted-foreground">Details</dt>
                    <dd className="whitespace-pre-wrap">{inquiry.design_preferences}</dd>
                  </>
                )}
              </dl>
              {inquiry.imageUrls.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-3">
                  {inquiry.imageUrls.map((url) => (
                    <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="block size-28 overflow-hidden bg-secondary">
                      <img src={url} alt="Reference" className="size-full object-cover" />
                    </a>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function MessagesPanel() {
  const queryClient = useQueryClient();
  const { data: messages, isPending } = useQuery({
    queryKey: MESSAGES,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("contact_messages")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200);
      if (error) throw new Error(error.message);
      return data;
    },
  });

  const setStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { error } = await supabase.from("contact_messages").update({ status }).eq("id", id);
      if (error) throw new Error(error.message);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: MESSAGES }),
    onError: (error) => toast.error(error.message),
  });

  return (
    <div>
      <h2 className="text-3xl">Contact messages</h2>
      {isPending ? (
        <p className="mt-8 text-muted-foreground">Loading…</p>
      ) : !messages || messages.length === 0 ? (
        <p className="mt-8 text-muted-foreground">No messages yet.</p>
      ) : (
        <ul className="mt-8 space-y-6">
          {messages.map((message) => (
            <li key={message.id} className="border border-border bg-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-serif text-2xl">{message.subject || "Message"}</p>
                  <p className="text-xs text-muted-foreground">
                    {message.name} ·{" "}
                    <a href={`mailto:${message.email}`} className="link-line">
                      {message.email}
                    </a>{" "}
                    · {new Date(message.created_at).toLocaleString("en-GB")}
                  </p>
                </div>
                <StatusSelect value={message.status} onChange={(status) => setStatus.mutate({ id: message.id, status })} />
              </div>
              <p className="mt-4 text-sm leading-relaxed whitespace-pre-wrap">{message.message}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
