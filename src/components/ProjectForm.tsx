
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Edit, Plus } from "lucide-react";
import { Project } from "@/types/project";
import { useToast } from "@/hooks/use-toast";
import ProjectBasicInfo from "./ProjectBasicInfo";
import TechnologyStackInput from "./TechnologyStackInput";
import CloudConfigurationSection from "./CloudConfigurationSection";

interface ProjectFormProps {
  onSubmit: (project: Omit<Project, "id" | "createdAt">) => void;
  initialData?: Project;
  isEdit?: boolean;
}

const ProjectForm = ({ onSubmit, initialData, isEdit = false }: ProjectFormProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    technologyStack: [] as string[],
    technologyPlatform: "",
    cloud: "",
    storage: "",
    compute: ""
  });

  useEffect(() => {
    if (initialData && isEdit) {
      setFormData({
        name: initialData.name,
        description: initialData.description,
        technologyStack: initialData.technologyStack,
        technologyPlatform: initialData.technologyPlatform,
        cloud: initialData.cloud,
        storage: initialData.storage,
        compute: initialData.compute
      });
    }
  }, [initialData, isEdit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      toast({
        title: "Error",
        description: "Project name is required",
        variant: "destructive"
      });
      return;
    }

    onSubmit(formData);
    
    if (!isEdit) {
      // Reset form only for create mode
      setFormData({
        name: "",
        description: "",
        technologyStack: [],
        technologyPlatform: "",
        cloud: "",
        storage: "",
        compute: ""
      });

      toast({
        title: "Success!",
        description: "Project created successfully"
      });
    }
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl flex items-center gap-2">
          {isEdit ? <Edit className="h-6 w-6" /> : <Plus className="h-6 w-6" />}
          {isEdit ? "Edit Project" : "Create New Project"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <ProjectBasicInfo
            name={formData.name}
            description={formData.description}
            technologyPlatform={formData.technologyPlatform}
            onNameChange={(value) => setFormData(prev => ({ ...prev, name: value }))}
            onDescriptionChange={(value) => setFormData(prev => ({ ...prev, description: value }))}
            onPlatformChange={(value) => setFormData(prev => ({ ...prev, technologyPlatform: value }))}
          />

          <TechnologyStackInput
            technologyStack={formData.technologyStack}
            onTechnologyStackChange={(stack) => setFormData(prev => ({ ...prev, technologyStack: stack }))}
          />

          <CloudConfigurationSection
            cloud={formData.cloud}
            storage={formData.storage}
            compute={formData.compute}
            onCloudChange={(value) => setFormData(prev => ({ ...prev, cloud: value }))}
            onStorageChange={(value) => setFormData(prev => ({ ...prev, storage: value }))}
            onComputeChange={(value) => setFormData(prev => ({ ...prev, compute: value }))}
          />

          <Button type="submit" className="w-full md:w-auto px-8">
            {isEdit ? "Update Project" : "Create Project"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default ProjectForm;
