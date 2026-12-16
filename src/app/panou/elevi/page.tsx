import { Users } from "lucide-react";
import { ComingSoon, PageHeader } from "@/components/coming-soon";
import { requireTeacher } from "@/lib/auth";

export default async function EleviPage() {
  await requireTeacher();

  return (
    <>
      <PageHeader icon={Users} title="Elevi" subtitle="Doar tu, ca profesor, vezi această pagină." />
      <ComingSoon
        stage={3}
        items={[
          "Lista tuturor elevilor cu cont în aplicație.",
          "Clasa și examenul pentru care se pregătește fiecare.",
          "Progresul și rezultatele la teste ale fiecărui elev.",
        ]}
      />
    </>
  );
}
