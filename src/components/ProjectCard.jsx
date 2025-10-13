import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Github, ExternalLink, Play, VideoOff } from "lucide-react";
import { useState, useRef } from "react";
import { BinaryTextAuto } from "./ui/BinaryTextAuto";

const ProjectCard = ({ project }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef(null);

  const handleMouseEnter = () => {
    // Only try to play if the video exists and hasn't failed
    if (videoRef.current && !videoError) {
      videoRef.current.play().catch((err) => {
        // This catch is important as browsers can block autoplay
        console.error("Video autoplay failed:", err);
      });
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      // Optional: Reset video to start when mouse leaves
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <Card className="flex flex-col h-full overflow-hidden group transition-all duration-300 hover:shadow-xl border border-border">
      {/* Media container is now the first child for better structure */}
      <div
        className="aspect-video overflow-hidden relative bg-muted"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {!videoError ? (
          <>
            <video
              ref={videoRef}
              src={project.image} // FIX: Use the video source from the project prop
              poster={project.poster} // Use a poster image for faster initial load
              className="w-full h-full object-cover transition-transform duration-500 "
              muted
              loop // This ensures the video loops continuously on hover
              playsInline
              preload="metadata"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onError={() => setVideoError(true)}
            >
              Your browser does not support the video tag.
            </video>

            {/* Play icon overlay - fades in and out */}
            <div
              className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300 ${
                isPlaying ? "opacity-0" : "opacity-100"
              }`}
            >
              <div className="bg-black/50 backdrop-blur-sm rounded-full p-3">
                <Play className="w-8 h-8 text-white fill-white" />
              </div>
            </div>
          </>
        ) : (
          // Fallback UI if video fails to load
          <div className="w-full h-full bg-secondary flex items-center justify-center p-4">
            <div className="text-center">
              <VideoOff className="w-10 h-10 text-muted-foreground mx-auto mb-2" />
              <div className="font-bold text-foreground">{project.title}</div>
              <div className="text-sm text-muted-foreground">
                Video preview unavailable
              </div>
            </div>
          </div>
        )}
      </div>

      <CardHeader>
        <CardTitle className="text-lg font-bold">{project.title}</CardTitle>
        <CardDescription className="text-sm text-muted-foreground mt-1">
          {project.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-grow">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-semibold px-2.5 py-1 bg-secondary text-secondary-foreground rounded-full"
            >
              <BinaryTextAuto text={tag} />
            </span>
          ))}
        </div>
      </CardContent>

      <CardFooter className="flex justify-end gap-2 pt-4">
        <Button
          variant="outline"
          size="icon"
          asChild
          className="hover:border-yellow-300/50 hover:bg-yellow-300/10"
        >
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View on GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
        </Button>
        <Button
          size="icon"
          asChild
          className="bg-yellow-300 text-black hover:bg-yellow-400"
        >
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View live demo"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProjectCard;
