import { Video } from "lucide-react";
import { ComingSoon, PageHeader } from "@/components/coming-soon";
import { requireUser } from "@/lib/auth";

export default async function Page() {
  const user = await requireUser();
  const isTeacher = user.role === "profesor";

  return (
    <>
      <PageHeader icon={Video} title="Ora live" subtitle="Lecții video direct în aplicație, fără linkuri Google Meet." />
      <ComingSoon
        stage={5}
        items={isTeacher ? ["Pornești ora cu un singur buton.", "Elevii intră direct din aplicație.", "Video, sunet și partajare de ecran."] : ["Când începe ora, apare butonul „Intră în oră”.", "Nu mai ai nevoie de linkuri pe chat.", "Vezi și auzi profesorul, poți partaja ecranul."]}
      />
    </>
  );
}
