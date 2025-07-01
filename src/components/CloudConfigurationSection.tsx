
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface CloudConfigurationSectionProps {
  cloud: string;
  storage: string;
  compute: string;
  onCloudChange: (value: string) => void;
  onStorageChange: (value: string) => void;
  onComputeChange: (value: string) => void;
}

const CloudConfigurationSection = ({
  cloud,
  storage,
  compute,
  onCloudChange,
  onStorageChange,
  onComputeChange
}: CloudConfigurationSectionProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="space-y-2">
        <Label htmlFor="cloud">Cloud Platform</Label>
        <Select value={cloud} onValueChange={onCloudChange}>
          <SelectTrigger>
            <SelectValue placeholder="Select cloud" />
          </SelectTrigger>
          <SelectContent>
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

      <div className="space-y-2">
        <Label htmlFor="storage">Storage</Label>
        <Input
          id="storage"
          value={storage}
          onChange={(e) => onStorageChange(e.target.value)}
          placeholder="e.g., S3, PostgreSQL"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="compute">Compute</Label>
        <Input
          id="compute"
          value={compute}
          onChange={(e) => onComputeChange(e.target.value)}
          placeholder="e.g., EC2, Lambda"
        />
      </div>
    </div>
  );
};

export default CloudConfigurationSection;
