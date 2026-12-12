import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your account with Google.",
};

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <main className="flex min-h-svh items-center justify-center bg-surface-subtle px-5 py-12 font-sans">
      <section
        aria-labelledby="login-heading"
        className="w-full max-w-md border border-border border-b-2 border-b-accent bg-surface px-7 pt-6 pb-10 sm:px-10 sm:pt-8 sm:pb-12"
      >
        <div className="mx-auto max-w-sm">
          <div className="mb-8 flex items-center gap-1">
            <Image
              src="/assets/wherecanibuythis.lk.png"
              alt=""
              width={40}
              height={40}
              className="size-9 shrink-0 object-contain"
              priority
            />
            <span className="text-base font-bold tracking-tight text-foreground sm:text-lg">
              wherecanibuythis<span className="text-accent">.lk</span>
            </span>
          </div>
          <h1
            id="login-heading"
            className="font-serif text-4xl font-normal tracking-tight text-foreground"
          >
            Sign in
          </h1>
          <p className="mt-3 text-base leading-7 text-muted">
            Continue to your account using Google.
          </p>

          <Suspense fallback={<GoogleButton href={null} />}>
            <GoogleLogin searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </main>
  );
}

async function GoogleLogin({
  searchParams,
}: {
  searchParams: PageProps<"/login">["searchParams"];
}) {
  const { redirect_uri } = await searchParams;
  const redirectUri = Array.isArray(redirect_uri)
    ? redirect_uri[0]
    : redirect_uri;
  const effectiveRedirectUri =
    redirectUri || process.env.DEFAULT_REDIRECT_URI;

  if (!effectiveRedirectUri) {
    return (
      <>
        <GoogleButton href={null} />
        <p role="alert" className="mt-4 text-sm leading-6 text-muted">
          Sign in is unavailable: DEFAULT_REDIRECT_URI is not configured.
        </p>
      </>
    );
  }

  const apiBase = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "").replace(
    /\/+$/,
    "",
  );
  const href = `${apiBase}/oauth/google/login?redirect_uri=${encodeURIComponent(effectiveRedirectUri)}`;

  return <GoogleButton href={href} />;
}

function GoogleButton({ href }: { href: string | null }) {
  const className =
    "mt-8 flex min-h-12 w-full items-center justify-center gap-3 border border-border bg-surface px-5 text-sm font-medium text-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
  const content = (
    <>
      <svg
              aria-hidden="true"
              className="size-5 shrink-0"
              viewBox="0 0 48 48"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                className="fill-google-blue"
                d="M47.04 24.55c0-1.57-.14-3.09-.4-4.55H24v9.02h12.94a11.07 11.07 0 0 1-4.8 7.27v6h7.75c4.53-4.17 7.15-10.3 7.15-17.74Z"
              />
              <path
                className="fill-google-green"
                d="M24 48c6.48 0 11.92-2.15 15.89-5.81l-7.75-6c-2.15 1.44-4.9 2.3-8.14 2.3-6.26 0-11.57-4.22-13.47-9.91h-8v6.2A24 24 0 0 0 24 48Z"
              />
              <path
                className="fill-google-yellow"
                d="M10.53 28.58A14.4 14.4 0 0 1 9.77 24c0-1.59.27-3.13.76-4.58v-6.2h-8A24 24 0 0 0 0 24c0 3.88.93 7.55 2.56 10.78l7.97-6.2Z"
              />
              <path
                className="fill-google-red"
                d="M24 9.51c3.54 0 6.72 1.22 9.22 3.6l6.9-6.9C35.91 2.38 30.48 0 24 0A24 24 0 0 0 2.56 13.22l7.97 6.2C12.43 13.73 17.74 9.51 24 9.51Z"
              />
      </svg>
      <span>Continue with Google</span>
    </>
  );

  if (!href) {
    return (
      <button
        type="button"
        disabled
        className={`${className} cursor-not-allowed opacity-50`}
      >
        {content}
      </button>
    );
  }

  return (
    <a href={href} className={`${className} hover:bg-surface-subtle`}>
      {content}
    </a>
  );
}
