import { flagshipProject } from "@/lib/research";

export function ProjectStatus() {
  return (
    <div className="text-ui max-w-[22rem]">
      <p className="font-semibold">{flagshipProject.status}</p>
      <p className="text-slate mt-1">{flagshipProject.statusNote}</p>
    </div>
  );
}
