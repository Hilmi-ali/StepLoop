"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { loginUser, googleLogin } from "@/features/auth/authService";

import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    try {
      await loginUser(email, password);

      router.push("/");
    } catch (error) {
      console.log(error);
    }
  }

  async function handleGoogle() {
    try {
      await googleLogin();

      router.push("/");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="w-[400px] p-6 rounded-xl bg-zinc-900">
        <h1 className="text-2xl font-bold">Login</h1>

        <div className="space-y-4 mt-6">
          <Input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button onClick={handleLogin} className="w-full">
            Login
          </Button>

          <Button variant="outline" onClick={handleGoogle} className="w-full">
            Login with Google
          </Button>
        </div>
      </div>
    </div>
  );
}
