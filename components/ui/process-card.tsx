import type { ProcessStep } from "@/data/data";

function ProcessCard({ item }: { item: ProcessStep }) {
  return (
    <article className="flex flex-col space-y-5 py-8 md:py-20">
      <span className="w-fit rounded-full border border-muted px-4 py-1 text-2xl font-bold">{item.number}</span>
      <div className="border-b-2 border-muted py-5 mask-r-from-80">
        <h3 className="text-3xl font-bold uppercase md:text-5xl lg:text-6xl">{item.title}</h3>
      </div>
      <p className="max-w-2xl pt-5 text-lg text-muted sm:text-xl md:text-2xl">{item.description}</p>
    </article>
  );
}

export default ProcessCard;
