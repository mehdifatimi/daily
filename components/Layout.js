import Head from 'next/head';
import { useRouter } from 'next/router';
import { supabase } from '../lib/supabase';
import { useEffect, useState } from 'react';

export default function Layout({ children }) {
    const router = useRouter();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
            setUser(session?.user ?? null);
            if (event === 'SIGNED_OUT') {
                router.push('/login');
            }
        });

        return () => subscription.unsubscribe();
    }, [router]);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push('/login');
    };

    return (
        <div dir="rtl" className="min-h-screen bg-gray-50 font-sans text-gray-900">
            <Head>
                <title>منظم الحياة اليومية</title>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
            </Head>

            <nav className="bg-white shadow-sm">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <div className="flex-shrink-0 flex items-center">
                            <span className="text-2xl font-bold text-indigo-600">منظمي</span>
                        </div>
                        {user && (
                            <div className="flex items-center gap-4">
                                <span className="text-sm text-gray-600">{user.email}</span>
                                <button
                                    onClick={handleLogout}
                                    className="bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium"
                                >
                                    تسجيل الخروج
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </nav>

            <main className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                {children}
            </main>

            <footer className="mt-auto py-6 text-center text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} منظم الحياة اليومية - جميع الحقوق محفوظة
            </footer>
        </div>
    );
}
