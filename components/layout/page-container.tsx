import type { ReactNode } from 'react';

type PageContainerProps = {
  children: ReactNode;
};

export function PageContainer({ children }: PageContainerProps) {
  return (
    <main className="flex-1">
      <div className="mx-auto w-full max-w-7xl p-4 md:p-6 lg:p-8">
        {children}
      </div>
    </main>
  );
}
