import { Head, Link } from '@inertiajs/react';
import { Package, Plus } from 'lucide-react';
import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { create, edit, index } from '@/routes/products';
import type { Product, ProductTeam } from '@/components/products/product-form';

type Props = {
    team: ProductTeam;
    canManageProducts: boolean;
    products: {
        data: Product[];
        prev_page_url: string | null;
        next_page_url: string | null;
        current_page: number;
        last_page: number;
    };
};

function formatPrice(price: string): string {
    return new Intl.NumberFormat('th-TH', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(Number(price));
}

export default function ProductsIndex({
    team,
    canManageProducts,
    products,
}: Props) {
    return (
        <>
            <Head title="สินค้า" />

            <div className="mx-auto w-full max-w-7xl space-y-6 px-5 py-8 md:px-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <Heading
                        title="สินค้า"
                        description={`รายการสินค้าในทีม ${team.name}`}
                    />
                    {canManageProducts ? (
                        <Button asChild>
                            <Link href={create(team.slug)}>
                                <Plus /> เพิ่มสินค้า
                            </Link>
                        </Button>
                    ) : null}
                </div>

                {products.data.length > 0 ? (
                    <div className="overflow-x-auto rounded-lg border">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-muted/50 text-muted-foreground">
                                <tr>
                                    <th className="px-4 py-3 font-medium">
                                        SKU
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        รายการสินค้า
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        หน่วย
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        หมวดหมู่
                                    </th>
                                    <th className="px-4 py-3 text-right font-medium">
                                        ราคาทุน
                                    </th>
                                    <th className="px-4 py-3 text-right font-medium">
                                        ราคาขาย
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        สถานะ
                                    </th>
                                    {canManageProducts ? (
                                        <th className="px-4 py-3">
                                            <span className="sr-only">
                                                Actions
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
                                            {product.description ? (
                                                <div className="mt-1 line-clamp-1 text-muted-foreground">
                                                    {product.description}
                                                </div>
                                            ) : null}
                                        </td>
                                        <td className="px-4 py-3">
                                            {product.unit}
                                        </td>
                                        <td className="px-4 py-3">
                                            {product.categoryName ?? (
                                                <span className="text-muted-foreground">
                                                    -
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-right whitespace-nowrap tabular-nums">
                                            {formatPrice(product.costPrice)}
                                        </td>
                                        <td className="px-4 py-3 text-right whitespace-nowrap tabular-nums">
                                            {formatPrice(product.salePrice)}
                                        </td>
                                        <td className="px-4 py-3">
                                            <span
                                                className={
                                                    product.isActive
                                                        ? 'rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800'
                                                        : 'rounded-full bg-muted px-2 py-1 text-xs font-medium text-muted-foreground'
                                                }
                                            >
                                                {product.isActive
                                                    ? 'เปิดใช้งาน'
                                                    : 'ปิดใช้งาน'}
                                            </span>
                                        </td>
                                        {canManageProducts ? (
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
                                                        แก้ไข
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
                    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed px-6 py-16 text-center">
                        <Package className="mb-4 size-10 text-muted-foreground" />
                        <h2 className="font-medium">ยังไม่มีสินค้า</h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            เพิ่มสินค้าแรกเพื่อเริ่มจัดทำรายการสินค้า
                        </p>
                        {canManageProducts ? (
                            <Button className="mt-5" asChild>
                                <Link href={create(team.slug)}>
                                    <Plus /> เพิ่มสินค้า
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

ProductsIndex.layout = (props: { team: ProductTeam }) => ({
    breadcrumbs: [
        {
            title: 'ภาพรวม',
            href: `/${props.team.slug}/dashboard`,
        },
        {
            title: 'สินค้า',
            href: index(props.team.slug),
        },
    ],
});
