export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F2EC] px-6">
      <div className="text-center">
        <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#8A1538]">
          Pigeon Engineering
        </p>

        <h1 className="font-display text-8xl font-medium text-[#101914]">
          404
        </h1>

        <p className="mt-5 text-[#101914]/65">
          The page you&apos;re looking for doesn&apos;t exist.
        </p>

        <a
          href="/"
          className="mt-8 inline-flex h-12 items-center bg-[#8A1538] px-7 text-sm font-medium text-white transition-colors hover:bg-[#74112F]"
        >
          Return home
        </a>
      </div>
    </main>
  );
}