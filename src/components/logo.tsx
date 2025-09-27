import { cn } from '@/lib/utils';
import { TestTube2 } from 'lucide-react';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 font-bold text-lg text-foreground", className)}>
      <div className="bg-primary/20 p-2 rounded-lg">
        <TestTube2 className="h-5 w-5 text-primary" />
      </div>
      <span className="font-headline">EvalAI</span>
    </div>
  );
}
