import React from 'react'
import { gql } from '@apollo/client'
import { useMutation } from '@apollo/client/react'
import { useState } from 'react'
import { useNavigate } from "react-router-dom";

const LOGIN_MUTATION = gql`mutation Login($email: String!) {
  login(email: $email)
}`
function Login() {
    const [email, setEmail] = useState("");
    const [login, { loading, error }] = useMutation(LOGIN_MUTATION);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {

            const response = await login({
                variables: { email: email },
            });

            console.log("response=>",response);
            let token = response.data.login;

            
            localStorage.setItem("token", token);

            navigate("/");

            alert("Login successful!");
        } catch (err) {
            console.error("Login Error:", err);
        }
    }
    
    return (
        <div className="min-h-screen flex justify-center items-center bg-gray-100 p-4">
            <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-6">
                <h2 className="text-2xl font-bold text-center mb-5">Login</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                {/* Email input */}
                <div>
                    <label className="block font-semibold text-gray-700 mb-1">
                    Email
                    </label>
                    <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    required
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                    />
                </div>

                {error && (
                    <p className="text-red-600 text-sm">Invalid login attempt.</p>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                >
                    {loading ? "Logging in..." : "Login"}
                </button>
                </form>
            </div>
        </div>
    )
}

export default Login