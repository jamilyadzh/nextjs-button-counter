import Counter from "../components/Counter";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-10 p-6 bg-gray-100">
      <h1 className="text-3xl font-bold">Next.js Button Counter</h1>

      {/* Default counter */}
      <Counter />

      {/* Custom counter */}
      <Counter initialCount={5} initialStep={2} />
    </main>
  );
}
