import Link from 'next/link';
import { BoxIcon } from 'lucide-react';

import { SidebarNav } from '@/components/navigation/sidebar-nav';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              render={<Link href="/dashboard" />}
              tooltip="Indie Starter"
              className="h-10"
            >
              <div className="bg-primary text-primary-foreground flex size-7 items-center justify-center rounded-md">
                <BoxIcon className="size-4" />
              </div>

              <span className="font-semibold">Indie Starter</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarNav />
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              disabled
              className="h-auto cursor-default py-2"
              tooltip="Not signed in"
            >
              <div className="bg-muted flex size-8 items-center justify-center rounded-full text-xs font-medium">
                ?
              </div>

              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">Not signed in</span>
                <span className="text-muted-foreground truncate text-xs">
                  Authentication coming next
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
