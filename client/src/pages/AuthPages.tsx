import { useState, type FormEvent, type ReactNode } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { getErrorMessage } from "@/lib/api";
import { useAuth } from "@/store/useAuth";

export function LoginPage() {
  const { user, login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? "/account";
  const [email, setEmail] = useState("guest@vasara.in");
  const [password, setPassword] = useState("vasara123");
  const [error, setError] = useState("");

  if (user) return <Navigate to={from} replace />;

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);
      navigate(from);
    } catch (err) {
      setError(getErrorMessage(err, "Unable to sign in. Start the API or use seeded credentials."));
    }
  };

  return (
    <AuthFrame title="Welcome back">
      <form onSubmit={onSubmit} className="space-y-4">
        <Field label="Email" type="email" value={email} onChange={setEmail} />
        <Field label="Password" type="password" value={password} onChange={setPassword} />
        {error ? <p className="text-sm text-burgundy">{error}</p> : null}
        <Button type="submit" variant="wine" className="w-full" disabled={loading}>
          {loading ? "Signing in..." : "Sign in"}
        </Button>
        <p className="text-center text-sm">
          New to the house? <Link to="/register" className="underline">Create an account</Link>
        </p>
      </form>
    </AuthFrame>
  );
}

export function RegisterPage() {
  const { user, register, loading } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (user) return <Navigate to="/account" replace />;

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await register(name, email, password);
      navigate("/account");
    } catch (err) {
      setError(getErrorMessage(err, "Unable to create account."));
    }
  };

  return (
    <AuthFrame title="Join the maison">
      <form onSubmit={onSubmit} className="space-y-4">
        <Field label="Name" value={name} onChange={setName} />
        <Field label="Email" type="email" value={email} onChange={setEmail} />
        <Field label="Password" type="password" value={password} onChange={setPassword} />
        {error ? <p className="text-sm text-burgundy">{error}</p> : null}
        <Button type="submit" variant="wine" className="w-full" disabled={loading}>
          Create account
        </Button>
      </form>
    </AuthFrame>
  );
}

function AuthFrame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-md px-5 pt-40 pb-24">
      <p className="label text-gold">VASARA</p>
      <h1 className="font-display mt-3 text-5xl">{title}</h1>
      <div className="mt-10">{children}</div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  const id = label.toLowerCase();
  return (
    <label className="block text-sm" htmlFor={id}>
      {label}
      <input
        id={id}
        type={type}
        required
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full border border-beige bg-transparent px-3 py-3 outline-none focus:border-gold"
      />
    </label>
  );
}
