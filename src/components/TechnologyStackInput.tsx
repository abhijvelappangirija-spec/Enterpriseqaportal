
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";

interface TechnologyStackInputProps {
  technologyStack: string[];
  onTechnologyStackChange: (stack: string[]) => void;
}

const TechnologyStackInput = ({
  technologyStack,
  onTechnologyStackChange
}: TechnologyStackInputProps) => {
  const [newTech, setNewTech] = useState("");

  const addTechnology = () => {
    if (newTech.trim() && !technologyStack.includes(newTech.trim())) {
      onTechnologyStackChange([...technologyStack, newTech.trim()]);
      setNewTech("");
    }
  };

  const removeTechnology = (tech: string) => {
    onTechnologyStackChange(technologyStack.filter(t => t !== tech));
  };

  return (
    <div className="space-y-2">
      <Label>Technology Stack</Label>
      <div className="flex gap-2 mb-2">
        <Input
          value={newTech}
          onChange={(e) => setNewTech(e.target.value)}
          placeholder="Add technology (e.g., React, Node.js)"
          onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTechnology())}
        />
        <Button type="button" onClick={addTechnology} variant="outline">
          Add
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {technologyStack.map((tech) => (
          <Badge key={tech} variant="secondary" className="px-3 py-1">
            {tech}
            <button
              type="button"
              onClick={() => removeTechnology(tech)}
              className="ml-2 hover:text-destructive"
            >
              <X className="h-3 w-3" />
            </button>
          </Badge>
        ))}
      </div>
    </div>
  );
};

export default TechnologyStackInput;
