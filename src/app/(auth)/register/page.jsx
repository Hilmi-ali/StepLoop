"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { registerUser } from "@/features/auth/authService";

import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleRegister() {
    try {
      await registerUser(email, password, name);

      router.push("/");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-zinc-900 p-6 rounded-xl w-[400px]">
        <h1 className="text-2xl font-bold">Register</h1>

        <div className="space-y-4 mt-6">
          <Input
            placeholder="Nama"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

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

          <Button onClick={handleRegister} className="w-full">
            Register
          </Button>
        </div>
      </div>
    </div>
  );
}
