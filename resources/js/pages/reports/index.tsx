import { Head } from '@inertiajs/react';
import {
    ArrowDownToLine,
    ArrowUpFromLine,
    Boxes,
    ChartNoAxesCombined,
    FolderOpen,
    UsersRound,
} from 'lucide-react';
import type { ProductTeam } from '@/components/products/product-form';
import { index } from '@/routes/reports';

type Summary = {
    productCount: number;
    categoryCount: number;
    memberCount: number;
    inStockCount: number;
    outOfStockCount: number;
    inventoryValue: number;
};

type Movement = {
    id: number;
    type: 'receipt' | 'issue';
    quantity: string;
    note: string | null;
    createdAt: string | null;
    productName: string;
    sku: string;
    userName: string;
};

type Props = {
    team: ProductTeam;
    summary: Summary;
    movements: Movement[];
};

function formatNumber(value: string | number): string {
    return new Intl.NumberFormat('th-TH', {
        maximumFractionDigits: 2,
    }).format(Number(value));
}

function formatDate(value: string | null): string {
    if (!value) {
        return 'ไม่ระบุเวลา';
    }

    return new Intl.DateTimeFormat('th-TH', {
        dateStyle: 'medium',
        timeStyle: 'short',
    }).format(new Date(value));
}

export default function ReportsIndex({ team, summary, movements }: Props) {
    const cards = [
        {
            label: 'สินค้า',
            value: summary.productCount,
            detail: `${summary.categoryCount} หมวดหมู่`,
            icon: Boxes,
            color: 'bg-cyan-50 text-cyan-800',
        },
        {
            label: 'มีสินค้าในคลัง',
            value: summary.inStockCount,
            detail: `หมด ${summary.outOfStockCount} รายการ`,
            icon: ChartNoAxesCombined,
            color: 'bg-emerald-50 text-emerald-700',
        },
        {
            label: 'มูลค่าต้นทุนในคลัง',
            value: `${formatNumber(summary.inventoryValue)} บาท`,
            detail: 'คำนวณจากต้นทุนและจำนวนคงเหลือ',
            icon: FolderOpen,
            color: 'bg-amber-50 text-amber-700',
        },
        {
            label: 'สมาชิกทีม',
            value: summary.memberCount,
            detail: 'สมาชิกที่อยู่ในทีมปัจจุบัน',
            icon: UsersRound,
            color: 'bg-indigo-50 text-indigo-700',
        },
    ];

    return (
        <>
            <Head title="รายงาน" />

            <main className="mx-auto w-full max-w-7xl space-y-6 px-5 py-8 md:px-8">
                <header>
                    <p className="text-sm text-muted-foreground">
                        ทีม {team.name}
                    </p>
                    <h1 className="mt-1 text-2xl font-semibold tracking-tight">
                        รายงาน
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        ภาพรวมสินค้า คลังสินค้า หมวดหมู่ และสมาชิกในทีม
                    </p>
                </header>

                <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {cards.map(
                        ({ label, value, detail, icon: Icon, color }) => (
                            <article
                                key={label}
                                className="rounded-2xl border bg-white p-5 shadow-sm"
                            >
                                <span
                                    className={`flex size-10 items-center justify-center rounded-xl ${color}`}
                                >
                                    <Icon className="size-5" />
                                </span>
                                <p className="mt-4 text-sm text-muted-foreground">
                                    {label}
                                </p>
                                <p className="mt-1 text-2xl font-semibold tabular-nums">
                                    {value}
                                </p>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    {detail}
                                </p>
                            </article>
                        ),
                    )}
                </section>

                <section className="overflow-hidden rounded-2xl border bg-white shadow-sm">
                    <div className="border-b px-5 py-4">
                        <h2 className="font-semibold">การเคลื่อนไหวสินค้าล่าสุด</h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            ประวัติรับเข้าและเบิกออก 10 รายการล่าสุด
                        </p>
                    </div>

                    {movements.length > 0 ? (
                        <div className="divide-y">
                            {movements.map((movement) => {
                                const isReceipt = movement.type === 'receipt';
                                const MovementIcon = isReceipt
                                    ? ArrowDownToLine
                                    : ArrowUpFromLine;

                                return (
                                    <article
                                        key={movement.id}
                                        className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center"
                                    >
                                        <span
                                            className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${
                                                isReceipt
                                                    ? 'bg-emerald-50 text-emerald-700'
                                                    : 'bg-orange-50 text-orange-700'
                                            }`}
                                        >
                                            <MovementIcon className="size-5" />
                                        </span>
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate font-medium">
                                                {movement.productName}
                                            </p>
                                            <p className="mt-0.5 text-xs text-muted-foreground">
                                                รหัส {movement.sku}
                                                {movement.note
                                                    ? ` · ${movement.note}`
                                                    : ''}
                                            </p>
                                        </div>
                                        <div className="sm:text-right">
                                            <p className="font-semibold tabular-nums">
                                                {isReceipt ? '+' : '-'}
                                                {formatNumber(
                                                    movement.quantity,
                                                )}
                                            </p>
                                            <p className="mt-0.5 text-xs text-muted-foreground">
                                                {isReceipt ? 'รับเข้า' : 'เบิกออก'}{' '}
                                                · {movement.userName}
                                            </p>
                                        </div>
                                        <time className="text-xs text-muted-foreground sm:w-40 sm:text-right">
                                            {formatDate(movement.createdAt)}
                                        </time>
                                    </article>
                                );
                            })}
                        </div>
                    ) : (
                        <p className="px-5 py-12 text-center text-sm text-muted-foreground">
                            ยังไม่มีประวัติการเคลื่อนไหวสินค้า
                        </p>
                    )}
                </section>
            </main>
        </>
    );
}

ReportsIndex.layout = (props: { team: ProductTeam }) => ({
    breadcrumbs: [
        {
            title: 'รายงาน',
            href: index(props.team.slug),
        },
    ],
});
