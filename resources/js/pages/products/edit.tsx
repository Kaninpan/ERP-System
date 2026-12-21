import { Head } from '@inertiajs/react';
import ProductForm, {
    type Product,
    type ProductCategory,
    type ProductTeam,
} from '@/components/products/product-form';
import { edit, index } from '@/routes/products';

export default function ProductsEdit({
    team,
    product,
    categories,
}: {
    team: ProductTeam;
    product: Product;
    categories: ProductCategory[];
}) {
    return (
        <>
            <Head title={`แก้ไข ${product.name}`} />
            <div className="mx-auto w-full max-w-7xl px-5 py-8 md:px-8">
                <ProductForm
                    team={team}
                    product={product}
                    categories={categories}
                />
            </div>
        </>
    );
}

ProductsEdit.layout = (props: { team: ProductTeam; product: Product }) => ({
    breadcrumbs: [
        {
            title: 'สินค้า',
            href: index(props.team.slug),
        },
        {
            title: props.product.name,
            href: edit([props.team.slug, props.product.id]),
        },
    ],
});
