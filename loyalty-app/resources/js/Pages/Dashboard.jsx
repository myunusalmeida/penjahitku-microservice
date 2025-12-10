import { useEffect, useState } from 'react';
import { Head, router } from '@inertiajs/react';
import api from '../api';

export default function Dashboard() {
    const [points, setPoints] = useState(0);
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        async function fetchPoints() {
            const res = await api.get(
                `${import.meta.env.VITE_LOYALTY_SERVICE_URL}/api/points/user/${user.id}`
            );
            setPoints(res.data.total_points);
        }

        fetchPoints();
    }, []);

    const logout = () => {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user');
        router.visit('/');
    };

    return (
        <div className="max-w-xl mx-auto mt-10 space-y-6">
            <Head title="Dashboard Loyalty" />
            {/* Header */}
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Loyalty Dashboard</h1>
                <button
                    onClick={() => router.visit('/redeem')}
                    className="bg-indigo-600 text-white px-4 py-2 rounded"
                >
                    Redeem Poin
                </button>
                <button
                    onClick={logout}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                >
                    Logout
                </button>
            </div>

            {/* Card Poin */}
            <div className="mt-4 bg-gray-100 p-4 rounded shadow">
                <p className="text-xl">Hello, {user.name}</p>
                <p className="text-2xl font-bold mt-2">
                    Poin Kamu: {points}
                </p>
            </div>
        </div>
    );
}
