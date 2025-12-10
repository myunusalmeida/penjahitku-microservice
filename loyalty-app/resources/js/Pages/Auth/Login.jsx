import { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import api from '../../api';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const submit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await api.post(
                `${import.meta.env.VITE_PENJAHITKU_API_URL}/api/login`,
                { email, password }
            );

            console.log(response);

            if (response.data.status === 'success') {
                localStorage.setItem('auth_token', response.data.token);
                localStorage.setItem('user', JSON.stringify(response.data.user));

                router.visit('/dashboard');
            } else {
                setError('Email atau password salah.');
            }
        } catch (err) {
            setError('Login gagal.');
        }
    };

    return (
        <div className="max-w-md mx-auto mt-20">
            <Head title="Login Loyalty App" />
            <h1 className="text-2xl font-bold mb-4">Loyalty Login</h1>

            {error && <div className="text-red-500 mb-3">{error}</div>}

            <form onSubmit={submit} className="space-y-4">
                <input
                    type="email"
                    className="w-full border border-gray-300 p-2 rounded-2xl py-3 px-4 focus:border-indigo-700 focus:shadow-sm outline-none"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    className="w-full border border-gray-300 p-2 rounded-2xl py-3 px-4 focus:border-indigo-700 focus:shadow-sm outline-none"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    type="submit"
                    className="w-full bg-indigo-600 text-white font-semibold py-3 px-4 rounded-2xl hover:bg-indigo-900"
                >
                    Login
                </button>
            </form>
        </div>
    );
}
