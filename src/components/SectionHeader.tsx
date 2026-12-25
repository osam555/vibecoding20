import type { SceneKind } from "@/components/scene/MiniScene";
import { PageHeader } from "@/components/scene/PageHeader";

export function SectionHeader({
  scene,
  eyebrow,
  title,
  description,
}: {
  scene: SceneKind;
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <PageHeader scene={scene} className="mb-10">
      {eyebrow && (
        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-accent">{eyebrow}</p>
      )}
      <h1 className="text-3xl font-black tracking-tight break-keep sm:text-4xl">{title}</h1>
      {description && <p className="mt-3 max-w-2xl leading-relaxed text-muted">{description}</p>}
    </PageHeader>
  );
}
