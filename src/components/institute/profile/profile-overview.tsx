import { BookOpen } from "lucide-react";

interface ProfileOverviewProps {
  description: string;
  name: string;
}

export function ProfileOverview({ description, name }: ProfileOverviewProps) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <div className="mb-4 flex items-center gap-2.5">
        <div className="rounded-lg bg-primary/10 p-2">
          <BookOpen className="h-5 w-5 text-primary" />
        </div>
        <h2 className="text-xl font-bold tracking-tight">About {name}</h2>
      </div>

      <div className="prose prose-sm max-w-none text-muted-foreground dark:prose-invert">
        {description.split("\n").map((para, i) =>
          para.trim() ? (
            <p key={i} className="mb-3 leading-relaxed last:mb-0">
              {para.trim()}
            </p>
          ) : null
        )}
      </div>
    </div>
  );
}
