import { Head, Link } from '@inertiajs/react';
import { Boxes, PackagePlus } from 'lucide-react';
import type { ProductTeam } from '@/components/products/product-form';
import { Button } from '@/components/ui/button';
import { create as createProduct } from '@/routes/products';
import { edit, index } from '@/routes/inventory';

type InventoryProduct = {
    id: number;
    sku: string;
    name: string;
    unit: string;
    stockQuantity: string;
    categoryName: string | null;
};

type Props = {
    team: ProductTeam;
    canRecordStockMovements: boolean;
    canCreateProducts: boolean;
    products: {
        data: InventoryProduct[];
        prev_page_url: string | null;
        next_page_url: string | null;
        current_page: number;
        last_page: number;
        total: number;
    };
};

function formatQuantity(quantity: string): string {
    return new Intl.NumberFormat('th-TH', {
        maximumFractionDigits: 3,
    }).format(Number(quantity));
}

export default function InventoryIndex({
    team,
    canRecordStockMovements,
    canCreateProducts,
    products,
}: Props) {
    return (
        <>
            <Head title="คลังสินค้า" />

            <main className="mx-auto w-full max-w-5xl space-y-6 px-5 py-8 md:px-8">
                <header className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="text-sm text-muted-foreground">
                            ทีม {team.name}
                        </p>
                        <h1 className="mt-1 text-2xl font-semibold tracking-tight">
                            คลังสินค้า
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            จำนวนในคลังแสดงตามหน่วยนับของสินค้า
                        </p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1.5 text-sm text-slate-600">
                        สินค้าทั้งหมด {products.total} รายการ
                    </span>
                </header>

                {products.data.length > 0 ? (
                    <section className="space-y-3">
                        {products.data.map((product) => {
                            const hasStock = Number(product.stockQuantity) > 0;

                            return (
                                <article
                                    key={product.id}
                                    className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:px-5"
                                >
                                    <div className="flex min-w-0 flex-1 items-start gap-3">
                                        <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                                            <Boxes className="size-5" />
                                        </span>
                                        <div className="min-w-0">
                                            <h2 className="truncate font-semibold">
                                                {product.name}
                                            </h2>
                                            <p className="mt-1 text-xs text-muted-foreground">
                                                รหัส {product.sku}
                                                {product.categoryName
                                                    ? ` · ${product.categoryName}`
                                                    : ''}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between gap-4 rounded-xl bg-slate-50 px-4 py-3 sm:min-w-48">
                                        <div>
                                            <p className="text-xs text-muted-foreground">
                                                คงเหลือ
                                            </p>
                                            <p className="mt-0.5 text-xl font-semibold tabular-nums">
                                                {formatQuantity(
                                                    product.stockQuantity,
                                                )}{' '}
                                                <span className="text-sm font-normal text-muted-foreground">
                                                    {product.unit}
                                                </span>
                                            </p>
                                        </div>
                                        <span
                                            className={
                                                hasStock
                                                    ? 'size-2 rounded-full bg-emerald-500'
                                                    : 'size-2 rounded-full bg-slate-300'
                                            }
                                            aria-label={
                                                hasStock ? 'มีสินค้า' : 'หมด'
                                            }
                                        />
                                    </div>

                                    {canRecordStockMovements ? (
                                        <Button
                                            variant="outline"
                                            className="sm:min-w-32"
                                            asChild
                                        >
                                            <Link
                                                href={edit([
                                                    team.slug,
                                                    product.id,
                                                ])}
                                            >
                                                จัดการจำนวน
                                            </Link>
                                        </Button>
                                    ) : null}
                                </article>
                            );
                        })}
                    </section>
                ) : (
                    <section className="rounded-2xl border border-dashed bg-white px-6 py-14 text-center">
                        <span className="mx-auto flex size-12 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                            <Boxes className="size-6" />
                        </span>
                        <h2 className="mt-4 font-semibold">ยังไม่มีสินค้าในคลัง</h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            เพิ่มสินค้าเพื่อเริ่มจัดการจำนวนในคลัง
                        </p>
                        {canCreateProducts ? (
                            <Button className="mt-4" asChild>
                                <Link href={createProduct(team.slug)}>
                                    <PackagePlus /> เพิ่มสินค้า
                                </Link>
                            </Button>
                        ) : null}
                    </section>
                )}

                {products.last_page > 1 ? (
                    <div className="flex items-center justify-between text-sm">
                        {products.prev_page_url ? (
                            <Button variant="outline" asChild>
                                <Link href={products.prev_page_url}>
                                    ก่อนหน้า
                                </Link>
                            </Button>
                        ) : (
                            <Button variant="outline" disabled>
                                ก่อนหน้า
                            </Button>
                        )}
                        <span className="text-muted-foreground">
                            หน้า {products.current_page} จาก {products.last_page}
                        </span>
                        {products.next_page_url ? (
                            <Button variant="outline" asChild>
                                <Link href={products.next_page_url}>ถัดไป</Link>
                            </Button>
                        ) : (
                            <Button variant="outline" disabled>
                                ถัดไป
                            </Button>
                        )}
                    </div>
                ) : null}
            </main>
        </>
    );
}

InventoryIndex.layout = (props: { team: ProductTeam }) => ({
    breadcrumbs: [
        {
            title: 'คลังสินค้า',
            href: index(props.team.slug),
        },
    ],
});
