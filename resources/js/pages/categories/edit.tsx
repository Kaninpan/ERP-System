import { Head } from '@inertiajs/react';
import CategoryForm, {
    type ProductCategoryRecord,
} from '@/components/products/category-form';
import type { ProductTeam } from '@/components/products/product-form';
import { edit, index } from '@/routes/categories';

export default function CategoriesEdit({
    team,
    category,
}: {
    team: ProductTeam;
    category: ProductCategoryRecord;
}) {
    return (
        <>
            <Head title={`แก้ไข ${category.name}`} />
            <div className="mx-auto w-full max-w-7xl px-5 py-8 md:px-8">
                <CategoryForm team={team} category={category} />
            </div>
        </>
    );
}

CategoriesEdit.layout = (props: {
    team: ProductTeam;
    category: ProductCategoryRecord;
}) => ({
    breadcrumbs: [
        {
            title: 'หมวดหมู่สินค้า',
            href: index(props.team.slug),
        },
        {
            title: props.category.name,
            href: edit([props.team.slug, props.category.id]),
        },
    ],
});
