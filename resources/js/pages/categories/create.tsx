import { Head } from '@inertiajs/react';
import CategoryForm from '@/components/products/category-form';
import type { ProductTeam } from '@/components/products/product-form';
import { create, index } from '@/routes/categories';

export default function CategoriesCreate({ team }: { team: ProductTeam }) {
    return (
        <>
            <Head title="เพิ่มหมวดหมู่สินค้า" />
            <div className="mx-auto w-full max-w-7xl px-5 py-8 md:px-8">
                <CategoryForm team={team} />
            </div>
        </>
    );
}

CategoriesCreate.layout = (props: { team: ProductTeam }) => ({
    breadcrumbs: [
        {
            title: 'หมวดหมู่สินค้า',
            href: index(props.team.slug),
        },
        {
            title: 'เพิ่มหมวดหมู่',
            href: create(props.team.slug),
        },
    ],
});
