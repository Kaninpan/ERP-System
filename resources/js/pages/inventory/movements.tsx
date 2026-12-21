import { Form, Head, Link } from '@inertiajs/react';
import { ArrowDownToLine, ArrowUpFromLine, History } from 'lucide-react';
import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { index as inventoryIndex } from '@/routes/inventory';
import { index as movementsIndex } from '@/routes/inventory/movements';

type Team = {
    name: string;
    slug: string;
};

type Movement = {
    id: number;
    type: 'receipt' | 'issue';
    quantity: string;
    note: string | null;
    createdAt: string | null;
    product: {
        sku: string;
        name: string;
        unit: string;
    };
    userName: string;
};

type Props = {
    team: Team;
    filters: {
        search: string;
        type: string;
        user: string;
        from: string;
        to: string;
    };
    users: {
        id: number;
        name: string;
    }[];
    movements: {
        data: Movement[];
        prev_page_url: string | null;
        next_page_url: string | null;
        current_page: number;
        last_page: number;
        from: number | null;
        to: number | null;
        total: number;
    };
};

function formatQuantity(quantity: string): string {
    return new Intl.NumberFormat('th-TH', {
        maximumFractionDigits: 3,
    }).format(Number(quantity));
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

export default function InventoryMovements({
    team,
    filters,
    users,
    movements,
}: Props) {
    const hasFilters = Object.values(filters).some(Boolean);

    return (
        <>
            <Head title="ประวัติคลังสินค้า" />

            <main className="mx-auto w-full max-w-7xl space-y-6 px-5 py-8 md:px-8">
                <header className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="text-sm text-muted-foreground">
                            ทีม {team.name}
                        </p>
                        <Heading
                            title="ประวัติคลังสินค้า"
                            description="ตรวจสอบรายการรับเข้าและเบิกออกของสินค้าในทีม"
                        />
                    </div>
                    <Button variant="outline" asChild>
                        <Link href={inventoryIndex(team.slug)}>
                            กลับไปคลังสินค้า
                        </Link>
                    </Button>
                </header>

                <Form
                    {...movementsIndex.form(team.slug)}
                    className="grid gap-4 rounded-2xl border bg-white p-4 sm:grid-cols-2 lg:grid-cols-6 lg:items-end"
                >
                    {({ errors, processing }) => (
                        <>
                            <label className="grid gap-1.5 text-sm lg:col-span-2">
                                <span className="font-medium">ค้นหาสินค้า</span>
                                <input
                                    type="search"
                                    name="search"
                                    defaultValue={filters.search}
                                    maxLength={100}
                                    placeholder="ชื่อหรือ SKU"
                                    className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                />
                            </label>

                            <label className="grid gap-1.5 text-sm">
                                <span className="font-medium">ประเภท</span>
                                <select
                                    name="type"
                                    defaultValue={filters.type}
                                    className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                >
                                    <option value="">ทั้งหมด</option>
                                    <option value="receipt">รับเข้า</option>
                                    <option value="issue">เบิกออก</option>
                                </select>
                            </label>

                            <label className="grid gap-1.5 text-sm">
                                <span className="font-medium">ผู้บันทึก</span>
                                <select
                                    name="user"
                                    defaultValue={filters.user}
                                    className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                >
                                    <option value="">ทุกคน</option>
                                    {users.map((user) => (
                                        <option key={user.id} value={user.id}>
                                            {user.name}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <label className="grid gap-1.5 text-sm">
                                <span className="font-medium">ตั้งแต่วันที่</span>
                                <input
                                    type="date"
                                    name="from"
                                    defaultValue={filters.from}
                                    max={filters.to || undefined}
                                    className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                />
                            </label>

                            <label className="grid gap-1.5 text-sm">
                                <span className="font-medium">ถึงวันที่</span>
                                <input
                                    type="date"
                                    name="to"
                                    defaultValue={filters.to}
                                    min={filters.from || undefined}
                                    className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                />
                            </label>

                            {Object.keys(errors).length > 0 ? (
                                <div
                                    role="alert"
                                    className="text-sm text-red-600 sm:col-span-2 lg:col-span-6"
                                >
                                    {Object.values(errors).map(
                                        (error, index) => (
                                            <p key={`${error}-${index}`}>
                                                {error}
                                            </p>
                                        ),
                                    )}
                                </div>
                            ) : null}

                            <div className="flex gap-2 sm:col-span-2 lg:col-span-6">
                                <Button type="submit" disabled={processing}>
                                    ค้นหา
                                </Button>
                                {hasFilters ? (
                                    <Button variant="outline" asChild>
                                        <Link href={movementsIndex(team.slug)}>
                                            ล้างตัวกรอง
                                        </Link>
                                    </Button>
                                ) : null}
                            </div>
                        </>
                    )}
                </Form>

                {movements.data.length > 0 ? (
                    <>
                        <div className="overflow-x-auto rounded-2xl border bg-white">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-muted/50 text-muted-foreground">
                                    <tr>
                                        <th className="px-4 py-3 font-medium">
                                            วันที่
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            สินค้า
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            ประเภท
                                        </th>
                                        <th className="px-4 py-3 text-right font-medium">
                                            จำนวน
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            ผู้บันทึก
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            หมายเหตุ
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {movements.data.map((movement) => {
                                        const isReceipt =
                                            movement.type === 'receipt';
                                        const MovementIcon = isReceipt
                                            ? ArrowDownToLine
                                            : ArrowUpFromLine;

                                        return (
                                            <tr key={movement.id}>
                                                <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                                                    {formatDate(
                                                        movement.createdAt,
                                                    )}
                                                </td>
                                                <td className="min-w-48 px-4 py-3">
                                                    <div className="font-medium">
                                                        {movement.product.name}
                                                    </div>
                                                    <div className="mt-1 text-xs text-muted-foreground">
                                                        {movement.product.sku}
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span
                                                        className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium ${
                                                            isReceipt
                                                                ? 'bg-emerald-50 text-emerald-700'
                                                                : 'bg-orange-50 text-orange-700'
                                                        }`}
                                                    >
                                                        <MovementIcon className="size-3.5" />
                                                        {isReceipt
                                                            ? 'รับเข้า'
                                                            : 'เบิกออก'}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-right font-medium tabular-nums">
                                                    {isReceipt ? '+' : '-'}
                                                    {formatQuantity(
                                                        movement.quantity,
                                                    )}{' '}
                                                    {movement.product.unit}
                                                </td>
                                                <td className="px-4 py-3">
                                                    {movement.userName}
                                                </td>
                                                <td className="max-w-64 px-4 py-3 text-muted-foreground">
                                                    {movement.note || '—'}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                            <span className="text-muted-foreground">
                                แสดง {movements.from}–{movements.to} จาก{' '}
                                {movements.total} รายการ · หน้า{' '}
                                {movements.current_page} จาก{' '}
                                {movements.last_page}
                            </span>
                            <div className="flex gap-2">
                                {movements.prev_page_url ? (
                                    <Button variant="outline" asChild>
                                        <Link href={movements.prev_page_url}>
                                            ก่อนหน้า
                                        </Link>
                                    </Button>
                                ) : (
                                    <Button variant="outline" disabled>
                                        ก่อนหน้า
                                    </Button>
                                )}
                                {movements.next_page_url ? (
                                    <Button variant="outline" asChild>
                                        <Link href={movements.next_page_url}>
                                            ถัดไป
                                        </Link>
                                    </Button>
                                ) : (
                                    <Button variant="outline" disabled>
                                        ถัดไป
                                    </Button>
                                )}
                            </div>
                        </div>
                    </>
                ) : (
                    <section className="rounded-2xl border border-dashed bg-white px-6 py-14 text-center">
                        <History className="mx-auto size-10 text-muted-foreground" />
                        <h2 className="mt-4 font-semibold">
                            {hasFilters
                                ? 'ไม่พบรายการที่ตรงกับตัวกรอง'
                                : 'ยังไม่มีประวัติคลังสินค้า'}
                        </h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            {hasFilters
                                ? 'ลองเปลี่ยนตัวกรองแล้วค้นหาอีกครั้ง'
                                : 'รายการรับเข้าและเบิกออกจะแสดงที่นี่'}
                        </p>
                    </section>
                )}
            </main>
        </>
    );
}

InventoryMovements.layout = (props: { team: Team }) => ({
    breadcrumbs: [
        {
            title: 'คลังสินค้า',
            href: inventoryIndex(props.team.slug),
        },
        {
            title: 'ประวัติคลังสินค้า',
            href: movementsIndex(props.team.slug),
        },
    ],
});
