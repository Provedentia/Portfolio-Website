import { Link } from "react-router-dom";

const NotFound = () => (
  <section className="mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-6 pt-32">
    <p className="eyebrow mb-6">404</p>
    <h1 className="font-serif text-[clamp(2.75rem,8vw,6rem)] leading-none tracking-tight">
      This page <em className="text-primary">doesn't exist.</em>
    </h1>
    <Link to="/" className="link-draw mt-10 self-start text-lg">
      Back to the index
    </Link>
  </section>
);

export default NotFound;
