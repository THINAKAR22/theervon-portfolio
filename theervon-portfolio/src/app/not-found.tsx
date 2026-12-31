import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap section py-32 text-center">
      <p className="font-display text-7xl font-bold text-ice sm:text-8xl">404</p>
      <h1 className="mt-4 text-3xl font-bold text-white sm:text-5xl">
        Page not found
      </h1>
      <p className="lead mx-auto mt-5">
        That page does not exist or has moved. Head back and pick up from here.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href="/" className="btn btn-primary">
          Go to home
        </Link>
        <Link href="/projects" className="btn btn-ghost">
          See projects
        </Link>
      </div>
    </div>
  );
}
