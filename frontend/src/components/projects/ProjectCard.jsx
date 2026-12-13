import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  getInitials,
  getProjectCode,
  getProjectColor,
  STATUS_LABELS,
} from "@/utils/projectUtils";

export default function ProjectCard({ project, index }) {
  const status = project.status ?? "planning";
  const progress = project.progress ?? 0;
  const taskCount = project.taskCount ?? 0;

  const people = [project.owner, ...(project.members ?? [])]
    .filter(Boolean)
    .slice(0, 3);

  return (
    <Card>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-sm text-muted-foreground">
            {getProjectCode(index)}
          </span>
          <Badge variant="secondary">{STATUS_LABELS[status] ?? status}</Badge>
        </div>

        <div className="flex items-center gap-2">
          <span
            className="size-3 rounded-full"
            style={{ backgroundColor: getProjectColor(project._id) }}
          />
          <h3 className="text-lg font-semibold">{project.name}</h3>
        </div>

        <p className="line-clamp-2 text-sm text-muted-foreground">
          {project.description}
        </p>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium">{progress}%</span>
          </div>
          <Progress value={progress} />
        </div>

        <div className="flex items-center justify-between border-t pt-4">
          <div className="flex -space-x-2">
            {people.map((person, i) => (
              <Avatar key={i} className="size-8 ring-2 ring-background">
                <AvatarFallback className="text-xs">
                  {getInitials(person)}
                </AvatarFallback>
              </Avatar>
            ))}
          </div>

          <Button variant="outline" size="sm" asChild>
            <Link to={`/tasks?project=${project._id}`}>
              {taskCount} Tasks <ExternalLink className="ml-1 size-3.5" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}