import { Head } from '@inertiajs/react';
import ProductForm, {
    type ProductTeam,
} from '@/components/products/product-form';
import { create, index } from '@/routes/products';

export default function ProductsCreate({ team }: { team: ProductTeam }) {
    return (
        <>
            <Head title="เพิ่มสินค้า" />
            <div className="mx-auto w-full max-w-7xl px-5 py-8 md:px-8">
                <ProductForm team={team} />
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
