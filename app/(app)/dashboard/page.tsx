import { PageContainer } from '@/components/layout/page-container';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
  return (
    <PageContainer>
      <div className="space-y-6">
        <PageHeader
          title="Dashboard"
          description="Your product overview will appear here."
        />

        <Card>
          <CardHeader>
            <CardTitle>Welcome to Indie Starter</CardTitle>
          </CardHeader>

          <CardContent>
            <p className="text-muted-foreground text-sm">
              This application shell is ready for product-specific features.
            </p>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
