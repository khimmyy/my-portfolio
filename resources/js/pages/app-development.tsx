import ProjectCard from '@/components/portfolio/project-card';
import { Button } from '@/components/ui/button';
import { appProjects } from '@/data/portfolio';
import PortfolioLayout from '@/layouts/portfolio-layout';
import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

export default function AppDevelopment() {
    return (
        <PortfolioLayout title="App Development">
            <section className="relative overflow-hidden bg-black px-6 pt-32 pb-20 text-white">
                <div className="absolute -left-[40%] h-full w-1/2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 opacity-10 blur-3xl" />
                <div className="relative mx-auto max-w-7xl">
                    <div className="text-center">
                        <h1 className="text-4xl font-semibold md:text-6xl">
                            Welcome to my <span className="text-gradient">App Development</span> Portfolio!
                        </h1>
                        <Button asChild variant="outline" className="mt-10 border-white bg-transparent text-white hover:bg-white hover:text-black">
                            <Link href="/#projects">
                                <ArrowLeft className="h-4 w-4" /> Back to Projects
                            </Link>
                        </Button>
                    </div>
                    <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {appProjects.map((project) => (
                            <ProjectCard key={project.title} project={project} />
                        ))}
                    </div>
                </div>
            </section>
        </PortfolioLayout>
    );
}
