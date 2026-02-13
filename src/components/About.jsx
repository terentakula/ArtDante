function About() {
  return (
    <section className="panel relative snap-start">
      <div className="shape absolute w-full h-[60vh] left-0 right-0 rotate-180"></div>
      <div className=" min-h-screen w-full backdrop-blur-3xl flex flex-col  justify-around p-20 lg:p-40">
        <h2 className="text-5xl lg:text-8xl">About</h2>
        <div className="max-w-96 self-center flex flex-col gap-6 opacity-50 font-sans ">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eos
            aperiam odit autem ipsam maiores aliquid?
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit
            consequatur saepe adipisci iusto laboriosam, facilis non natus
            reprehenderit commodi molestias.
          </p>
        </div>
        <div className="px-10">
          <div className="flex items-center flex-wrap justify-center gap-10">
            <h3 className="text-5xl">Services</h3>
            <ul className="space-y-2">
              <p>Development</p>
              <li className="opacity-60">Front-End</li>
              <li className="opacity-60">Back-End</li>
              <li className="opacity-60">Seo and serm optimization</li>
            </ul>
            <ul className="space-y-2">
              <p>Design</p>
              <li className="opacity-60">UI/UX</li>
              <li className="opacity-60">Branding</li>
              <li className="opacity-60">Motion Design</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
