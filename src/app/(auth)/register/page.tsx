import { RegisterForm } from "@/components/auth/register-form";
import { GoogleLoginButton } from "@/components/auth/google-login-button";
import { Logo } from "@/components/shared/logo";

export default function RegisterPage() {
  return (
    <div className="container mx-auto flex min-h-[80vh] items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border bg-background p-8 shadow-sm">
        <div className="mb-8 flex flex-col items-center">
          <Logo />

          <h1 className="mt-6 text-2xl font-bold">
            Create your account
          </h1>

          <p className="mt-2 text-center text-sm text-muted-foreground">
            Start discovering the right educational institute.
          </p>
        </div>

        <div className="space-y-5">
          <GoogleLoginButton />

          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />

            <span className="text-xs text-muted-foreground">
              OR
            </span>

            <div className="h-px flex-1 bg-border" />
          </div>

          <RegisterForm />
        </div>
      </div>
    </div>
  );
}