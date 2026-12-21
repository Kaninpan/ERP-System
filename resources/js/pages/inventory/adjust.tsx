import { Form, Head, Link } from '@inertiajs/react';
import { ArrowDownToLine, ArrowUpFromLine } from 'lucide-react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import type { ProductTeam } from '@/components/products/product-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { edit, index, movements } from '@/routes/inventory';

type InventoryProduct = {
    id: number;
    sku: string;
    name: string;
    unit: string;
    stockQuantity: string;
    categoryName: string | null;
};

type StockMovement = {
    id: number;
    type: 'receipt' | 'issue';
    quantity: string;
    note: string | null;
    createdAt: string | null;
    userName: string;
};

function formatQuantity(quantity: string): string {
    return new Intl.NumberFormat('th-TH', {
        maximumFractionDigits: 3,
    }).format(Number(quantity));
}

function formatDate(date: string | null): string {
    if (!date) {
        return '-';
    }

    return new Intl.DateTimeFormat('th-TH', {
        dateStyle: 'medium',
        timeStyle: 'short',
    }).format(new Date(date));
}

export default function InventoryAdjust({
    team,
    product,
    movements: recentMovements,
}: {
    team: ProductTeam;
    product: InventoryProduct;
    movements: StockMovement[];
}) {
    return (
        <>
            <Head title={`ปรับสต็อก ${product.name}`} />

            <div className="mx-auto w-full max-w-7xl space-y-8 px-5 py-8 md:px-8">
                <Heading
                    title="ปรับสต็อกสินค้า"
                    description={`${product.name} (${product.sku})`}
                />

                <section className="max-w-2xl rounded-2xl border bg-white p-6 shadow-sm">
                    <div className="mb-6 flex items-end justify-between gap-4">
                        <div>
                            <p className="text-sm text-muted-foreground">
                                ยอดคงเหลือปัจจุบัน
                            </p>
                            <p className="mt-1 text-3xl font-semibold tabular-nums">
                                {formatQuantity(product.stockQuantity)}{' '}
                                <span className="text-base font-normal text-muted-foreground">
                                    {product.unit}
                                </span>
                            </p>
                        </div>
                        {product.categoryName ? (
                            <span className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
                                {product.categoryName}
                            </span>
                        ) : null}
                    </div>

                    <Form
                        {...movements([team.slug, product.id])}
                        className="space-y-5"
                    >
                        {({ errors, processing }) => (
                            <>
                                <div className="grid gap-2">
                                    <Label htmlFor="type">ประเภทรายการ</Label>
                                    <select
                                        id="type"
                                        name="type"
                                        defaultValue="receipt"
                                        className="h-9 rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                    >
                                        <option value="receipt">
                                            รับสินค้าเข้า
                                        </option>
                                        <option value="issue">
                                            เบิกสินค้าออก
                                        </option>
                                    </select>
                                    <InputError message={errors.type} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="quantity">
                                        จำนวน ({product.unit})
                                    </Label>
                                    <Input
                                        id="quantity"
                                        name="quantity"
                                        type="number"
                                        min="0.001"
                                        max="999999999.999"
                                        step="0.001"
                                        required
                                    />
                                    <InputError message={errors.quantity} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="note">หมายเหตุ</Label>
                                    <Input
                                        id="note"
                                        name="note"
                                        maxLength={500}
                                        placeholder="เช่น รับสินค้าจากผู้จำหน่าย"
                                    />
                                    <InputError message={errors.note} />
                                </div>

                                <div className="flex items-center gap-3">
                                    <Button
                                        type="submit"
                                        disabled={processing}
                                    >
                                        {processing
                                            ? 'กำลังบันทึก…'
                                            : 'บันทึกรายการ'}
                                    </Button>
                                    <Button variant="outline" asChild>
                                        <Link href={index(team.slug)}>
                                            ยกเลิก
                                        </Link>
                                    </Button>
                                </div>
                            </>
                        )}
                    </Form>
                </section>

                <section className="space-y-4">
                    <div>
                        <h2 className="text-lg font-semibold">
                            ประวัติการเคลื่อนไหว
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            แสดงรายการล่าสุดไม่เกิน 20 รายการ
                        </p>
                    </div>

                    {recentMovements.length > 0 ? (
                        <div className="overflow-x-auto rounded-lg border bg-white">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-muted/50 text-muted-foreground">
                                    <tr>
                                        <th className="px-4 py-3 font-medium">
                                            ประเภท
                                        </th>
                                        <th className="px-4 py-3 text-right font-medium">
                                            จำนวน
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            หมายเหตุ
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            ผู้บันทึก
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            วันที่
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {recentMovements.map((movement) => (
                                        <tr key={movement.id}>
                                            <td className="px-4 py-3">
                                                <span
                                                    className={
                                                        movement.type ===
                                                        'receipt'
                                                            ? 'inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700'
                                                            : 'inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700'
                                                    }
                                                >
                                                    {movement.type ===
                                                    'receipt' ? (
                                                        <ArrowDownToLine className="size-3.5" />
                                                    ) : (
                                                        <ArrowUpFromLine className="size-3.5" />
                                                    )}
                                                    {movement.type ===
                                                    'receipt'
                                                        ? 'รับเข้า'
                                                        : 'เบิกออก'}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-right font-medium tabular-nums">
                                                {formatQuantity(
                                                    movement.quantity,
                                                )}{' '}
                                                {product.unit}
                                            </td>
                                            <td className="px-4 py-3 text-muted-foreground">
                                                {movement.note || '-'}
                                            </td>
                                            <td className="px-4 py-3">
                                                {movement.userName}
                                            </td>
                                            <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                                                {formatDate(
                                                    movement.createdAt,
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="rounded-lg border border-dashed bg-white px-6 py-10 text-center text-sm text-muted-foreground">
                            ยังไม่มีประวัติการเคลื่อนไหว
                        </div>
                    )}
                </section>
            </div>
        </>
    );
}

InventoryAdjust.layout = (props: {
    team: ProductTeam;
    product: InventoryProduct;
}) => ({
    breadcrumbs: [
        {
            title: 'คลังสินค้า',
            href: index(props.team.slug),
        },
        {
            title: `ปรับสต็อก ${props.product.name}`,
            href: edit([props.team.slug, props.product.id]),
        },
    ],
});
