import { Link } from "react-router";

import CategoryStackSlider from "./CategoryStackSlider";

const Hero = () => {
  
  return (
    <section className="bg-base-100">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">
            Hire the Right <span className="text-brand">Tutor Today</span>
          </h1>
          <p className="mt-4 text-base-content/70">
            Book one-on-one lessons with verified tutors in your area
          </p>
          <Link to="/signup" className="btn mt-6 border-none bg-brand text-white">
            Hire a Tutor
          </Link>
          <p className="mt-4 text-sm text-base-content/60">
            Want to become a Tutor?{" "}
            <Link to="/signup" className="font-semibold text-brand">
              Sign Up
            </Link>{" "}
            now
          </p>
        </div>
              <div className="flex justify-center">
                  <CategoryStackSlider autoPlay={true}></CategoryStackSlider>
          {/* <div className="flex h-64 w-64 items-center justify-center rounded-3xl bg-brand/10">
            <GraduationCap size={110} className="text-brand" />
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default Hero;