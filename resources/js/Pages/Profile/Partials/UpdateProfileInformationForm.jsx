import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import { useForm, usePage } from '@inertiajs/react';
import { Transition } from '@headlessui/react';
import { CheckCircle2 } from 'lucide-react';

export default function UpdateProfileInformation({ mustVerifyEmail, status, className = '' }) {
    const user = usePage().props.auth.user;

    const { data, setData, patch, errors, processing, recentlySuccessful } = useForm({
        first_name: user.first_name || '',
        middle_name: user.middle_name || '',
        last_name: user.last_name || '',
        email: user.email || '',
        course: user.course || '',
        user_status: user.user_status || 'IT Grad / Fresh Grad',
        target_job: user.target_job || 'Junior Web Developer',
    });

    const submit = (e) => {
        e.preventDefault();
        patch(route('profile.update'));
    };

    return (
        <section className={className}>
            <form onSubmit={submit} className="space-y-5">
                {/* First Name, Middle Name, Last Name (3 Columns) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                        <InputLabel htmlFor="first_name" value="First Name" className="text-xs font-semibold text-black" />
                        <TextInput
                            id="first_name"
                            className="mt-1.5 block w-full text-xs rounded-xl border-gray-200 focus:border-black focus:ring-black"
                            value={data.first_name}
                            onChange={(e) => setData('first_name', e.target.value)}
                            required
                            autoComplete="given-name"
                        />
                        <InputError className="mt-1" message={errors.first_name} />
                    </div>

                    <div>
                        <InputLabel htmlFor="middle_name" value="Middle Name (Optional)" className="text-xs font-semibold text-black" />
                        <TextInput
                            id="middle_name"
                            className="mt-1.5 block w-full text-xs rounded-xl border-gray-200 focus:border-black focus:ring-black"
                            value={data.middle_name}
                            onChange={(e) => setData('middle_name', e.target.value)}
                            placeholder="Optional"
                            autoComplete="additional-name"
                        />
                        <InputError className="mt-1" message={errors.middle_name} />
                    </div>

                    <div>
                        <InputLabel htmlFor="last_name" value="Last Name" className="text-xs font-semibold text-black" />
                        <TextInput
                            id="last_name"
                            className="mt-1.5 block w-full text-xs rounded-xl border-gray-200 focus:border-black focus:ring-black"
                            value={data.last_name}
                            onChange={(e) => setData('last_name', e.target.value)}
                            required
                            autoComplete="family-name"
                        />
                        <InputError className="mt-1" message={errors.last_name} />
                    </div>
                </div>

                {/* Email Address */}
                <div>
                    <InputLabel htmlFor="email" value="Email Address" className="text-xs font-semibold text-black" />
                    <TextInput
                        id="email"
                        type="email"
                        className="mt-1.5 block w-full text-xs rounded-xl border-gray-200 focus:border-black focus:ring-black"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        required
                        autoComplete="username"
                    />
                    <InputError className="mt-1" message={errors.email} />
                </div>

                {/* Course / Degree */}
                <div>
                    <InputLabel htmlFor="course" value="Degree / Course Program" className="text-xs font-semibold text-black" />
                    <TextInput
                        id="course"
                        type="text"
                        className="mt-1.5 block w-full text-xs rounded-xl border-gray-200 focus:border-black focus:ring-black"
                        value={data.course}
                        onChange={(e) => setData('course', e.target.value)}
                        placeholder="e.g. BS Information Technology, BS Computer Science"
                        required
                    />
                    <InputError className="mt-1" message={errors.course} />
                </div>

                {/* User Status Dropdown */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <InputLabel htmlFor="user_status" value="Current Status" className="text-xs font-semibold text-black" />
                        <select
                            id="user_status"
                            value={data.user_status}
                            onChange={(e) => setData('user_status', e.target.value)}
                            className="mt-1.5 block w-full text-xs rounded-xl border-gray-200 focus:border-black focus:ring-black py-2.5 bg-white"
                        >
                            <option value="IT Grad / Fresh Grad">IT Grad / Fresh Grad</option>
                            <option value="Career Shifter">Career Shifter</option>
                            <option value="Student / Graduating">Student / Graduating</option>
                        </select>
                        <InputError className="mt-1" message={errors.user_status} />
                    </div>

                    {/* Target Job Role Dropdown */}
                    <div>
                        <InputLabel htmlFor="target_job" value="Target Job Role" className="text-xs font-semibold text-black" />
                        <select
                            id="target_job"
                            value={data.target_job}
                            onChange={(e) => setData('target_job', e.target.value)}
                            className="mt-1.5 block w-full text-xs rounded-xl border-gray-200 focus:border-black focus:ring-black py-2.5 bg-white"
                        >
                            <option value="Junior Web Developer">Junior Web Developer</option>
                            <option value="Frontend Developer">Frontend Developer</option>
                            <option value="Backend Developer">Backend Developer</option>
                            <option value="Fullstack Developer">Fullstack Developer</option>
                            <option value="QA / Software Tester">QA / Software Tester</option>
                            <option value="IT Support Specialist">IT Support Specialist</option>
                        </select>
                        <InputError className="mt-1" message={errors.target_job} />
                    </div>
                </div>

                {/* Save Button */}
                <div className="flex items-center gap-4 pt-3">
                    <button
                        type="submit"
                        disabled={processing}
                        className="px-5 py-2.5 bg-black text-white text-xs font-semibold rounded-xl hover:bg-gray-800 transition-colors shadow-xs disabled:opacity-50"
                    >
                        Save Changes
                    </button>

                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out"
                        enterFrom="opacity-0"
                        leave="transition ease-in-out"
                        leaveTo="opacity-0"
                    >
                        <p className="text-xs font-medium text-green-600 flex items-center gap-1">
                            <CheckCircle2 className="w-4 h-4" /> Saved successfully.
                        </p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}