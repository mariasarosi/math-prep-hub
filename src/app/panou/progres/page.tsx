import { ChartLine } from "lucide-react";
import { ComingSoon, PageHeader } from "@/components/coming-soon";
import { requireUser } from "@/lib/auth";

export default async function Page() {
  const user = await requireUser();
  const isTeacher = user.role === "profesor";

  return (
    <>
      <PageHeader icon={ChartLine} title="Progres" subtitle="Cât din materie a fost parcurs și cât mai rămâne." />
      <ComingSoon
        stage={3}
        items={isTeacher ? ["Bifezi lecțiile parcurse cu fiecare elev.", "Vezi progresul fiecărui elev pe capitole.", "Urmărești rezultatele la teste în timp."] : ["Vezi ce procent din materie ai parcurs.", "Vezi ce capitole mai ai de făcut.", "Urmărești cum îți cresc punctajele la teste."]}
      />
    </>
  );
}
