import { ThemeToggle } from '@/components/theme/theme-toggle';
import { Separator } from '@/components/ui/separator';
import { SidebarTrigger } from '@/components/ui/sidebar';

export function AppHeader() {
  return (
    <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
      <SidebarTrigger />

      <Separator orientation="vertical" className="h-4" />

      <div className="ml-auto">
        <ThemeToggle />
      </div>
    </header>
  );
}
