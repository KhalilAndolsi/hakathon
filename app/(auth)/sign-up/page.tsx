
import Link from "next/link";
import SignUpForm from "./_components/signUpForm";

export default function SignUpPage() {
  return (
    <main className="min-h-[80vh] flex items-center justify-center p-5">
      <div className="w-105 rounded-lg bg-background p-7">
        <header className="mb-4">
          <h1 className="text-xl font-semibold">Create an account</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Enter your details to create an account.
          </p>
        </header>
        <SignUpForm />
        <div className="mt-4 text-center text-sm text-muted-foreground">
          <span>Already have an account? </span>
          <Link href="/sign-in" className="text-primary">
            Sign in
          </Link>
        </div>
      </div>
    </main>
  );
}
