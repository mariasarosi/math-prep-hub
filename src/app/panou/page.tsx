import Link from "next/link";
import { BookOpen, Bot, ChartLine, Timer, Users, Video } from "lucide-react";
import { requireUser } from "@/lib/auth";

export default async function PanouPage() {
  const user = await requireUser();
  const isTeacher = user.role === "profesor";
  const firstName = user.name.split(" ")[0];

  const cards = isTeacher
    ? [
        { href: "/panou/ora-live", icon: Video, title: "Pornește o oră", text: "Creează o lecție live în care intră elevii." },
        { href: "/panou/resurse", icon: BookOpen, title: "Adaugă resurse", text: "Încarcă fișe, formule și teste pe capitole." },
        { href: "/panou/teste", icon: Timer, title: "Creează un test", text: "Test cronometrat, corectat de tine." },
        { href: "/panou/elevi", icon: Users, title: "Elevii mei", text: "Vezi lista de elevi și progresul fiecăruia." },
      ]
    : [
        { href: "/panou/ora-live", icon: Video, title: "Intră în oră", text: "Când profesorul pornește lecția, intri de aici." },
        { href: "/panou/resurse", icon: BookOpen, title: "Materiale", text: "Tot ce a pregătit profesorul, organizat." },
        { href: "/panou/teste", icon: Timer, title: "Testele mele", text: "Teste de rezolvat și punctajele primite." },
        { href: "/panou/asistent-ai", icon: Bot, title: "Întreabă asistentul", text: "Explicații pe baza materialelor." },
      ];

  return (
    <>
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-500 to-fuchsia-500 p-8 text-white shadow-xl shadow-brand-600/20 sm:p-10">
        <span className="pointer-events-none absolute -right-4 -bottom-10 font-display text-[10rem] leading-none text-white/10 select-none">
          ∑
        </span>
        <p className="text-sm font-medium text-white/80">{isTeacher ? "Panoul profesorului" : "Panoul elevului"}</p>
        <h1 className="mt-2 font-display text-4xl font-semibold">Salut, {firstName}!</h1>
        <p className="mt-3 max-w-lg text-white/85">
          {isTeacher
            ? "De aici organizezi orele, materialele și testele pentru elevii tăi."
            : "Aici găsești orele, materialele și testele tale. Spor la învățat!"}
        </p>
      </section>

      {!isTeacher && (
        <section className="mt-6 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-brand-100">
          <div className="flex items-center gap-3">
            <ChartLine className="size-5 text-brand-600" />
            <h2 className="font-semibold text-ink">Progresul tău în materie</h2>
          </div>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-brand-50">
            <div className="h-full w-0 rounded-full bg-gradient-to-r from-brand-500 to-fuchsia-500" />
          </div>
          <p className="mt-2 text-sm text-gray-500">Progresul va apărea aici în Etapa 3.</p>
        </section>
      )}

      <section className="mt-6 grid gap-4 sm:grid-cols-2">
        {cards.map(({ href, icon: Icon, title, text }) => (
          <Link
            key={href}
            href={href}
            className="group rounded-3xl bg-white p-6 shadow-sm ring-1 ring-brand-100 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-600/10"
          >
            <span className="mb-4 grid size-11 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
              <Icon className="size-5" />
            </span>
            <h3 className="font-semibold text-ink">{title}</h3>
            <p className="mt-1 text-sm text-gray-600">{text}</p>
          </Link>
        ))}
      </section>
    </>
  );
}
