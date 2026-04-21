import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function Index({ auth, posts, flash }) {

    const handleDelete = (id) => {

        if (!confirm("Are you sure you want to delete this post?")) return;

        router.delete(`/posts/${id}`, {
            preserveScroll: true,
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Posts
                </h2>
            }
        >
            <Head title="Posts" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">

                    <Link
                        href="/posts/create"
                        className="bg-blue-500 text-white px-4 py-2 rounded"
                    >
                        Create Post
                    </Link>

                    <div className="mt-6 bg-white shadow sm:rounded-lg p-6">

                        {posts.length === 0 && (
                            <p>No posts yet.</p>
                        )}

                        {posts.map((post) => (
                            <div key={post.id} className="border-b py-4">

                                <h3 className="text-lg font-bold">
                                    {post.title}
                                </h3>

                                <p className="text-gray-700">
                                    {post.body}
                                </p>

                                <p className="text-sm text-gray-500">
                                    Author: {post.user?.name}
                                </p>

                                {auth.user.id === post.user_id && (
                                    <div className='flex gap-3'>
                                        <Link
                                            href={`/posts/${post.id}/edit`}
                                            className="text-blue-600"
                                        >
                                            Edit
                                        </Link>

                                        <button
                                            onClick={() => handleDelete(post.id)}
                                            className="text-red-600"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}