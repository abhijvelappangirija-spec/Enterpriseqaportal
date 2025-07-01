
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface ProjectBasicInfoProps {
  name: string;
  description: string;
  technologyPlatform: string;
  onNameChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
  onPlatformChange: (value: string) => void;
}

const ProjectBasicInfo = ({
  name,
  description,
  technologyPlatform,
  onNameChange,
  onDescriptionChange,
  onPlatformChange
}: ProjectBasicInfoProps) => {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="name">Project Name *</Label>
          <Input
            id="name"
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="Enter project name"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="platform">Technology Platform</Label>
          <Select value={technologyPlatform} onValueChange={onPlatformChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select platform" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Web">Web</SelectItem>
              <SelectItem value="Mobile">Mobile</SelectItem>
              <SelectItem value="Desktop">Desktop</SelectItem>
              <SelectItem value="API">API</SelectItem>
              <SelectItem value="IoT">IoT</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => onDescriptionChange(e.target.value)}
          placeholder="Describe your project"
          rows={3}
        />
      </div>
    </>
  );
};

export default ProjectBasicInfo;
