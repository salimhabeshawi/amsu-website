import { Star } from "@/components/ui/Star";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  return (
    <div className="wrap section text-center">
      <Star className="size-20" />
      <h1 className="mt-8">Page not found</h1>
      <p className="mx-auto mt-4 max-w-md text-xl text-muted">
        The address may be mistyped, or the page has moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          Go to home page
        </Link>
        <Link href="/events" className="btn btn-secondary">
          See events
        </Link>
      </div>
    </div>
  );
}
