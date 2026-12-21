import { Form, Head, Link } from '@inertiajs/react';
import { ArrowDownToLine, ArrowLeft, ArrowUpFromLine } from 'lucide-react';
import { useState } from 'react';
import InputError from '@/components/input-error';
import type { ProductTeam } from '@/components/products/product-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { store as saveMovement } from '@/routes/inventory/movements';
import { edit, index } from '@/routes/inventory';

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
    const [movementType, setMovementType] = useState<'receipt' | 'issue'>(
        'receipt',
    );
    const [quantity, setQuantity] = useState('');
    const currentQuantity = Number(product.stockQuantity);
    const movementQuantity = Number(quantity);
    const quantityText = quantity.trim();
    const isWholeNumber = /^\d+$/.test(quantityText);
    const hasValidQuantity =
        isWholeNumber && movementQuantity > 0 && movementQuantity <= 999999999;
    const hasInvalidQuantity = quantityText !== '' && !hasValidQuantity;
    const exceedsAvailableStock =
        movementType === 'issue' &&
        hasValidQuantity &&
        movementQuantity > currentQuantity;
    const projectedQuantity =
        movementType === 'receipt'
            ? currentQuantity + movementQuantity
            : currentQuantity - movementQuantity;

    return (
        <>
            <Head title={`จัดการจำนวน ${product.name}`} />

            <main className="mx-auto w-full max-w-3xl space-y-5 px-5 py-8 md:px-8">
                <Link
                    href={index(team.slug)}
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
                >
                    <ArrowLeft className="size-4" />
                    กลับคลังสินค้า
                </Link>

                <header>
                    <p className="text-sm text-muted-foreground">
                        {product.sku}
                        {product.categoryName
                            ? ` · ${product.categoryName}`
                            : ''}
                    </p>
                    <h1 className="mt-1 text-2xl font-semibold tracking-tight">
                        {product.name}
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        บันทึกรับสินค้าเข้าหรือเบิกสินค้าออก
                    </p>
                </header>

                <Form
                    {...saveMovement.form([team.slug, product.id])}
                    className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
                >
                    {({ errors, processing }) => (
                        <>
                            <div className="rounded-xl bg-slate-50 p-4">
                                <p className="text-sm text-muted-foreground">
                                    จำนวนที่มีอยู่ก่อนทำรายการ
                                </p>
                                <p className="mt-1 text-3xl font-semibold tabular-nums">
                                    {formatQuantity(product.stockQuantity)}
                                    <span className="ml-2 text-base font-normal text-muted-foreground">
                                        {product.unit}
                                    </span>
                                </p>
                            </div>

                            <input
                                type="hidden"
                                name="type"
                                value={movementType}
                            />

                            <fieldset>
                                <legend className="mb-2 text-sm font-medium">
                                    เลือกรายการ
                                </legend>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        aria-pressed={
                                            movementType === 'receipt'
                                        }
                                        onClick={() =>
                                            setMovementType('receipt')
                                        }
                                        className={
                                            movementType === 'receipt'
                                                ? 'flex items-center gap-3 rounded-xl border border-cyan-600 bg-cyan-50 p-3 text-left text-cyan-900'
                                                : 'flex items-center gap-3 rounded-xl border border-slate-200 p-3 text-left text-slate-600 transition hover:bg-slate-50'
                                        }
                                    >
                                        <ArrowDownToLine className="size-5 shrink-0" />
                                        <span>
                                            <span className="block text-sm font-medium">
                                                รับเข้า
                                            </span>
                                            <span className="mt-0.5 block text-xs text-muted-foreground">
                                                เพิ่มจำนวน
                                            </span>
                                        </span>
                                    </button>
                                    <button
                                        type="button"
                                        aria-pressed={movementType === 'issue'}
                                        onClick={() => setMovementType('issue')}
                                        className={
                                            movementType === 'issue'
                                                ? 'flex items-center gap-3 rounded-xl border border-cyan-600 bg-cyan-50 p-3 text-left text-cyan-900'
                                                : 'flex items-center gap-3 rounded-xl border border-slate-200 p-3 text-left text-slate-600 transition hover:bg-slate-50'
                                        }
                                    >
                                        <ArrowUpFromLine className="size-5 shrink-0" />
                                        <span>
                                            <span className="block text-sm font-medium">
                                                เบิกออก
                                            </span>
                                            <span className="mt-0.5 block text-xs text-muted-foreground">
                                                ลดจำนวน
                                            </span>
                                        </span>
                                    </button>
                                </div>
                                <InputError message={errors.type} />
                            </fieldset>

                            <div className="grid gap-2">
                                <Label htmlFor="quantity">
                                    {movementType === 'receipt'
                                        ? 'จำนวนที่รับเข้า'
                                        : 'จำนวนที่เบิกออก'}
                                    <span className="ml-1 font-normal text-muted-foreground">
                                        (หน่วย: {product.unit})
                                    </span>
                                </Label>
                                <Input
                                    id="quantity"
                                    name="quantity"
                                    type="number"
                                    inputMode="numeric"
                                    min="1"
                                    max="999999999"
                                    step="1"
                                    value={quantity}
                                    onChange={(event) =>
                                        setQuantity(event.target.value)
                                    }
                                    placeholder="เช่น 5"
                                    className="h-12 text-lg tabular-nums"
                                    required
                                />
                                <InputError message={errors.quantity} />
                                {hasInvalidQuantity ? (
                                    <p className="text-sm text-rose-700">
                                        กรอกจำนวนเต็มตั้งแต่ 1 ถึง 999,999,999
                                        โดยไม่ใส่จุดทศนิยม
                                    </p>
                                ) : (
                                    <p className="text-xs text-muted-foreground">
                                        กรอกจำนวนของรายการนี้ ไม่ใช่ยอดคงเหลือทั้งหมด
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-3 rounded-xl border border-slate-200 p-4 sm:grid-cols-2">
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        ก่อนทำรายการ
                                    </p>
                                    <p className="mt-1 font-semibold tabular-nums">
                                        {formatQuantity(product.stockQuantity)}{' '}
                                        {product.unit}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        หลังทำรายการ
                                    </p>
                                    {exceedsAvailableStock ? (
                                        <p className="mt-1 text-sm text-rose-700">
                                            เบิกได้ไม่เกิน{' '}
                                            {formatQuantity(
                                                product.stockQuantity,
                                            )}{' '}
                                            {product.unit}
                                        </p>
                                    ) : hasValidQuantity ? (
                                        <p className="mt-1 font-semibold text-cyan-800 tabular-nums">
                                            {formatQuantity(
                                                projectedQuantity.toString(),
                                            )}{' '}
                                            {product.unit}
                                        </p>
                                    ) : (
                                        <p className="mt-1 text-sm text-muted-foreground">
                                            กรอกจำนวนเพื่อคำนวณ
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="note">หมายเหตุ (ถ้ามี)</Label>
                                <Input
                                    id="note"
                                    name="note"
                                    maxLength={500}
                                    placeholder="เช่น รับจากผู้จำหน่าย"
                                />
                                <InputError message={errors.note} />
                            </div>

                            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                                <Button variant="outline" asChild>
                                    <Link href={index(team.slug)}>ยกเลิก</Link>
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={
                                        processing ||
                                        !hasValidQuantity ||
                                        exceedsAvailableStock
                                    }
                                >
                                    {processing
                                        ? 'กำลังบันทึก…'
                                        : movementType === 'receipt'
                                          ? 'บันทึกรับเข้า'
                                          : 'บันทึกเบิกออก'}
                                </Button>
                            </div>
                        </>
                    )}
                </Form>

                <section className="space-y-3">
                    <div>
                        <h2 className="font-semibold">รายการล่าสุด</h2>
                        <p className="text-sm text-muted-foreground">
                            ประวัติรับเข้าและเบิกออกของสินค้านี้
                        </p>
                    </div>

                    {recentMovements.length > 0 ? (
                        <div className="divide-y rounded-2xl border border-slate-200 bg-white px-4">
                            {recentMovements.map((movement) => {
                                const isReceipt = movement.type === 'receipt';

                                return (
                                    <div
                                        key={movement.id}
                                        className="flex items-center gap-3 py-3"
                                    >
                                        <span
                                            className={
                                                isReceipt
                                                    ? 'flex size-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600'
                                                    : 'flex size-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600'
                                            }
                                        >
                                            {isReceipt ? (
                                                <ArrowDownToLine className="size-4" />
                                            ) : (
                                                <ArrowUpFromLine className="size-4" />
                                            )}
                                        </span>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-sm font-medium">
                                                {isReceipt ? 'รับเข้า' : 'เบิกออก'}
                                                {movement.note
                                                    ? ` · ${movement.note}`
                                                    : ''}
                                            </p>
                                            <p className="mt-0.5 text-xs text-muted-foreground">
                                                {formatDate(movement.createdAt)}{' '}
                                                · {movement.userName}
                                            </p>
                                        </div>
                                        <p className="shrink-0 text-sm font-semibold tabular-nums">
                                            {isReceipt ? '+' : '-'}
                                            {formatQuantity(
                                                movement.quantity,
                                            )}{' '}
                                            {product.unit}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <p className="rounded-2xl border border-slate-200 bg-white px-4 py-6 text-center text-sm text-muted-foreground">
                            ยังไม่มีรายการ
                        </p>
                    )}
                </section>
            </main>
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
            title: props.product.name,
            href: edit([props.team.slug, props.product.id]),
        },
    ],
});
