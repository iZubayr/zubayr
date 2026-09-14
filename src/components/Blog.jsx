import PostCard from "./PostCard";
import { data } from "../data/data";
function Blog() {
  return (
    <section>
      <div className="my-container">
        <h2 className="section-name">Blog</h2>
        <div className="grid grid-cols-3 gap-12 max-lg:grid-cols-2 max-sm:grid-cols-1 max-md:gap-x-5">
          {data.blog.map((blog) => (
            <PostCard key={blog.b_id} {...blog} />
          ))}
        </div>
        <a className="blog_btn mx-auto mt-8" href={data.blog_link} target="_blank" rel="noreferrer">View Blog <i className="lni lni-arrow-angular-top-right"></i></a>
      </div>
    </section>
  );
}

export default Blog;
