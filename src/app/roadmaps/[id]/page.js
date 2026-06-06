import { notFound } from 'next/navigation';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import RoadmapViewer from '../../../components/roadmaps/RoadmapViewer';
import { roadmapsData } from '../../../data/roadmaps';

export default async function RoadmapDetailPage({ params }) {
  const resolvedParams = await params;
  // Find the requested roadmap by its ID from the URL params
  const roadmap = roadmapsData.find(r => r.id === resolvedParams.id);

  // If the roadmap doesn't exist, Next.js handles it gracefully
  if (!roadmap) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-bg">
        <RoadmapViewer roadmap={roadmap} />
      </main>
      <Footer />
    </div>
  );
}
