import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

// 講師の顔写真プレースホルダー。統一感を出すため、配色はニュートラル1種に揃える。
export function TutorAvatar({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  return (
    <Avatar className={cn("size-12", className)}>
      <AvatarFallback className="bg-secondary text-secondary-foreground font-medium">
        {name.charAt(0).toUpperCase()}
      </AvatarFallback>
    </Avatar>
  );
}
