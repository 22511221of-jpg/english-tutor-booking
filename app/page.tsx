import Link from "next/link";
import { Avatar } from "@/components/Avatar";
import { TUTORS } from "@/lib/tutors";

export default function HomePage() {
  return (
    <div>
      <h1 className="mb-1 text-xl font-bold text-slate-900 animate-fade-in-up">
        講師を選ぶ
      </h1>
      <p className="mb-5 text-sm text-slate-500 animate-fade-in-up">
        気になる講師をタップして、空き時間を確認しましょう。
      </p>

      <ul className="space-y-3">
        {TUTORS.map((tutor, i) => (
          <li
            key={tutor.id}
            className="animate-fade-in-up"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <Link
              href={`/tutor/${tutor.id}`}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-transform duration-200 ease-out hover:scale-[1.02] hover:border-slate-300 active:scale-[0.98]"
            >
              <Avatar name={tutor.name} color={tutor.color} size={60} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-lg font-semibold text-slate-900">
                    {tutor.name}
                  </span>
                  <span className="text-lg leading-none">{tutor.flag}</span>
                </div>
                <div className="mt-0.5 text-sm text-slate-500">
                  {tutor.country}出身 ・ {tutor.residence}在住
                </div>
              </div>
              <span className="text-slate-300" aria-hidden>
                ›
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
