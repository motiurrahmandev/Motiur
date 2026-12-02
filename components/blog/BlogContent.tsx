
import type { BlogBlock } from "@/data/blogs";

type Props = {
  content: BlogBlock[];
};

export default function BlogContent({ content }: Props) {
  return (
    <div className="space-y-6">
      {content.map((block, index) => {
        switch (block.type) {
          case "heading":
            if (block.level === 3) {
              return (
                <h3
                  key={index}
                  className="pt-4 text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
                >
                  {block.text}
                </h3>
              );
            }

            return (
              <h2
                key={index}
                className="border-b border-border pb-3 pt-8 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
              >
                {block.text}
              </h2>
            );

          case "paragraph":
            return (
              <p
                key={index}
                className="text-base leading-8 text-muted sm:text-lg sm:leading-9"
              >
                {block.text}
              </p>
            );

          case "code":
            return (
              <div
                key={index}
                className="my-6 overflow-hidden rounded-xl border border-border bg-foreground/[0.04]"
              >
                <div className="flex items-center justify-between border-b border-border px-4 py-3">
                  <div className="flex gap-1.5">
                    <span className="size-2.5 rounded-full bg-red-400" />
                    <span className="size-2.5 rounded-full bg-yellow-400" />
                    <span className="size-2.5 rounded-full bg-green-400" />
                  </div>

                  <span className="text-xs uppercase tracking-wider text-muted">
                    {block.language ?? "code"}
                  </span>
                </div>

                <pre className="overflow-x-auto p-5 text-sm leading-7">
                  <code>{block.text}</code>
                </pre>
              </div>
            );

          case "list":
            return (
              <ul
                key={index}
                className="space-y-3 pl-1"
              >
                {block.items?.map((item, itemIndex) => (
                  <li
                    key={itemIndex}
                    className="flex gap-3 text-base leading-7 text-muted sm:text-lg"
                  >
                    <span className="mt-3 size-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );

          case "note":
            return (
              <aside
                key={index}
                className="rounded-r-xl border-l-2 border-accent bg-accent/10 p-5"
              >
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-foreground">
                  Note
                </p>
                <p className="text-sm leading-7 text-muted sm:text-base">
                  {block.text}
                </p>
              </aside>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
