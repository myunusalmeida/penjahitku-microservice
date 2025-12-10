import { useState } from 'react';
import api from '../api';
import { router } from '@inertiajs/react';

export default function Redeem() {
    const user = JSON.parse(localStorage.getItem('user'));

    const [type, setType] = useState('gopay');
    const [points, setPoints] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const submit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        try {
            const response = await api.post(
                `${import.meta.env.VITE_LOYALTY_SERVICE_URL}/api/points/redeem`,
                {
                    user_id: user.id,
                    redeem_type: type,
                    points: Number(points),
                }
            );

            if (response.data.status === 'success') {
                setMessage("SUCCESS — Poin berhasil ditukarkan!");
                setPoints('');
            } else {
                setError(response.data.message);
            }
        } catch (err) {
            setError("Terjadi kesalahan pada server.");
        }
    };

    return (
        <div className="max-w-lg mx-auto mt-10 space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Redeem Poin</h1>

                <button
                    onClick={() => router.visit('/dashboard')}
                    className="bg-gray-700 text-white px-3 py-1 rounded"
                >
                    Back
                </button>
            </div>

            {/* Success Message */}
            {message && (
                <div className="p-3 bg-green-200 text-green-700 rounded">
                    {message}
                </div>
            )}

            {/* Error Message */}
            {error && (
                <div className="p-3 bg-red-200 text-red-700 rounded">
                    {error}
                </div>
            )}

            <div className="bg-gray-100 p-6 rounded shadow space-y-5">
                <form onSubmit={submit} className="space-y-4">

                    {/* Jenis Redeem */}
                    <div>
                        <label className="block mb-1 font-semibold">
                            Pilih Tipe Redeem
                        </label>
                        <select
                            value={type}
                            onChange={(e) => setType(e.target.value)}
                            className="w-full border p-2 rounded"
                        >
                            <option value="gopay">GoPay</option>
                            <option value="pulsa">Pulsa</option>
                            <option value="produk_gratis">Produk Gratis</option>
                        </select>
                    </div>

                    {/* Jumlah Poin */}
                    <div>
                        <label className="block mb-1 font-semibold">
                            Jumlah Poin
                        </label>
                        <input
                            type="number"
                            className="w-full border p-2 rounded"
                            placeholder="Masukkan jumlah poin"
                            value={points}
                            onChange={(e) => setPoints(e.target.value)}
                        />
                    </div>

                    {/* Button Submit */}
                    <button
                        type="submit"
                        className="bg-blue-600 text-white w-full py-2 rounded"
                    >
                        Tukarkan Poin
                    </button>
                </form>
            </div>
        </div>
    );
}
