import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="pb-24 pt-40 text-center">
      <div className="container-x max-w-xl">
        <p className="eyebrow mb-4 justify-center">404</p>
        <h1 className="text-4xl font-semibold md:text-5xl">This page took a different route.</h1>
        <p className="mt-4 text-lg text-mute">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/contact#audit" variant="secondary">Get a Free Audit</ButtonLink>
        </div>
      </div>
    </section>
  );
}
