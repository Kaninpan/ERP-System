import { Form, Head, Link } from '@inertiajs/react';
import { FolderTree, Plus, Trash2 } from 'lucide-react';
import Heading from '@/components/heading';
import type { ProductCategoryRecord } from '@/components/products/category-form';
import type { ProductTeam } from '@/components/products/product-form';
import { Button } from '@/components/ui/button';
import { create, destroy, edit, index } from '@/routes/categories';
import { index as productsIndex } from '@/routes/products';

type Props = {
    team: ProductTeam;
    canManageCategories: boolean;
    categories: {
        data: ProductCategoryRecord[];
        prev_page_url: string | null;
        next_page_url: string | null;
        current_page: number;
        last_page: number;
    };
};

export default function CategoriesIndex({
    team,
    canManageCategories,
    categories,
}: Props) {
    return (
        <>
            <Head title="หมวดหมู่สินค้า" />

            <div className="mx-auto w-full max-w-7xl space-y-6 px-5 py-8 md:px-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <Heading
                        title="หมวดหมู่สินค้า"
                        description={`จัดกลุ่มสินค้าในทีม ${team.name}`}
                    />
                    {canManageCategories ? (
                        <Button asChild>
                            <Link href={create(team.slug)}>
                                <Plus /> เพิ่มหมวดหมู่
                            </Link>
                        </Button>
                    ) : null}
                </div>

                {categories.data.length > 0 ? (
                    <div className="overflow-x-auto rounded-lg border bg-white">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-muted/50 text-muted-foreground">
                                <tr>
                                    <th className="px-4 py-3 font-medium">
                                        ชื่อหมวดหมู่
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        รายละเอียด
                                    </th>
                                    <th className="px-4 py-3 text-right font-medium">
                                        จำนวนสินค้า
                                    </th>
                                    {canManageCategories ? (
                                        <th className="px-4 py-3">
                                            <span className="sr-only">
                                                การจัดการ
                                            </span>
                                        </th>
                                    ) : null}
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {categories.data.map((category) => (
                                    <tr key={category.id}>
                                        <td className="px-4 py-3 font-medium">
                                            {category.name}
                                        </td>
                                        <td className="max-w-md px-4 py-3 text-muted-foreground">
                                            {category.description || '-'}
                                        </td>
                                        <td className="px-4 py-3 text-right tabular-nums">
                                            {category.productsCount}
                                        </td>
                                        {canManageCategories ? (
                                            <td className="px-4 py-3">
                                                <div className="flex justify-end gap-2">
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        asChild
                                                    >
                                                        <Link
                                                            href={edit([
                                                                team.slug,
                                                                category.id,
                                                            ])}
                                                        >
                                                            แก้ไข
                                                        </Link>
                                                    </Button>
                                                    <Form
                                                        {...destroy.form([
                                                            team.slug,
                                                            category.id,
                                                        ])}
                                                    >
                                                        <Button
                                                            type="submit"
                                                            variant="outline"
                                                            size="sm"
                                                            aria-label={`ลบหมวดหมู่ ${category.name}`}
                                                            onClick={(
                                                                event,
                                                            ) => {
                                                                if (
                                                                    !window.confirm(
                                                                        `ยืนยันการลบหมวดหมู่ "${category.name}"? สินค้าในหมวดนี้จะไม่ถูกลบ`,
                                                                    )
                                                                ) {
                                                                    event.preventDefault();
                                                                }
                                                            }}
                                                        >
                                                            <Trash2 className="size-4" />
                                                        </Button>
                                                    </Form>
                                                </div>
                                            </td>
                                        ) : null}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed bg-white px-6 py-16 text-center">
                        <FolderTree className="mb-4 size-10 text-muted-foreground" />
                        <h2 className="font-medium">ยังไม่มีหมวดหมู่สินค้า</h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            เพิ่มหมวดหมู่เพื่อจัดกลุ่มสินค้าในทีม
                        </p>
                        {canManageCategories ? (
                            <Button className="mt-5" asChild>
                                <Link href={create(team.slug)}>
                                    <Plus /> เพิ่มหมวดหมู่
                                </Link>
                            </Button>
                        ) : null}
                    </div>
                )}

                {categories.last_page > 1 ? (
                    <div className="flex items-center justify-between text-sm">
                        {categories.prev_page_url ? (
                            <Button variant="outline" asChild>
                                <Link href={categories.prev_page_url}>
                                    ก่อนหน้า
                                </Link>
                            </Button>
                        ) : (
                            <Button variant="outline" disabled>
                                ก่อนหน้า
                            </Button>
                        )}
                        <span className="text-muted-foreground">
                            หน้า {categories.current_page} จาก{' '}
                            {categories.last_page}
                        </span>
                        {categories.next_page_url ? (
                            <Button variant="outline" asChild>
                                <Link href={categories.next_page_url}>
                                    ถัดไป
                                </Link>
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

CategoriesIndex.layout = (props: { team: ProductTeam }) => ({
    breadcrumbs: [
        {
            title: 'สินค้า',
            href: productsIndex(props.team.slug),
        },
        {
            title: 'หมวดหมู่สินค้า',
            href: index(props.team.slug),
        },
    ],
});
