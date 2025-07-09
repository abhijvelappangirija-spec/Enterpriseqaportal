import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AlertCircle } from "lucide-react";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl: string;
  testCaseName: string;
}

const VideoModal = ({
  isOpen,
  onClose,
  videoUrl,
  testCaseName,
}: VideoModalProps) => {
  const [videoError, setVideoError] = React.useState(false);

  const handleVideoError = () => {
    setVideoError(true);
  };

  const handleVideoLoad = () => {
    setVideoError(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] bg-gray-900 border-gray-700 text-white">
        <DialogHeader className="pb-4 border-b border-gray-700">
          <DialogTitle className="text-xl font-bold text-white">
            Test Case Video - {testCaseName}
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 p-4">
          {videoError ? (
            <div className="flex flex-col items-center justify-center h-64 bg-gray-800 rounded-lg border border-gray-600">
              <AlertCircle className="w-12 h-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-white mb-2">
                Video Not Available
              </h3>
              <p className="text-gray-400 text-center max-w-md">
                The video for this test case could not be loaded. Please check
                if the video file exists or contact your administrator.
              </p>
            </div>
          ) : (
            <div className="relative w-full">
              <video
                autoPlay
                className="w-full h-auto max-h-[60vh] rounded-lg bg-black"
                controls
                preload="metadata"
                onError={handleVideoError}
                onLoadedData={handleVideoLoad}
              >
                <source src={videoUrl} type="video/mp4" />
                <source src={videoUrl} type="video/webm" />
                <source src={videoUrl} type="video/ogg" />
                Your browser does not support the video tag.
              </video>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default VideoModal;
