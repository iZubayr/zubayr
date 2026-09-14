function PostCard({ b_src, b_title, b_content, b_stacks, b_date }) {
  return (
    <>
      <a className="group" href="#">
        <div className="flex flex-col">
          <img className="w-full h-auto" src={b_src} alt="blog img" />
          <h5 className="my-3 text-base font-bold">{b_title}</h5>
          <p className="text-slate-300">{b_content}</p>
          <div className="flex mt-3 flex-wrap gap-1.5">
            {b_stacks.map((b_stack) => (
              <span
                key={b_stack}
                className="rounded-full border px-2.5 py-1 text-xs leading-4.5 text-slate-200 mb-2.5"
              >
                {b_stack}
              </span>
            ))}
          </div>
          <p className="text-slate-400 text-sm">{b_date}</p>
        </div>
      </a>
    </>
  );
}

export default PostCard;
