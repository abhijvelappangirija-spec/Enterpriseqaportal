
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import ProjectForm from "@/components/ProjectForm";
import { Project } from "@/types/project";
import { useToast } from "@/hooks/use-toast";

const EditProject = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [project, setProject] = useState<Project | null>(null);

  // Mock data - in real app this would come from Supabase
  const mockProjects: Project[] = [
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
  ];

  useEffect(() => {
    if (id) {
      const foundProject = mockProjects.find(p => p.id === id);
      if (foundProject) {
        setProject(foundProject);
      } else {
        toast({
          title: "Error",
          description: "Project not found",
          variant: "destructive"
        });
        navigate("/");
      }
    }
  }, [id, navigate, toast]);

  const handleProjectUpdate = (updatedProject: Omit<Project, "id" | "createdAt">) => {
    // In real app, this would update the project in Supabase
    // console.log("Updating project:", updatedProject);
    
    toast({
      title: "Success!",
      description: "Project updated successfully"
    });
    
    navigate("/");
  };

  if (!project) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-lg">Loading project...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={() => navigate("/")}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Projects
          </Button>
          
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Edit Project
          </h1>
          <p className="text-lg text-muted-foreground">
            Update your project details
          </p>
        </div>

        <ProjectForm 
          onSubmit={handleProjectUpdate} 
          initialData={project}
          isEdit={true}
        />
      </div>
    </div>
  );
};

export default EditProject;
