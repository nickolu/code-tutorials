'use client';

import { Lesson } from '@/types/tutorial';
import { MDXRemote } from 'next-mdx-remote';
import { serialize } from 'next-mdx-remote/serialize';
import { useEffect, useState } from 'react';

interface LessonContentProps {
  lesson: Lesson;
}

export function LessonContent({ lesson }: LessonContentProps) {
  const [mdxSource, setMdxSource] = useState<any>(null);

  useEffect(() => {
    async function compileMDX() {
      const compiled = await serialize(lesson.content.text);
      setMdxSource(compiled);
    }
    compileMDX();
  }, [lesson.content.text]);

  if (!mdxSource) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-zinc-500">Loading lesson...</div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-auto bg-white dark:bg-zinc-900 p-6">
      <div className="max-w-2xl mx-auto prose prose-zinc dark:prose-invert prose-headings:font-bold prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl prose-p:leading-7 prose-pre:bg-zinc-100 dark:prose-pre:bg-zinc-800 prose-code:text-sm">
        <MDXRemote {...mdxSource} />
      </div>
    </div>
  );
}
