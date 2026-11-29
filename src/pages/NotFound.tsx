import { Link } from "react-router";
import { Arrow, Container } from "../components/ui";

export default function NotFound() {
  return (
    <Container className="flex min-h-[76svh] flex-col justify-center pt-24 pb-14">
      <div className="surface max-w-[540px] p-7 sm:p-9">
        <span className="pill font-mono">HTTP 404 · NOT FOUND</span>
        <h1 className="display title mt-4">This route does not exist.</h1>
        <p className="mt-2.5 text-[15.5px] text-fg-2 leading-relaxed">
          The address may be mistyped, or the page has moved to a permanent case-study route.
        </p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <Link to="/" className="btn">Portfolio home <Arrow /></Link>
          <Link to="/#work" className="btn btn-line">Explore systems</Link>
        </div>
      </div>
    </Container>
  );
}
