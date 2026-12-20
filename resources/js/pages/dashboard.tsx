import { Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { ArrowUpRight, Boxes, ShieldCheck, UsersRound } from 'lucide-react';
import { useState } from 'react';
import PendingInvitationsModal from '@/components/pending-invitations-modal';
import { Button } from '@/components/ui/button';
import { dashboard } from '@/routes';
import { index as productsIndex } from '@/routes/products';
import { index as teamsIndex } from '@/routes/teams';
import type { Auth, DashboardInvitation, Team } from '@/types';

type Props = {
    auth: Auth;
    currentTeam: Team | null;
    pendingInvitations?: DashboardInvitation[];
};

export default function Dashboard({
    auth,
    currentTeam,
    pendingInvitations = [],
}: Props) {
    const [showInvitations, setShowInvitations] = useState(
        pendingInvitations.length > 0,
    );

    return (
        <>
            <Head title="ภาพรวม" />
            <PendingInvitationsModal
                invitations={pendingInvitations}
                open={pendingInvitations.length > 0 && showInvitations}
                onOpenChange={setShowInvitations}
            />
            <main className="mx-auto w-full max-w-7xl space-y-8 px-5 py-8 md:px-8">
                <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 px-6 py-8 text-white shadow-xl shadow-slate-900/10 sm:px-9 sm:py-10">
                    <div className="absolute -top-20 right-0 size-72 rounded-full bg-cyan-400/10 blur-3xl" />
                    <div className="relative max-w-2xl">
                        <p className="text-sm font-medium text-cyan-200">
                            พื้นที่ทำงานของคุณ
                        </p>
                        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                            สวัสดี, {auth.user.name}
                        </h1>
                        <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                            {currentTeam
                                ? `ยินดีต้อนรับกลับสู่ทีม ${currentTeam.name} จัดการข้อมูลธุรกิจของคุณได้จากเมนูด้านล่าง`
                                : 'เริ่มต้นจัดระเบียบข้อมูลธุรกิจและชวนทีมของคุณเข้ามาทำงานร่วมกัน'}
                        </p>
                        <div className="mt-6 flex flex-wrap gap-3">
                            {currentTeam ? (
                                <Button
                                    asChild
                                    className="bg-cyan-300 text-slate-950 hover:bg-cyan-200"
                                >
                                    <Link
                                        href={productsIndex(currentTeam.slug)}
                                    >
                                        <Boxes />
                                        ไปที่สินค้า
                                    </Link>
                                </Button>
                            ) : (
                                <Button
                                    asChild
                                    className="bg-cyan-300 text-slate-950 hover:bg-cyan-200"
                                >
                                    <Link href={teamsIndex()}>
                                        <UsersRound />
                                        จัดการทีม
                                    </Link>
                                </Button>
                            )}
                        </div>
                    </div>
                </section>

                <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    <Link
                        href={
                            currentTeam
                                ? productsIndex(currentTeam.slug)
                                : teamsIndex()
                        }
                        className="group rounded-2xl border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-200 hover:shadow-md"
                    >
                        <div className="flex items-start justify-between">
                            <span className="flex size-11 items-center justify-center rounded-xl bg-cyan-50 text-cyan-800">
                                <Boxes className="size-5" />
                            </span>
                            <ArrowUpRight className="size-4 text-slate-400 transition group-hover:text-cyan-700" />
                        </div>
                        <h2 className="mt-5 font-semibold">สินค้า</h2>
                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                            จัดการรหัสสินค้า รายละเอียด หน่วยนับ และราคา
                        </p>
                    </Link>

                    <Link
                        href={teamsIndex()}
                        className="group rounded-2xl border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-200 hover:shadow-md"
                    >
                        <div className="flex items-start justify-between">
                            <span className="flex size-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                                <UsersRound className="size-5" />
                            </span>
                            <ArrowUpRight className="size-4 text-slate-400 transition group-hover:text-cyan-700" />
                        </div>
                        <h2 className="mt-5 font-semibold">ทีมและสมาชิก</h2>
                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                            จัดการทีม เชิญสมาชิก และกำหนดบทบาทการใช้งาน
                        </p>
                    </Link>

                    <div className="rounded-2xl border bg-white p-5 shadow-sm sm:col-span-2 xl:col-span-1">
                        <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                            <ShieldCheck className="size-5" />
                        </div>
                        <h2 className="mt-5 font-semibold">ความปลอดภัยของบัญชี</h2>
                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                            {auth.user.email_verified_at
                                ? 'ยืนยันอีเมลแล้ว บัญชีของคุณพร้อมใช้งาน'
                                : 'กรุณายืนยันอีเมลเพื่อเปิดใช้งานบัญชีอย่างสมบูรณ์'}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-emerald-700">
                            <span className="size-2 rounded-full bg-emerald-500" />
                            {auth.user.email_verified_at
                                ? 'ยืนยันแล้ว'
                                : 'รอยืนยันอีเมล'}
                        </span>
                    </div>
                </section>

                <section className="rounded-2xl border bg-white p-6 shadow-sm sm:p-8">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="text-sm font-medium text-cyan-800">
                                เริ่มต้นใช้งาน
                            </p>
                            <h2 className="mt-1 text-xl font-semibold tracking-tight">
                                พร้อมจัดการธุรกิจในที่เดียว
                            </h2>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            {currentTeam
                                ? `ทีมปัจจุบัน: ${currentTeam.name}`
                                : 'เลือกหรือสร้างทีมเพื่อเริ่มต้น'}
                        </p>
                    </div>
                    <div className="mt-6 grid gap-3 sm:grid-cols-3">
                        {[
                            'เพิ่มสินค้าและกำหนดราคา',
                            'เชิญสมาชิกเข้าร่วมทีม',
                            'กำหนดสิทธิ์ให้เหมาะกับบทบาท',
                        ].map((step, index) => (
                            <div
                                key={step}
                                className="flex items-start gap-3 rounded-xl bg-slate-50 p-4"
                            >
                                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-xs font-semibold text-cyan-800 shadow-sm">
                                    {index + 1}
                                </span>
                                <p className="pt-1 text-sm leading-5 text-slate-700">
                                    {step}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </>
    );
}

Dashboard.layout = (props: { currentTeam?: { slug: string } | null }) => ({
    breadcrumbs: [
        {
            title: 'ภาพรวม',
            href: props.currentTeam ? dashboard(props.currentTeam.slug) : '/',
        },
    ],
});
