import { Link } from "react-router";
import { Arrow, Container, Label } from "../components/ui";

export default function NotFound() {
  return (
    <Container className="flex min-h-[78svh] flex-col justify-center pt-24 pb-14">
      <Label>404</Label>
      <h1 className="display hero-title mt-3">This page<br />doesn't exist.</h1>
      <p className="lede mt-5">The address may be mistyped, or the page has moved.</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link to="/" className="btn">Home <Arrow /></Link>
        <Link to="/#work" className="btn btn-line">The work</Link>
      </div>
    </Container>
  );
}
