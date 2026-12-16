import Link from "next/link";
import { BookOpen, Bot, ChartLine, Timer, Video } from "lucide-react";
import { Logo } from "@/components/logo";

const features = [
  { icon: Video, title: "Ore live în aplicație", text: "Intri în lecție cu un singur clic, fără linkuri trimise pe chat." },
  { icon: BookOpen, title: "Resurse organizate", text: "Fișe, formule și teste, ordonate pe capitole și clase." },
  { icon: ChartLine, title: "Progres vizibil", text: "Vezi cât din materie ai parcurs și cât mai ai." },
  { icon: Timer, title: "Teste cronometrate", text: "Teste cu timp, corectate de profesor, cu punctaj." },
  { icon: Bot, title: "Asistent AI", text: "Întrebi, primești explicația și afli unde e în materiale." },
];

export default function Home() {
  return (
    <div className="bg-grid relative flex-1 overflow-hidden">
      <div className="pointer-events-none absolute -top-40 -right-32 size-[32rem] rounded-full bg-fuchsia-300/30 blur-3xl" />
      <div className="pointer-events-none absolute top-60 -left-40 size-[28rem] rounded-full bg-brand-200/60 blur-3xl" />

      <header className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Logo />
        <Link
          href="/login"
          className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-brand-700 shadow-sm ring-1 ring-brand-100 hover:bg-brand-50"
        >
          Intră în cont
        </Link>
      </header>

      <main className="relative mx-auto max-w-6xl px-6 pt-12 pb-24">
        <section className="max-w-3xl">
          <p className="mb-4 inline-block rounded-full bg-brand-100 px-3 py-1 text-sm font-medium text-brand-700">
            Evaluarea Națională · Bacalaureat · Gimnaziu · Liceu
          </p>
          <h1 className="font-display text-5xl leading-tight font-semibold text-ink sm:text-6xl">
            Meditații de matematică,{" "}
            <span className="bg-gradient-to-r from-brand-600 to-fuchsia-500 bg-clip-text text-transparent">
              toate într-un loc
            </span>
            .
          </h1>
          <p className="mt-6 text-lg text-gray-600">
            Lecții live, materiale, teste și progres. Profesorul organizează totul, elevii învață fără să
            caute prin zeci de mesaje.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/login"
              className="rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-600/30 hover:bg-brand-700"
            >
              Începe acum
            </Link>
            <Link
              href="/inregistrare"
              className="rounded-full bg-white px-6 py-3 font-semibold text-ink ring-1 ring-gray-200 hover:bg-gray-50"
            >
              Creează cont de elev
            </Link>
          </div>
        </section>

        <section className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-3xl bg-white/80 p-6 shadow-sm ring-1 ring-brand-100 backdrop-blur">
              <span className="mb-4 grid size-11 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                <Icon className="size-5" />
              </span>
              <h3 className="font-semibold text-ink">{title}</h3>
              <p className="mt-1.5 text-sm text-gray-600">{text}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
