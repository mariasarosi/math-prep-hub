import { BookOpen } from "lucide-react";
import { ComingSoon, PageHeader } from "@/components/coming-soon";
import { requireUser } from "@/lib/auth";

export default async function Page() {
  const user = await requireUser();
  const isTeacher = user.role === "profesor";

  return (
    <>
      <PageHeader icon={BookOpen} title="Resurse" subtitle="Materialele de studiu, organizate pe clase și capitole." />
      <ComingSoon
        stage={2}
        items={isTeacher ? ["Încarci fișe, PDF-uri, formule și teste rezolvate.", "Le organizezi pe clase, capitole și lecții.", "Modifici sau ștergi oricând orice material."] : ["Găsești toate materialele puse de profesor.", "Le cauți rapid după capitol sau lecție.", "Formulele se văd frumos, scrise matematic."]}
      />
    </>
  );
}
