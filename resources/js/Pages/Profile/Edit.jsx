import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import { Head } from '@inertiajs/react';
import { User, Lock, Trash2, Sparkles } from 'lucide-react';

export default function Edit({ mustVerifyEmail, status }) {
    return (
        <AuthenticatedLayout
            header={
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-black">
                        Account Settings
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">
                        Manage your profile information, job preferences, and account security.
                    </p>
                </div>
            }
        >
            <Head title="Profile Settings - JobHelper" />

            <div className="max-w-4xl space-y-8">
                {/* 1. Profile Information & Career Target Form */}
                <div className="bg-white border border-gray-200/80 rounded-3xl p-6 sm:p-8 shadow-xs">
                    <div className="flex items-center gap-3 pb-6 mb-6 border-b border-gray-100">
                        <div className="p-2.5 bg-black text-white rounded-xl">
                            <User className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-black">Profile Information</h3>
                            <p className="text-xs text-gray-400">Update your account details and interview preferences.</p>
                        </div>
                    </div>

                    <UpdateProfileInformationForm
                        mustVerifyEmail={mustVerifyEmail}
                        status={status}
                        className="max-w-xl"
                    />
                </div>

                {/* 2. Security & Password Update Form */}
                <div className="bg-white border border-gray-200/80 rounded-3xl p-6 sm:p-8 shadow-xs">
                    <div className="flex items-center gap-3 pb-6 mb-6 border-b border-gray-100">
                        <div className="p-2.5 bg-black text-white rounded-xl">
                            <Lock className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-black">Update Password</h3>
                            <p className="text-xs text-gray-400">Ensure your account is using a long, random password to stay secure.</p>
                        </div>
                    </div>

                    <UpdatePasswordForm className="max-w-xl" />
                </div>

                {/* 3. Danger Zone / Delete Account Form */}
                <div className="bg-white border border-red-100 rounded-3xl p-6 sm:p-8 shadow-xs">
                    <div className="flex items-center gap-3 pb-6 mb-6 border-b border-red-100">
                        <div className="p-2.5 bg-red-50 text-red-600 rounded-xl">
                            <Trash2 className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-red-600">Delete Account</h3>
                            <p className="text-xs text-gray-400">Once your account is deleted, all resources and data will be permanently removed.</p>
                        </div>
                    </div>

                    <DeleteUserForm className="max-w-xl" />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}