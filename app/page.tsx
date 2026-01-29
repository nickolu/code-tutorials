import { getAllTutorials } from '@/lib/tutorial-loader';
import { TutorialGrid } from '@/components/home/TutorialGrid';

export default async function Home() {
  const tutorials = await getAllTutorials();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <main className="container mx-auto px-4 py-12 max-w-7xl">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-3">
            Code Tutorials
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Learn by doing with interactive coding exercises
          </p>
        </div>

        {/* Tutorial Grid */}
        <TutorialGrid tutorials={tutorials} />
      </main>
    </div>
  );
}
