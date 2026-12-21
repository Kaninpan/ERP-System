import { Head } from '@inertiajs/react';
import ProductForm, {
    type ProductCategory,
    type ProductTeam,
} from '@/components/products/product-form';
import { create, index } from '@/routes/products';

export default function ProductsCreate({
    team,
    categories,
}: {
    team: ProductTeam;
    categories: ProductCategory[];
}) {
    return (
        <>
            <Head title="เพิ่มสินค้า" />
            <div className="mx-auto w-full max-w-7xl px-5 py-8 md:px-8">
                <ProductForm team={team} categories={categories} />
            </div>
        </>
    );
}

ProductsCreate.layout = (props: { team: ProductTeam }) => ({
    breadcrumbs: [
        {
            title: 'สินค้า',
            href: index(props.team.slug),
        },
        {
            title: 'เพิ่มสินค้า',
            href: create(props.team.slug),
        },
    ],
});
