import { Link } from '@inertiajs/react';
import { ArrowUpRight, Boxes, ChartNoAxesCombined, ShieldCheck } from 'lucide-react';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <main className="min-h-screen bg-slate-50 text-slate-950">
            <div className="grid min-h-screen lg:grid-cols-[minmax(0,1.08fr)_minmax(440px,0.92fr)]">
                <aside className="relative hidden overflow-hidden bg-slate-950 px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
                    <div className="absolute -left-32 top-20 size-96 rounded-full bg-cyan-500/15 blur-3xl" />
                    <div className="absolute -bottom-40 right-0 size-[30rem] rounded-full bg-blue-500/10 blur-3xl" />

                    <Link
                        href={home()}
                        className="relative z-10 inline-flex w-fit items-center gap-3"
                    >
                        <span className="flex size-11 items-center justify-center rounded-2xl bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-950/30">
                            <Boxes className="size-6" />
                        </span>
                        <span>
                            <span className="block text-lg font-semibold tracking-tight">
                                ERP System
                            </span>
                            <span className="block text-xs text-slate-400">
                                BUSINESS OPERATIONS
                            </span>
                        </span>
                    </Link>

                    <div className="relative z-10 max-w-xl">
                        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-cyan-200">
                            <span className="size-1.5 rounded-full bg-cyan-300" />
                            ระบบจัดการธุรกิจในที่เดียว
                        </p>
                        <h2 className="text-4xl leading-tight font-semibold tracking-tight xl:text-5xl">
                            งานหลังบ้าน
                            <br />
                            ที่ชัดเจนขึ้น
                            <span className="text-cyan-300"> ทุกวัน</span>
                        </h2>
                        <p className="mt-5 max-w-lg text-base leading-7 text-slate-300">
                            จัดการสินค้า ทีมงาน และข้อมูลธุรกิจอย่างเป็นระบบ
                            พร้อมใช้งานได้จากทุกหน้าจอ
                        </p>

                        <div className="mt-10 grid grid-cols-2 gap-3">
                            <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                                <div className="flex items-center justify-between text-slate-400">
                                    <span className="text-sm">จัดการสินค้า</span>
                                    <Boxes className="size-4 text-cyan-300" />
                                </div>
                                <p className="mt-5 text-lg font-medium">
                                    ข้อมูลครบในที่เดียว
                                </p>
                            </div>
                            <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                                <div className="flex items-center justify-between text-slate-400">
                                    <span className="text-sm">ภาพรวมธุรกิจ</span>
                                    <ChartNoAxesCombined className="size-4 text-cyan-300" />
                                </div>
                                <p className="mt-5 text-lg font-medium">
                                    เห็นสถานะได้ทันที
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="relative z-10 flex items-center justify-between text-xs text-slate-500">
                        <span>© {new Date().getFullYear()} ERP System</span>
                        <span className="inline-flex items-center gap-2">
                            <ShieldCheck className="size-4 text-cyan-300" />
                            ปกป้องข้อมูลด้วยระบบยืนยันตัวตน
                        </span>
                    </div>
                </aside>

                <section className="flex min-h-screen flex-col bg-white px-5 py-7 sm:px-10 lg:px-14">
                    <div className="lg:hidden">
                        <Link
                            href={home()}
                            className="inline-flex items-center gap-3"
                        >
                            <span className="flex size-10 items-center justify-center rounded-xl bg-slate-950 text-cyan-300">
                                <Boxes className="size-5" />
                            </span>
                            <span className="font-semibold">ERP System</span>
                        </Link>
                    </div>

                    <div className="flex flex-1 items-center justify-center py-10">
                        <div className="w-full max-w-md">
                            <div className="mb-8">
                                <p className="mb-3 text-sm font-medium text-cyan-700">
                                    ยินดีต้อนรับ
                                </p>
                                <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
                                    {title}
                                </h1>
                                {description ? (
                                    <p className="mt-2 text-sm leading-6 text-slate-500">
                                        {description}
                                    </p>
                                ) : null}
                            </div>
                            {children}
                        </div>
                    </div>

                    <footer className="flex items-center justify-between gap-4 text-xs text-slate-400">
                        <span>ระบบจัดการธุรกิจสำหรับทีมของคุณ</span>
                        <Link
                            href={home()}
                            className="inline-flex items-center gap-1 transition hover:text-slate-700"
                        >
                            หน้าหลัก <ArrowUpRight className="size-3.5" />
                        </Link>
                    </footer>
                </section>
            </div>
        </main>
    );
}
