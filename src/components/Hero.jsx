import { data } from "../data/data"
function Hero() {
    return (
        <section className="relative isolate min-h-screen w-full overflow-hidden bg-page">
            <div className="absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 px-6 text-center mx-auto">
                <h1 className="my-shadow text-9xl max-sm:text-[80px] font-display mb-10" data-name={data.personName}>
                    {data.personName}
                </h1>
                <h2 className="text-5xl max-sm:text-3xl font-mono mb-6">
                    {data.job}
                </h2>
                <p className="text-xl max-sm:text-base tracking-widest leading-9 text-center mb-14 mx-auto max-w-160">
                    I specialize in developing sleek and functional
                    online solutions. From polished user interfaces 
                    to robust back-end systems, I bring ideas to 
                    life in the digital realm.
                </p>
                <a className="sayHi text-xl max-sm:text-base border border-gray-500 rounded-[10px] px-7 py-3.5" href="#contact">Say Hiii <span>!</span></a>
            </div>
            <div className="hidden fixed z-10 bottom-2.5 right-1/2 transform translate-x-1/2 w-15 h-15 backdrop-blur-xs flex justify-center rounded-full cursor-pointer">
                <i className="lni lni-arrow-downward mt-3.5 text-4xl"></i>
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 left-1/2 -z-10 h-72 w-[140%] -translate-x-1/2 rounded-[50%] bg-white/10 blur-[86px]"/>
        </section>
    );
}

export default Hero;
