import { Link } from "react-router";
import { Container, Label } from "../components/ui";

export default function NotFound() {
  return (
    <Container className="flex min-h-[78svh] flex-col justify-center pt-24">
      <Label>404</Label>
      <h1 className="mt-6 text-[clamp(40px,6vw,72px)] leading-[1.05] font-medium tracking-[-0.045em]">This page does not exist.</h1>
      <p className="mt-6 text-[18px] text-fg-2">The address may be mistyped, or the page has moved.</p>
      <div className="mt-10 flex gap-6 text-[15px]">
        <Link to="/" className="rounded-full bg-[#0071e3] hover:bg-[#0077ed] px-5 py-2.5 font-medium text-white">Home</Link>
        <Link to="/#work" className="ulink self-center text-fg-2 hover:text-fg">Selected work</Link>
      </div>
    </Container>
  );
}
