import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, MailPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { login } from '@/routes';

export default function InvitationRequired() {
    return (
        <>
            <Head title="ต้องมีคำเชิญก่อนสมัคร" />

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <span className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700">
                    <MailPlus className="size-6" />
                </span>
                <h2 className="text-xl font-semibold text-slate-950">
                    สมัครสมาชิกได้ด้วยคำเชิญเท่านั้น
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                    ขอให้ผู้ดูแลระบบเชิญอีเมลของคุณเข้าร่วมทีม
                    แล้วเปิดลิงก์ในอีเมลเพื่อสร้างบัญชี
                </p>
                <Button className="mt-6 w-full" asChild>
                    <Link href={login()}>
                        <ArrowLeft className="size-4" />
                        กลับไปเข้าสู่ระบบ
                    </Link>
                </Button>
            </div>
        </>
    );
}

InvitationRequired.layout = {
    title: 'ยินดีต้อนรับ',
    description: 'ระบบนี้เปิดให้ใช้งานสำหรับสมาชิกที่ได้รับเชิญ',
};
