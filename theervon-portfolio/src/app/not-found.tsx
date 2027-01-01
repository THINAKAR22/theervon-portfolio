import Link from "next/link";

export default function NotFound() {
  return (
    <div className="on-dark wrap py-24 text-center text-white sm:py-32">
      <p className="font-display text-7xl font-bold text-ice sm:text-8xl">404</p>
      <h1 className="h2 mt-4">
        Page not found
      </h1>
      <p className="lead mx-auto mt-4 text-frost/80">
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
