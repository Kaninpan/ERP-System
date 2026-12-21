import { Link, usePage } from '@inertiajs/react';
import {
    ChartNoAxesCombined,
    History,
    LayoutGrid,
    Package,
    Tags,
    UsersRound,
    Warehouse,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { TeamSwitcher } from '@/components/team-switcher';
import { index as productsIndex } from '@/routes/products';
import { index as categoriesIndex } from '@/routes/categories';
import { index as inventoryIndex } from '@/routes/inventory';
import { index as inventoryMovementsIndex } from '@/routes/inventory/movements';
import { index as teamsIndex } from '@/routes/teams';
import { index as reportsIndex } from '@/routes/reports';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

export function AppSidebar() {
    const page = usePage();
    const dashboardUrl = page.props.currentTeam
        ? dashboard(page.props.currentTeam.slug)
        : '/';

    const mainNavItems: NavItem[] = [
        {
            href: dashboardUrl,
            icon: LayoutGrid,
            title: 'ภาพรวม',
        },
        ...(page.props.currentTeam
            ? [
                  {
                      title: 'สินค้า',
                      href: productsIndex(page.props.currentTeam.slug),
                      icon: Package,
                  },
                  {
                      title: 'หมวดหมู่สินค้า',
                      href: categoriesIndex(page.props.currentTeam.slug),
                      icon: Tags,
                  },
                  {
                      title: 'คลังสินค้า',
                      href: inventoryIndex(page.props.currentTeam.slug),
                      icon: Warehouse,
                  },
                  {
                      title: 'ประวัติคลังสินค้า',
                      href: inventoryMovementsIndex(
                          page.props.currentTeam.slug,
                      ),
                      icon: History,
                  },
              ]
            : []),
        {
            title: 'ทีมและสมาชิก',
            href: teamsIndex(),
            icon: UsersRound,
        },
        ...(page.props.currentTeam
            ? [
                  {
                      title: 'รายงาน',
                      href: reportsIndex(page.props.currentTeam.slug),
                      icon: ChartNoAxesCombined,
                  },
              ]
            : []),
    ];

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboardUrl} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <TeamSwitcher />
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <div className="px-3 pb-3 text-xs leading-5 text-sidebar-foreground/50 group-data-[collapsible=icon]:hidden">
                    ระบบจัดการธุรกิจ
                    <br />
                    Version 1.0.0
                </div>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
