import WorkshopGrid from "@/components/kazart/WorkshopGrid";
import { workshops } from "@/data/workshops";

export default function AteliersPage() {
  return (
    <main className="pt-6">
      <WorkshopGrid items={workshops} />
    </main>
  );
}
