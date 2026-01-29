import { getTutorialById } from '@/lib/tutorial-loader';
import { TutorialPlayer } from '@/components/tutorial/TutorialPlayer';
import { notFound } from 'next/navigation';

interface TutorialPageProps {
  params: Promise<{
    tutorialId: string;
  }>;
  searchParams?: Promise<{
    lesson?: string;
  }>;
}

export default async function TutorialPage({ params, searchParams }: TutorialPageProps) {
  const { tutorialId } = await params;
  const tutorial = await getTutorialById(tutorialId);

  if (!tutorial) {
    notFound();
  }

  const search = await searchParams;
  const initialLessonIndex = search?.lesson ? parseInt(search.lesson, 10) : 0;

  return (
    <div className="h-screen overflow-hidden">
      <TutorialPlayer tutorial={tutorial} initialLessonIndex={initialLessonIndex} />
    </div>
  );
}
