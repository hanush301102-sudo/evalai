import { cn } from '@/lib/utils';
import { FlaskConical } from 'lucide-react';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 font-bold", className)}>
      <FlaskConical className="h-6 w-6 text-primary" />
      <span className="font-headline text-xl text-foreground">EvalAI</span>
    </div>
  );
}
