import MagneticButton from "@/components/ui/MagneticButton";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-[10px] tracking-[0.5em] text-luxury-gold uppercase">
        Error 404
      </p>
      <h1 className="mt-6 max-w-2xl text-5xl leading-tight font-light md:text-7xl">
        This chapter does{" "}
        <em className="text-luxury-gold italic">not exist</em>
      </h1>
      <p className="mt-6 max-w-md text-sm font-light text-luxury-smoke">
        The page you were seeking has been retired from the collection.
      </p>
      <div className="mt-10">
        <MagneticButton href="/" variant="dark" withArrow>
          Return to the Maison
        </MagneticButton>
      </div>
    </section>
  );
}
