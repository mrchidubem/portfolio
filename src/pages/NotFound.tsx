import { Link } from "react-router";
import { Arrow, Container, Label } from "../components/ui";

export default function NotFound() {
  return (
    <Container className="flex min-h-[82svh] flex-col justify-center pt-24 pb-16">
      <Label>404</Label>
      <h1 className="display ch-title mt-6">This page<br />doesn't exist.</h1>
      <p className="lede mt-7">The address may be mistyped, or the page has moved.</p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link to="/" className="btn">Home <Arrow /></Link>
        <Link to="/#work" className="btn btn-line">The work</Link>
      </div>
    </Container>
  );
}
