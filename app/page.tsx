import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { TutorAvatar } from "@/components/Avatar";
import { Card } from "@/components/ui/card";
import { TUTORS } from "@/lib/tutors";

export default function HomePage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">講師を選ぶ</h1>
        <p className="text-muted-foreground mt-2 text-sm">
          気になる講師を選んで、空き時間を確認しましょう。
        </p>
      </div>

      <ul className="space-y-4">
        {TUTORS.map((tutor) => (
          <li key={tutor.id}>
            <Link href={`/tutor/${tutor.id}`} className="group block">
              <Card className="hover:ring-foreground/20 flex-row items-center gap-4 px-4 transition-colors">
                <TutorAvatar
                  name={tutor.name}
                  src={tutor.photoUrl}
                  className="size-14"
                />

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <h2 className="text-base font-semibold tracking-tight">
                      {tutor.name}
                    </h2>
                    <span aria-hidden className="text-sm">
                      {tutor.flag}
                    </span>
                  </div>
                  <p className="text-muted-foreground mt-1 text-sm">
                    {tutor.country}出身
                    <span className="text-border mx-2">|</span>
                    {tutor.residence}在住
                  </p>
                </div>

                <ChevronRight className="text-muted-foreground/40 group-hover:text-muted-foreground size-5 shrink-0 transition-colors" />
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
