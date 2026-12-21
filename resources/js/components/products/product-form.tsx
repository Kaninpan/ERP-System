import { Form, Link } from '@inertiajs/react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { index as productsIndex, store, update } from '@/routes/products';

export type Product = {
    id: number;
    categoryId: number | null;
    categoryName: string | null;
    sku: string;
    name: string;
    description: string | null;
    unit: string;
    costPrice: string;
    salePrice: string;
    isActive: boolean;
};

export type ProductCategory = {
    id: number;
    name: string;
};

export type ProductTeam = {
    name: string;
    slug: string;
};

export default function ProductForm({
    team,
    product,
    categories,
}: {
    team: ProductTeam;
    product?: Product;
    categories: ProductCategory[];
}) {
    const form = product
        ? update.form([team.slug, product.id])
        : store.form(team.slug);

    return (
        <div className="max-w-2xl space-y-6">
            <Heading
                title={product ? 'แก้ไขสินค้า' : 'เพิ่มสินค้าใหม่'}
                description="จัดการรายละเอียดสินค้าและราคาของทีม"
            />

            <Form {...form} className="space-y-6">
                {({ errors, processing }) => (
                    <>
                        <div className="grid gap-2">
                            <Label htmlFor="sku">รหัสสินค้า (SKU)</Label>
                            <Input
                                id="sku"
                                name="sku"
                                defaultValue={product?.sku}
                                maxLength={64}
                                required
                            />
                            <InputError message={errors.sku} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="name">ชื่อสินค้า</Label>
                            <Input
                                id="name"
                                name="name"
                                defaultValue={product?.name}
                                maxLength={255}
                                required
                            />
                            <InputError message={errors.name} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="category_id">หมวดหมู่สินค้า</Label>
                            <select
                                id="category_id"
                                name="category_id"
                                defaultValue={
                                    product?.categoryId?.toString() ?? ''
                                }
                                className="h-9 rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                            >
                                <option value="">ไม่ระบุหมวดหมู่</option>
                                {categories.map((category) => (
                                    <option
                                        key={category.id}
                                        value={category.id}
                                    >
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                            <InputError message={errors.category_id} />
                            {categories.length === 0 ? (
                                <p className="text-xs text-muted-foreground">
                                    เพิ่มหมวดหมู่ได้ที่เมนูหมวดหมู่สินค้า
                                </p>
                            ) : null}
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="description">รายละเอียด</Label>
                            <textarea
                                id="description"
                                name="description"
                                defaultValue={product?.description ?? ''}
                                maxLength={2000}
                                rows={4}
                                className="rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                            />
                            <InputError message={errors.description} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="unit">หน่วยนับ</Label>
                            <Input
                                id="unit"
                                name="unit"
                                defaultValue={product?.unit ?? ''}
                                placeholder="ระบุหน่วยนับ เช่น ชิ้น, กล่อง, กิโลกรัม"
                                maxLength={32}
                                required
                            />
                            <InputError message={errors.unit} />
                            <p className="text-xs text-muted-foreground">
                                หน่วยนี้จะแสดงในยอดคงเหลือและจำนวนรับเข้า/เบิกออกในคลังสินค้า
                            </p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="grid gap-2">
                                <Label htmlFor="cost_price">ราคาทุน</Label>
                                <Input
                                    id="cost_price"
                                    name="cost_price"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    defaultValue={product?.costPrice ?? '0.00'}
                                    required
                                />
                                <InputError message={errors.cost_price} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="sale_price">ราคาขาย</Label>
                                <Input
                                    id="sale_price"
                                    name="sale_price"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    defaultValue={product?.salePrice ?? '0.00'}
                                    required
                                />
                                <InputError message={errors.sale_price} />
                            </div>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="is_active">สถานะ</Label>
                            <select
                                id="is_active"
                                name="is_active"
                                defaultValue={
                                    product?.isActive === false ? '0' : '1'
                                }
                                className="h-9 rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                            >
                                <option value="1">เปิดใช้งาน</option>
                                <option value="0">ปิดใช้งาน</option>
                            </select>
                            <InputError message={errors.is_active} />
                        </div>

                        <div className="flex items-center gap-3">
                            <Button type="submit" disabled={processing}>
                                {processing ? 'กำลังบันทึก…' : 'บันทึกสินค้า'}
                            </Button>
                            <Button variant="outline" asChild>
                                <Link href={productsIndex(team.slug)}>
                                    ยกเลิก
                                </Link>
                            </Button>
                        </div>
                    </>
                )}
            </Form>
        </div>
    );
}
