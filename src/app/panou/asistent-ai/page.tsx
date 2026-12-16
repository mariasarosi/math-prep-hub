import { Bot } from "lucide-react";
import { ComingSoon, PageHeader } from "@/components/coming-soon";
import { requireUser } from "@/lib/auth";

export default async function Page() {
  const user = await requireUser();
  const isTeacher = user.role === "profesor";

  return (
    <>
      <PageHeader icon={Bot} title="Asistent AI" subtitle="Întrebări despre materie, cu răspunsuri pe baza materialelor." />
      <ComingSoon
        stage={6}
        items={isTeacher ? ["Asistentul învață din materialele încărcate de tine.", "Vezi ce întrebări pun elevii.", "Alegi ce materiale poate folosi."] : ["Pui o întrebare oricând înveți.", "Primești explicația și un exemplu de aplicare.", "Afli exact în ce material și la ce pagină e informația."]}
      />
    </>
  );
}
