"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { loginSchema, type LoginValues } from "@/lib/validations/auth";

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "admin@commerce.dev",
      password: "password123"
    }
  });

  const onSubmit = async (values: LoginValues) => {
    document.cookie = `role=${values.email.startsWith("admin") ? "admin" : "user"}; path=/`;
    await new Promise((resolve) => setTimeout(resolve, 200));
    toast.success("Signed in with demo session");
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-4 rounded-lg border bg-card p-6 shadow-soft">
      <label className="grid gap-2 text-sm font-medium">
        Email
        <Input type="email" {...register("email")} />
        {errors.email ? <span className="text-xs font-normal text-destructive">{errors.email.message}</span> : null}
      </label>
      <label className="grid gap-2 text-sm font-medium">
        Password
        <Input type="password" {...register("password")} />
        {errors.password ? (
          <span className="text-xs font-normal text-destructive">{errors.password.message}</span>
        ) : null}
      </label>
      <Button disabled={isSubmitting} type="submit">
        {isSubmitting ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  );
}
