import { PageContainer } from '@/components/layout/page-container';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function SettingsPage() {
  return (
    <PageContainer>
      <div className="space-y-6">
        <PageHeader
          title="Settings"
          description="Manage your account and application preferences."
        />

        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
          </CardHeader>

          <CardContent>
            <p className="text-muted-foreground text-sm">
              Account settings will be added after authentication.
            </p>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
