import { useForm, Link } from '@inertiajs/react';

export default function Edit({ post }) {
    const { data, setData, put, processing, errors } = useForm({
        title: post.title,
        body: post.body,
    });

    const submit = (e) => {
        e.preventDefault();
        put(`/posts/${post.id}`);
    };

    return (
        <div className="max-w-2xl mx-auto mt-10 p-6 bg-white shadow rounded">

            <h1 className="text-2xl font-bold mb-6">Edit Post</h1>

            <form onSubmit={submit} className="space-y-4">

                {/* Title */}
                <div>
                    <input
                        className="w-full border rounded px-3 py-2 focus:outline-none focus:ring"
                        value={data.title}
                        onChange={e => setData('title', e.target.value)}
                        placeholder="Title"
                    />
                    {errors.title && (
                        <div className="text-red-500 text-sm mt-1">
                            {errors.title}
                        </div>
                    )}
                </div>

                {/* Body */}
                <div>
                    <textarea
                        className="w-full border rounded px-3 py-2 h-32 focus:outline-none focus:ring"
                        value={data.body}
                        onChange={e => setData('body', e.target.value)}
                        placeholder="Body"
                    />
                    {errors.body && (
                        <div className="text-red-500 text-sm mt-1">
                            {errors.body}
                        </div>
                    )}
                </div>

                {/* Buttons */}
                <div className="flex items-center gap-3">
                    <button
                        type="submit"
                        disabled={processing}
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                    >
                        Update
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
    );
}