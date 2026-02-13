function Hero() {
  return (
    <section className="panel h-screen relative snap-start">
        <div className="shape absolute top-40 right-40 -rotate-6 w-[40rem] h-[25rem]"></div>
      <div className="px-10 lg:px-40 h-full backdrop-blur-3xl">
        <div className="px-5 lg:px-20 h-full flex flex-col justify-center gap-1">
          <span className="opacity-50 text-xl">Design & development</span>
          <h1 className="text-2xl sm:text-5xl lg:text-7xl">
            If code is poetry - then <br /> we are Dante
          </h1>
        </div>
      </div>
    </section>
  );
}

export default Hero;
