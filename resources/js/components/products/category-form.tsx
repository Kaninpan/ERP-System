import { Form, Link } from '@inertiajs/react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { index, store, update } from '@/routes/categories';
import type { ProductTeam } from '@/components/products/product-form';

export type ProductCategoryRecord = {
    id: number;
    name: string;
    description: string | null;
    productsCount: number;
};

export default function CategoryForm({
    team,
    category,
}: {
    team: ProductTeam;
    category?: ProductCategoryRecord;
}) {
    const form = category
        ? update.form([team.slug, category.id])
        : store.form(team.slug);

    return (
        <div className="max-w-2xl space-y-6">
            <Heading
                title={category ? 'แก้ไขหมวดหมู่สินค้า' : 'เพิ่มหมวดหมู่สินค้า'}
                description="จัดกลุ่มสินค้าเพื่อให้ค้นหาและจัดการได้ง่ายขึ้น"
            />

            <Form {...form} className="space-y-6">
                {({ errors, processing }) => (
                    <>
                        <div className="grid gap-2">
                            <Label htmlFor="name">ชื่อหมวดหมู่</Label>
                            <Input
                                id="name"
                                name="name"
                                defaultValue={category?.name}
                                maxLength={255}
                                required
                            />
                            <InputError message={errors.name} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="description">รายละเอียด</Label>
                            <textarea
                                id="description"
                                name="description"
                                defaultValue={category?.description ?? ''}
                                maxLength={500}
                                rows={4}
                                className="rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                            />
                            <InputError message={errors.description} />
                        </div>

                        <div className="flex items-center gap-3">
                            <Button type="submit" disabled={processing}>
                                {processing ? 'กำลังบันทึก…' : 'บันทึกหมวดหมู่'}
                            </Button>
                            <Button variant="outline" asChild>
                                <Link href={index(team.slug)}>ยกเลิก</Link>
                            </Button>
                        </div>
                    </>
                )}
            </Form>
        </div>
    );
}
