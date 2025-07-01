
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProjectForm from "@/components/ProjectForm";
import ProjectSearch from "@/components/ProjectSearch";
import { Project } from "@/types/project";

const Index = () => {
  // Mock data for demonstration - will be replaced with Supabase data
  const [projects, setProjects] = useState<Project[]>([
    {
      id: "1",
      name: "E-commerce Platform",
      description: "Modern online shopping platform",
      technologyStack: ["React", "Node.js", "TypeScript", "PostgreSQL"],
      technologyPlatform: "Web",
      cloud: "AWS",
      storage: "S3",
      compute: "EC2",
      createdAt: "2024-01-15"
    },
    {
      id: "2", 
      name: "Mobile Banking App",
      description: "Secure mobile banking solution",
      technologyStack: ["React Native", "Express.js", "MongoDB"],
      technologyPlatform: "Mobile",
      cloud: "Azure",
      storage: "Blob Storage",
      compute: "App Service",
      createdAt: "2024-02-01"
    }
  ]);

  const handleProjectSubmit = (newProject: Omit<Project, "id" | "createdAt">) => {
    const project: Project = {
      ...newProject,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0]
    };
    setProjects(prev => [project, ...prev]);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Software Project Manager
          </h1>
          <p className="text-lg text-muted-foreground">
            Track and manage your software projects with detailed technology specifications
          </p>
        </div>

        <Tabs defaultValue="create" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="create" className="text-lg py-3">
              Create Project
            </TabsTrigger>
            <TabsTrigger value="search" className="text-lg py-3">
              Search Projects
            </TabsTrigger>
          </TabsList>

          <TabsContent value="create">
            <ProjectForm onSubmit={handleProjectSubmit} />
          </TabsContent>

          <TabsContent value="search">
            <ProjectSearch projects={projects} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Index;
