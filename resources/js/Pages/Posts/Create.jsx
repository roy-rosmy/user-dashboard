import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Create({ auth }) {

    const { data, setData, post, processing, errors } = useForm({
        title: '',
        body: ''
    });

    const submit = (e) => {
        e.preventDefault();
        post('/posts');
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Create Post
                </h2>
            }
        >
            <Head title="Create Post" />

            <div className="py-12">
                <div className="max-w-3xl mx-auto sm:px-6 lg:px-8">

                    <form
                        onSubmit={submit}
                        className="bg-white p-6 shadow sm:rounded-lg"
                    >

                        {/* Title */}
                        <div>
                            <input
                                type="text"
                                placeholder="Title"
                                value={data.title}
                                onChange={e => setData('title', e.target.value)}
                                className="border border-gray-300 p-2 w-full rounded"
                            />
                            {errors.title && (
                                <div className="text-red-500 text-sm mt-1">
                                    {errors.title}
                                </div>
                            )}
                        </div>

                        {/* Body */}
                        <div className="mt-4">
                            <textarea
                                placeholder="Body"
                                value={data.body}
                                onChange={e => setData('body', e.target.value)}
                                className="border border-gray-300 p-2 w-full rounded min-h-[150px]"
                            />
                            {errors.body && (
                                <div className="text-red-500 text-sm mt-1">
                                    {errors.body}
                                </div>
                            )}
                        </div>

                        {/* Actions */}
                        <div className="mt-6 flex items-center gap-3">

                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
                            >
                                Save
                            </button>
                            <Link
                                href="/posts"
                                className="text-gray-600 hover:underline"
                            >
                                Back
                            </Link>

                        </div>

                    </form>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}