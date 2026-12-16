import { Timer } from "lucide-react";
import { ComingSoon, PageHeader } from "@/components/coming-soon";
import { requireUser } from "@/lib/auth";

export default async function Page() {
  const user = await requireUser();
  const isTeacher = user.role === "profesor";

  return (
    <>
      <PageHeader icon={Timer} title="Teste" subtitle="Teste cronometrate, corectate de profesor." />
      <ComingSoon
        stage={4}
        items={isTeacher ? ["Creezi teste cu timp limită.", "Le dai unui elev sau mai multora.", "Corectezi și încarci punctajul și observațiile."] : ["Rezolvi testul cu cronometrul pornit.", "Trimiți răspunsurile când termini.", "Vezi punctajul și observațiile profesorului."]}
      />
    </>
  );
}
