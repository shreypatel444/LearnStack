import { notFound } from 'next/navigation';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import TechnologySidebar from '../../../components/technologies/TechnologySidebar';
import TechnologyContent from '../../../components/technologies/TechnologyContent';
import { technologiesData } from '../../../data/technologies';
import { getTechnologyContent } from '../../../content';

export default async function TechnologyDetailPage({ params, searchParams }) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  const sectionId = resolvedSearchParams?.section || 'overview';
  
  // Find the requested technology by its ID from the URL params
  const technology = technologiesData.find(t => t.id === resolvedParams.id);

  // If the technology doesn't exist, throw a 404
  if (!technology) {
    notFound();
  }

  // Fetch the dynamic content array for the requested section (defaults to overview)
  const contentData = getTechnologyContent(technology.id, sectionId);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      {/* Layout wrapper: Sidebar left, Content right */}
      <main className="flex-1 flex flex-col md:flex-row">
        <TechnologySidebar technology={technology} activeSection={sectionId} />
        <TechnologyContent technology={technology} contentData={contentData} />
      </main>

      <Footer />
    </div>
  );
}
