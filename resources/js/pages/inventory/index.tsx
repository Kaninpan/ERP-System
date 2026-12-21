import { Head, Link } from '@inertiajs/react';
import { Boxes, PackagePlus } from 'lucide-react';
import Heading from '@/components/heading';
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
    canManageInventory: boolean;
    products: {
        data: InventoryProduct[];
        prev_page_url: string | null;
        next_page_url: string | null;
        current_page: number;
        last_page: number;
    };
};

function formatQuantity(quantity: string): string {
    return new Intl.NumberFormat('th-TH', {
        maximumFractionDigits: 3,
    }).format(Number(quantity));
}

export default function InventoryIndex({
    team,
    canManageInventory,
    products,
}: Props) {
    return (
        <>
            <Head title="คลังสินค้า" />

            <div className="mx-auto w-full max-w-7xl space-y-6 px-5 py-8 md:px-8">
                <Heading
                    title="คลังสินค้า"
                    description={`ยอดคงเหลือสินค้าในทีม ${team.name}`}
                />

                {products.data.length > 0 ? (
                    <div className="overflow-x-auto rounded-lg border bg-white">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-muted/50 text-muted-foreground">
                                <tr>
                                    <th className="px-4 py-3 font-medium">
                                        SKU
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        สินค้า
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        หมวดหมู่
                                    </th>
                                    <th className="px-4 py-3 text-right font-medium">
                                        คงเหลือ
                                    </th>
                                    {canManageInventory ? (
                                        <th className="px-4 py-3">
                                            <span className="sr-only">
                                                การจัดการ
                                            </span>
                                        </th>
                                    ) : null}
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {products.data.map((product) => (
                                    <tr key={product.id}>
                                        <td className="px-4 py-3 font-mono text-xs whitespace-nowrap">
                                            {product.sku}
                                        </td>
                                        <td className="min-w-48 px-4 py-3">
                                            <div className="font-medium">
                                                {product.name}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-muted-foreground">
                                            {product.categoryName ?? '-'}
                                        </td>
                                        <td className="px-4 py-3 text-right font-semibold tabular-nums">
                                            {formatQuantity(
                                                product.stockQuantity,
                                            )}{' '}
                                            <span className="font-normal text-muted-foreground">
                                                {product.unit}
                                            </span>
                                        </td>
                                        {canManageInventory ? (
                                            <td className="px-4 py-3 text-right">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    asChild
                                                >
                                                    <Link
                                                        href={edit([
                                                            team.slug,
                                                            product.id,
                                                        ])}
                                                    >
                                                        ปรับสต็อก
                                                    </Link>
                                                </Button>
                                            </td>
                                        ) : null}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed bg-white px-6 py-16 text-center">
                        <Boxes className="mb-4 size-10 text-muted-foreground" />
                        <h2 className="font-medium">ยังไม่มีสินค้าในคลัง</h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            เพิ่มสินค้าเพื่อเริ่มจัดการยอดคงเหลือ
                        </p>
                        {canManageInventory ? (
                            <Button className="mt-5" asChild>
                                <Link href={createProduct(team.slug)}>
                                    <PackagePlus /> เพิ่มสินค้า
                                </Link>
                            </Button>
                        ) : null}
                    </div>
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
            </div>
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
