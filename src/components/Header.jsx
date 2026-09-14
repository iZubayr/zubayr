import { data } from "../data/data"
function Header() {
  return (
    <header className="fixed flex items-center h-20 top-0 right-0 w-full backdrop-blur-md bg-black/50 z-50">
      <nav className="mx-auto w-full max-w-7xl px-5">
        <div className="flex justify-between items-center">
          <div className="nav">
            <a className="text-2xl font-extrabold font-display" href="#">Zubayr<span className="text-primary">.dev</span></a>
          </div>
          <div className="flex items-center gap-8">
            <ul className="flex gap-4 items-center justify-between links">
              <li className="flex items-center">
                <a className="text-3xl" href={data.linkG} target="_blank">
                  <i className="flex items-center lni lni-github"></i>
                </a>
              </li>
              <li className="flex items-center">
                <a className="text-3xl" href={data.linkT} target="_blank">
                  <i className="flex items-center lni lni-telegram"></i>
                </a>
              </li>
              <li className="flex items-center">
                <a className="text-3xl" href={data.linkL} target="_blank">
                  <i className="flex items-center lni lni-linkedin"></i>
                </a>
              </li>
            </ul>
            <button className="hidden flex flex-col justify-between items-center w-8 h-6 hamburger">
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;