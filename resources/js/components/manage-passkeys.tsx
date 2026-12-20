import { router } from '@inertiajs/react';
import { KeyRound } from 'lucide-react';
import { destroy } from '@/actions/Laravel/Passkeys/Http/Controllers/PasskeyRegistrationController';
import Heading from '@/components/heading';
import PasskeyItem from '@/components/passkey-item';
import PasskeyRegistration from '@/components/passkey-register';
import type { Passkey } from '@/types/auth';

export type Props = {
    canManagePasskeys?: boolean;
    passkeys?: Passkey[];
};

// const EmptyState = () => {
//     return (
//         <div className="p-8 text-center">
//             {/* <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-muted">
//                 <KeyRound className="h-7 w-7 text-muted-foreground" />
//             </div> */}
//             <p className="font-medium">ยังไม่มีพาสคีย์</p>
//             {/* <p className="mt-1 text-sm text-muted-foreground">
//                 เพิ่มพาสคีย์เพื่อเข้าสู่ระบบโดยไม่ต้องใช้รหัสผ่าน
//             </p> */}
//         </div>
//     );
// };

export default function ManagePasskeys(props: Props) {
    const passkeys = props.passkeys ?? [];

    const handleDelete = (id: number, onError: () => void) => {
        router.delete(destroy.url(id), {
            preserveScroll: true,
            onError,
        });
    };

    const handleRegisterSuccess = () => {
        router.reload();
    };

    if (!(props.canManagePasskeys ?? false)) {
        return null;
    }

    return (
        <div className="space-y-6">
            {/* <Heading
                variant="small"
                title="พาสคีย์"
                description="จัดการพาสคีย์สำหรับเข้าสู่ระบบโดยไม่ใช้รหัสผ่าน"
            /> */}

            {/* <div className="overflow-hidden rounded-lg border border-border">
                {passkeys.length > 0 ? (
                    passkeys.map((passkey) => (
                        <PasskeyItem
                            key={passkey.id}
                            passkey={passkey}
                            onDelete={handleDelete}
                        />
                    ))
                ) : (
                    <EmptyState />
                )}
            </div> */}

            {/* <PasskeyRegistration onSuccess={handleRegisterSuccess} /> */}
        </div>
    );
}
