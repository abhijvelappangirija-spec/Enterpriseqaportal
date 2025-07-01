import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, Database, Cloud, HardDrive, Computer, Edit } from "lucide-react";
import { Project } from "@/types/project";

interface ProjectSearchProps {
  projects: Project[];
}

const ProjectSearch = ({ projects }: ProjectSearchProps) => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [platformFilter, setPlatformFilter] = useState("all");
  const [cloudFilter, setCloudFilter] = useState("all");

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesSearch = searchTerm === "" || 
        project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.technologyStack.some(tech => 
          tech.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchesPlatform = platformFilter === "all" || 
        project.technologyPlatform === platformFilter;

      const matchesCloud = cloudFilter === "all" || 
        project.cloud === cloudFilter;

      return matchesSearch && matchesPlatform && matchesCloud;
    });
  }, [projects, searchTerm, platformFilter, cloudFilter]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <Search className="h-6 w-6" />
            Search Projects
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="search">Search</Label>
              <Input
                id="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name, description, or technology"
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="platform-filter">Platform</Label>
              <Select value={platformFilter} onValueChange={setPlatformFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All platforms" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All platforms</SelectItem>
                  <SelectItem value="Web">Web</SelectItem>
                  <SelectItem value="Mobile">Mobile</SelectItem>
                  <SelectItem value="Desktop">Desktop</SelectItem>
                  <SelectItem value="API">API</SelectItem>
                  <SelectItem value="IoT">IoT</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="cloud-filter">Cloud</Label>
              <Select value={cloudFilter} onValueChange={setCloudFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All clouds" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All clouds</SelectItem>
                  <SelectItem value="AWS">AWS</SelectItem>
                  <SelectItem value="Azure">Azure</SelectItem>
                  <SelectItem value="Google Cloud">Google Cloud</SelectItem>
                  <SelectItem value="DigitalOcean">DigitalOcean</SelectItem>
                  <SelectItem value="Heroku">Heroku</SelectItem>
                  <SelectItem value="Vercel">Vercel</SelectItem>
                  <SelectItem value="Netlify">Netlify</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <Database className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-muted-foreground">No projects found</h3>
            <p className="text-muted-foreground">Try adjusting your search criteria</p>
          </div>
        ) : (
          filteredProjects.map((project) => (
            <Card key={project.id} className="hover:shadow-lg transition-shadow duration-200">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl">{project.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{project.description}</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate(`/edit/${project.id}`)}
                    className="ml-2"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Technology Stack</h4>
                  <div className="flex flex-wrap gap-1">
                    {project.technologyStack.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Computer className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">Platform:</span>
                    <span>{project.technologyPlatform || "Not specified"}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Cloud className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">Cloud:</span>
                    <span>{project.cloud || "Not specified"}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <HardDrive className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">Storage:</span>
                    <span>{project.storage || "Not specified"}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Database className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">Compute:</span>
                    <span>{project.compute || "Not specified"}</span>
                  </div>
                </div>

                <div className="pt-2 border-t">
                  <p className="text-xs text-muted-foreground">
                    Created: {new Date(project.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default ProjectSearch;
