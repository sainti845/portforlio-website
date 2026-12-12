import IconCloud from "./IconCloud";

const slugs = [
  "go",
  "typescript",
  "javascript",
  "python",
  "cplusplus",
  "postgresql",
  "redis",
  "mongodb",
  "firebase",
  "react",
  "nextdotjs",
  "redux",
  "tailwindcss",
  "nodedotjs",
  "express",
  "socketdotio",
  "googlecloud",
  "amazonaws",
  "git",
  "github",
  "postman",
  "docker",
];

export function IconCloudDemo() {
  return (
    <div className="relative flex h-full w-full max-w-[32rem] items-center justify-center overflow-hidden rounded-lg bg-background px-20 pb-20 pt-8 ">
      <IconCloud iconSlugs={slugs} />
    </div>
  );
}
