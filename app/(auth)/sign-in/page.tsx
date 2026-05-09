import SignInForm from "./_components/signInForm";
import Link from "next/link";

export default function SignInPage() {
  return (
    <main className="min-h-[80vh] flex items-center justify-center p-5">
      <div className="w-105 rounded-lg bg-background p-7">
        <header className="mb-4">
          <h1 className="text-xl font-semibold">Sign in to your account</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Enter your email and password to continue.
          </p>
        </header>
        <SignInForm />
        <div className="mt-4 text-center text-sm text-muted-foreground">
          <span>Don't have an account? </span>
          <Link href="/sign-up" className="text-primary">
            Create one
          </Link>
        </div>
      </div>
    </main>
  );
}
