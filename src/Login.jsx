import React, { useState } from 'react';
import { userService } from './services/userService';

const Login = ({ onLogin }) => {
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });

    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        const authenticatedUser = userService.authenticateUser(formData.username, formData.password);
        
        if (authenticatedUser) {
            onLogin(authenticatedUser.userType, authenticatedUser.username);
        } else {
            setError('Invalid username or password, or account is inactive');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 flex items-center justify-center p-4">
            <div className="bg-white backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-200 p-10 w-full max-w-md">
                <div className="text-center mb-10">
                    <div className="w-20 h-20 bg-orange-500 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg">
                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                        </svg>
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-3">Railway Security Portal</h1>
                    <p className="text-gray-600 text-lg">Secure access to railway operations</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">
                            Username
                        </label>
                        <input
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/20 transition-all duration-300 text-gray-900 text-lg"
                            placeholder="Enter your username"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">
                            Password
                        </label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/20 transition-all duration-300 text-gray-900 text-lg"
                            placeholder="Enter your password"
                        />
                    </div>

                    {error && (
                        <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-lg">
                            <div className="flex">
                                <div className="flex-shrink-0">
                                    <svg className="h-5 w-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <div className="ml-3">
                                    <p className="text-sm text-red-700 font-medium">{error}</p>
                                </div>
                            </div>
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-4 px-6 rounded-xl hover:from-orange-600 hover:to-orange-700 focus:outline-none focus:ring-4 focus:ring-orange-500/30 transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                    >
                        Sign In Securely
                    </button>
                </form>

                <div className="mt-8 p-6 bg-gray-50 rounded-xl border border-gray-200">
                    <p className="text-sm text-gray-700 font-semibold mb-4 text-center">Demo Credentials</p>
                    <div className="text-xs text-gray-600 space-y-2">
                        <div className="flex justify-between items-center p-2 bg-white rounded-lg">
                            <span className="font-medium">Admin:</span>
                            <span className="text-gray-500">admin / admin123</span>
                        </div>
                        <div className="flex justify-between items-center p-2 bg-white rounded-lg">
                            <span className="font-medium">Station Master:</span>
                            <span className="text-gray-500">stationmaster / station123</span>
                        </div>
                        <div className="flex justify-between items-center p-2 bg-white rounded-lg">
                            <span className="font-medium">Section Controller:</span>
                            <span className="text-gray-500">controller / section123</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
