import { cn } from '@/lib/utils';
import { TestTube2 } from 'lucide-react';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 font-bold text-lg", className)}>
      <div className="bg-primary p-2 rounded-lg">
        <TestTube2 className="h-5 w-5 text-primary-foreground" />
      </div>
      <span className="font-headline text-foreground">EvalAI</span>
    </div>
  );
}
