import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowRight, Boxes, ShieldCheck, UsersRound } from 'lucide-react';
import AppLogoIcon from '@/components/app-logo-icon';
import { Button } from '@/components/ui/button';
import { dashboard, login } from '@/routes';

export default function Welcome() {
    const { auth, currentTeam } = usePage().props;
    const dashboardUrl = currentTeam ? dashboard(currentTeam.slug) : '/';

    return (
        <>
            <Head title="ระบบจัดการธุรกิจ" />
            <main className="min-h-screen overflow-hidden bg-slate-50">
                <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 md:px-8">
                    <Link
                        href={auth.user ? dashboardUrl : '/'}
                        className="flex items-center gap-3"
                    >
                        <span className="flex size-10 items-center justify-center rounded-xl bg-slate-950 text-cyan-200 shadow-lg shadow-slate-950/10">
                            <AppLogoIcon className="size-6" />
                        </span>
                        <span className="text-sm font-semibold tracking-tight text-slate-950">
                            ERP System
                        </span>
                    </Link>
                    {auth.user ? (
                        <Button asChild>
                            <Link href={dashboardUrl}>
                                ไปยังหน้าภาพรวม <ArrowRight />
                            </Link>
                        </Button>
                    ) : (
                        <Button variant="outline" asChild>
                            <Link href={login()}>เข้าสู่ระบบ</Link>
                        </Button>
                    )}
                </header>

                <section className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 pt-12 pb-16 md:px-8 md:pt-20 md:pb-24 lg:grid-cols-[1.05fr_0.95fr]">
                    <div className="relative z-10">
                        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white px-3 py-1.5 text-xs font-medium text-cyan-900 shadow-sm">
                            <span className="size-2 rounded-full bg-emerald-500" />
                            ระบบบริหารธุรกิจสำหรับทีมของคุณ
                        </div>
                        <h1 className="mt-6 max-w-2xl text-4xl leading-tight font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                            จัดการงานธุรกิจ
                            <span className="block text-cyan-800">
                                ให้เป็นระบบมากขึ้น
                            </span>
                        </h1>
                        <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                            รวมข้อมูลสินค้า สมาชิก และการทำงานของทีมไว้ในพื้นที่เดียว
                            ออกแบบมาเพื่อให้ธุรกิจขนาดเล็กเริ่มต้นได้อย่างเป็นขั้นตอน
                        </p>
                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            {auth.user ? (
                                <Button size="lg" asChild>
                                    <Link href={dashboardUrl}>
                                        เปิดหน้าภาพรวม <ArrowRight />
                                    </Link>
                                </Button>
                            ) : (
                                <Button size="lg" asChild>
                                    <Link href={login()}>
                                        เข้าสู่ระบบ <ArrowRight />
                                    </Link>
                                </Button>
                            )}
                            <p className="text-sm text-slate-500">
                                เปิดบัญชีได้เมื่อได้รับคำเชิญจากผู้ดูแล
                            </p>
                        </div>
                        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-slate-200 pt-6 text-sm text-slate-600">
                            <span className="flex items-center gap-2">
                                <ShieldCheck className="size-4 text-emerald-700" />
                                ยืนยันอีเมลก่อนใช้งาน
                            </span>
                            <span className="flex items-center gap-2">
                                <UsersRound className="size-4 text-cyan-800" />
                                แยกพื้นที่ทำงานตามทีม
                            </span>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute -inset-8 rounded-full bg-cyan-200/50 blur-3xl" />
                        <div className="relative rounded-[2rem] border border-white/80 bg-white p-3 shadow-2xl shadow-slate-900/10">
                            <div className="overflow-hidden rounded-[1.5rem] bg-slate-950 p-6 text-white sm:p-8">
                                <p className="mb-5 text-[11px] font-medium tracking-wide text-cyan-200">
                                    ภาพตัวอย่างหน้าจอระบบ
                                </p>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="flex size-10 items-center justify-center rounded-xl bg-cyan-300 text-slate-950">
                                            <Boxes className="size-5" />
                                        </span>
                                        <div>
                                            <p className="text-sm font-semibold">
                                                พื้นที่ทำงาน
                                            </p>
                                            <p className="mt-0.5 text-xs text-slate-400">
                                                ภาพรวมการจัดการ
                                            </p>
                                        </div>
                                    </div>
                                    <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                                        พร้อมใช้งาน
                                    </span>
                                </div>
                                <div className="mt-8 grid grid-cols-2 gap-3">
                                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                        <p className="text-xs text-slate-400">
                                            แคตตาล็อกสินค้า
                                        </p>
                                        <p className="mt-3 text-lg font-semibold">
                                            จัดการรายการ
                                        </p>
                                        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
                                            <div className="h-full w-2/3 rounded-full bg-cyan-300" />
                                        </div>
                                    </div>
                                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                        <p className="text-xs text-slate-400">
                                            สมาชิกในทีม
                                        </p>
                                        <p className="mt-3 text-lg font-semibold">
                                            ทำงานร่วมกัน
                                        </p>
                                        <div className="mt-4 flex -space-x-2">
                                            {['ก', 'น', 'พ'].map(
                                                (initial, index) => (
                                                    <span
                                                        key={initial}
                                                        className={`flex size-7 items-center justify-center rounded-full border-2 border-slate-900 text-[10px] font-semibold text-slate-950 ${
                                                            index === 0
                                                                ? 'bg-cyan-300'
                                                                : index === 1
                                                                  ? 'bg-emerald-300'
                                                                  : 'bg-amber-200'
                                                        }`}
                                                    >
                                                        {initial}
                                                    </span>
                                                ),
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm font-medium">
                                            จัดการได้จากที่เดียว
                                        </p>
                                        <ArrowRight className="size-4 text-cyan-300" />
                                    </div>
                                    <p className="mt-2 text-xs leading-5 text-slate-400">
                                        สินค้า · ทีม · สิทธิ์การเข้าถึง
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="border-t border-slate-200 bg-white">
                    <div className="mx-auto grid w-full max-w-7xl gap-6 px-5 py-10 md:grid-cols-3 md:px-8 md:py-14">
                        {[
                            {
                                icon: Boxes,
                                title: 'จัดการสินค้า',
                                description:
                                    'เก็บรหัส รายละเอียด หน่วยนับ และราคาสินค้าไว้ในรายการเดียว',
                            },
                            {
                                icon: UsersRound,
                                title: 'ทำงานเป็นทีม',
                                description:
                                    'เชิญสมาชิกและกำหนดบทบาทการเข้าถึงให้เหมาะกับหน้าที่',
                            },
                            {
                                icon: ShieldCheck,
                                title: 'ควบคุมการเข้าถึง',
                                description:
                                    'ข้อมูลแยกตามทีม พร้อมการยืนยันอีเมลเพื่อปกป้องบัญชี',
                            },
                        ].map(({ icon: Icon, title, description }) => (
                            <article
                                key={title}
                                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5"
                            >
                                <Icon className="size-5 text-cyan-800" />
                                <h2 className="mt-4 font-semibold text-slate-950">
                                    {title}
                                </h2>
                                <p className="mt-2 text-sm leading-6 text-slate-600">
                                    {description}
                                </p>
                            </article>
                        ))}
                    </div>
                </section>
            </main>
        </>
    );
}
