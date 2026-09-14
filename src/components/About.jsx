function About() {
  return (
    <section>
      <div className="my-container">
        <div className="grid grid-rows-1 grid-cols-8 max-lg:grid-cols-8 max-md:grid-cols-1 gap-16 mb-20 max-sm:mb-12">
          <div className="col-span-5 max-lg:col-span-4 max-md:col-span-1 max-md:order-2">
            <h2 className="section-name ">About</h2>
            <p className="text-base font-mono leading-8 tracking-wider mb-8 text-start">
              I am a software engineer with over a 5 years of experience. There
              are few things which I take seriously: keeping the project
              codebase clean & easy to maintain, productivity and time schedules
              so I was almost never late for work. I never stop learning and
              discovering new things especially in this programming world. Btw,
              I really love my neovim editor. Needless to say I like going out
              hiking with friends and spending time in nature.
            </p>
            <a className="down_btn" href="/Ilhomjon_Shahobiddinov.pdf" target="_blank" download="Resume_Ilhomjon.pdf">
              Download CV
              <i className="lni lni-download-1 mt-1 text-xl"></i>
            </a>
          </div>
          <div className="about-image col-span-3 max-lg:col-span-4 max-md:col-span-1 max-md:order-1 relative h-fit">
            <img className="w-full" src="/image.png" alt="My image" />
          </div>
        </div>
        <div>
          <h3 className="text-3xl max-sm:text-[28px] mb-5">Skills</h3>
          <div className="flex flex-wrap gap-10">
            <div className="w-40">
              <h4 className="text-lg mb-2">Frontend</h4>
              <ol className="flex flex-col gap-1.5 pl-5">
                <li className="list-disc text-slate-300">Html5</li>
                <li className="list-disc text-slate-300">Css3</li>
                <li className="list-disc text-slate-300">Tailwindcss</li>
                <li className="list-disc text-slate-300">React JS</li>
                <li className="list-disc text-slate-300">Next JS</li>
              </ol>
            </div>
            <div className="w-40">
              <h4 className="text-lg mb-2">Backend</h4>
              <ol className="flex flex-col gap-1.5 pl-5">
                <li className="list-disc text-slate-300">Node JS</li>
                <li className="list-disc text-slate-300">PostgreSQL</li>
              </ol>
            </div>
            <div className="w-40">
              <h4 className="text-lg mb-2">Others</h4>
              <ol className="flex flex-col gap-1.5 pl-5">
                <li className="list-disc text-slate-300">JavaScript</li>
                <li className="list-disc text-slate-300">TypeScript</li>
                <li className="list-disc text-slate-300">Git</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
