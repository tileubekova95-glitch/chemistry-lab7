import Link from "next/link";
import { ArrowLeft, FlaskConical, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="hero-mesh relative flex min-h-[70vh] items-center overflow-hidden py-16 text-white">
      <div className="grid-lines absolute inset-0 opacity-40" />
      <div className="container-x relative text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-teal-400 via-cyan-500 to-violet-600 shadow-xl">
          <FlaskConical className="h-8 w-8" />
        </div>
        <p className="mt-5 text-[11.5px] font-bold uppercase tracking-[0.2em] text-teal-300">404 · Бет табылмады</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Бұл ыдыс бос болып шықты</h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
          Сіз іздеген бет жоқ немесе мекенжай өзгерген. Басты бетке оралып, зертханалық жұмыстар
          тізімінен қажет материалды таңдаңыз.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link href="/" className="btn btn-primary">
            <ArrowLeft className="h-4 w-4" /> Басты бет
          </Link>
          <Link href="/zertkhanalyq-zhumystar" className="btn glass text-white hover:bg-white/15">
            <Search className="h-4 w-4" /> Жұмыстарды іздеу
          </Link>
        </div>
      </div>
    </div>
  );
}
