import Image from "next/image";
import { motion } from "framer-motion";
import AnchorLink from "react-anchor-link-smooth-scroll";
import SocialMediaIcons from "../components/SocialMediaIcons";

const Landing = ({ setSelectedPage }) => {
  return (
    <section
      id="home"
      className="grid gap-14 pt-24 pb-16 md:min-h-screen md:grid-cols-2 md:items-start md:gap-16"
    >
      <motion.div
        className="z-10"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-center font-playfair text-4xl font-bold leading-tight tracking-tight md:text-left md:text-5xl lg:text-6xl">
          Hi, I&apos;m Om{" "}
          <span className="whitespace-nowrap">Khairnar&nbsp;👋</span>
        </h1>

        <h2 className="text-center text-xl font-bold leading-snug text-white md:text-left md:text-2xl">
          Full Stack Developer building scalable web applications &amp;
          AI-powered solutions.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-center text-sm leading-7 text-gray-300 md:mx-0 md:text-left md:text-base">
          I&apos;m a Full Stack Developer with 3 years of experience building
          enterprise platforms, modern web applications, and AI-driven products
          using React, Next.js, Angular, Node.js and modern AI technologies.
        </p>
        <p className="mx-auto mt-3 max-w-xl text-center text-sm leading-7 text-gray-300 md:mx-0 md:text-left md:text-base">
          I enjoy turning complex problems into scalable, user-focused
          solutions — from frontend architecture to backend development and
          deployment.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2">
          <div className="rounded-2xl bg-gradient-rainblue p-px">
            <div className="flex h-full min-h-[68px] flex-col justify-center rounded-[15px] bg-deep-blue px-3 py-2">
              <p className="bg-gradient-rainblue bg-clip-text text-xl font-bold leading-tight text-transparent">
                3+
              </p>
              <p className="mt-1 text-[11px] font-semibold text-white">
                Years experience
              </p>
            </div>
          </div>
          <div className="rounded-2xl bg-gradient-rainblue p-px">
            <div className="flex h-full min-h-[68px] flex-col justify-center rounded-[15px] bg-deep-blue px-3 py-2">
              <p className="bg-gradient-rainblue bg-clip-text text-xl font-bold leading-tight text-transparent">
                40+
              </p>
              <p className="mt-1 text-[11px] font-semibold text-white">
                Features delivered
              </p>
            </div>
          </div>
          <div className="rounded-2xl bg-gradient-rainblue p-px">
            <div className="flex h-full min-h-[68px] flex-col justify-center rounded-[15px] bg-deep-blue px-3 py-2">
              <p className="bg-gradient-rainblue bg-clip-text text-base font-bold leading-tight text-transparent">
                Enterprise
              </p>
              <p className="mt-1 text-[11px] font-semibold text-white">
                Applications
              </p>
            </div>
          </div>
          <div className="rounded-2xl bg-gradient-rainblue p-px">
            <div className="flex h-full min-h-[68px] flex-col justify-center rounded-[15px] bg-deep-blue px-3 py-2">
              <p className="bg-gradient-rainblue bg-clip-text text-base font-bold leading-tight text-transparent">
                AI &amp; RAG
              </p>
              <p className="mt-1 text-[11px] font-semibold text-white">
                Development
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap justify-center gap-3 md:justify-start">
          <AnchorLink
            className="rounded-full bg-gradient-rainblue px-6 py-3 text-sm font-bold text-deep-blue transition duration-300 hover:scale-[1.03]"
            onClick={() => setSelectedPage("contact")}
            href="#contact"
          >
            Contact Me <span aria-hidden="true">↗</span>
          </AnchorLink>
          <a
            className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:border-blue hover:text-blue"
            href="/assets/Resume_of_Om_Khairnar.pdf"
            target="_blank"
            rel="noreferrer"
          >
            View resume
          </a>
        </div>

        <SocialMediaIcons compact />
      </motion.div>

      <motion.div
        className="hidden relative mx-auto w-full max-w-[410px] sm:block md:justify-self-center"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
      >
        <div className="absolute -inset-6 rounded-full bg-blue/10 blur-3xl" />
        <div className="absolute -inset-3 rotate-3 rounded-[2rem] border border-blue/30" />
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-2 shadow-2xl">
          <Image
            alt="Illustration of a developer working at a computer"
            className="h-[360px] w-full rounded-[1.5rem] object-cover sm:h-[440px]"
            src="/assets/pro1.png"
            width={498}
            height={543}
            priority
          />
        </div>

      </motion.div>
    </section>
  );
};

export default Landing;
