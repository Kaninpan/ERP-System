import { Link } from '@inertiajs/react';
import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { cn } from '@/lib/utils';
import type { NavItem } from '@/types';

export function NavMain({ items }: { items: NavItem[] }) {
    const { isCurrentUrl } = useCurrentUrl();

    return (
        <SidebarGroup className="gap-3 px-3 py-4 group-data-[collapsible=icon]:px-2">
            <SidebarGroupLabel className="px-2 text-sidebar-foreground/55 after:ml-2 after:h-px after:flex-1 after:bg-sidebar-border after:content-['']">
                เมนูหลัก
            </SidebarGroupLabel>
            <SidebarMenu className="gap-1.5">
                {items.map((item) => {
                    const isActive = isCurrentUrl(item.href);

                    return (
                        <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton
                                asChild
                                isActive={isActive}
                                tooltip={{ children: item.title }}
                                className={cn(
                                    'h-11 gap-3 rounded-xl px-2.5 transition-all group-data-[collapsible=icon]:p-0!',
                                    isActive && 'shadow-sm',
                                )}
                            >
                                <Link href={item.href} prefetch>
                                    {item.icon && (
                                        <span
                                            className={cn(
                                                'flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors',
                                                isActive
                                                    ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                                                    : 'bg-sidebar-accent/70 text-sidebar-foreground/70',
                                            )}
                                        >
                                            <item.icon />
                                        </span>
                                    )}
                                    <span className="font-medium">
                                        {item.title}
                                    </span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    );
                })}
            </SidebarMenu>
        </SidebarGroup>
    );
}
