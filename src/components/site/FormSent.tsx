import { Sprig } from "./Botanical";

/** Replaces a form once it has been sent, and scrolls to itself so the confirmation is seen. */
export function FormSent({
  title,
  body,
  again,
  onAgain,
}: {
  title: string;
  body: string;
  again: string;
  onAgain: () => void;
}) {
  return (
    <div
      role="status"
      ref={(node) => node?.scrollIntoView({ block: "center" })}
      className="flex flex-col items-start justify-center rounded-3xl border border-border bg-card p-10 md:p-14"
    >
      <Sprig />
      <h3 className="mt-6 text-4xl">{title}</h3>
      <p className="mt-4 text-muted-foreground">{body}</p>
      <button type="button" className="btn btn-line mt-8" onClick={onAgain}>
        {again}
      </button>
    </div>
  );
}
