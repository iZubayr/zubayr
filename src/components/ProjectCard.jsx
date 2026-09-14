function ProjectCard({ src, title, years, context, stacks }) {
  return (
    <>
      <a className="project-style" href={src} target="_blank">
        <div className="flex flex-col text-lg font-bold">
          <div className="flex justify-between mb-1">
            <h5>{title}</h5>
            <span>
              <i className="lni lni-arrow-angular-top-right"></i>
            </span>
          </div>
          <h6 className="text-sm text-slate-400 font-mono">{years}</h6>
          <p className="mt-3 text-slate-300 font-mono text-base font-medium">
            {context}
          </p>
          <div className="flex mt-3 flex-wrap gap-1.5">
            {stacks.map((stack) => (
              <p
                key={stack}
                className="rounded-full border px-2.5 py-1 text-xs leading-4.5 text-slate-200 "
              >
                {stack}
              </p>
            ))}
          </div>
        </div>
      </a>
    </>
  );
}

export default ProjectCard;
