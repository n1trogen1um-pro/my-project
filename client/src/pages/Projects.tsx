import { Layout } from "@/components/Layout";
import { useProjects } from "@/hooks/use-projects";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

export default function Projects() {
  const { data: projects, isLoading, error } = useProjects();

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif mb-4">Наши проекты</h1>
            <p className="text-muted-foreground text-lg">Избранные работы за последний год</p>
          </div>
        </div>

        {isLoading && (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-muted-foreground" />
          </div>
        )}

        {error && (
          <div className="p-8 border border-destructive/20 bg-destructive/5 rounded-2xl text-destructive text-center">
            Не удалось загрузить проекты. Пожалуйста, попробуйте позже.
          </div>
        )}

        {projects && projects.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            Проектов пока нет.
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects?.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-secondary mb-6">
                {/* Descriptive comment for Unsplash image */}
                {/* Project showcase image minimal abstract architecture */}
                <img 
                  src={project.imageUrl || `https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800`} 
                  alt={project.title}
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>
              
              <h3 className="text-2xl font-serif mb-2 group-hover:text-primary/80 transition-colors">
                {project.title}
              </h3>
              <p className="text-muted-foreground line-clamp-2">
                {project.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
