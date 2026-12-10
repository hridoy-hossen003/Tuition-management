import Categories from "../../Components/Categories";
import Hero from "../../Components/Hero";
import HowItWorks from "../../Components/HowItWorks";
import Offers from "../../Components/Offers";
import StatsSection from "../../Components/StatsSection";
import Testimonials from "../../Components/Testimonials";
import TuitionTypes from "../../Components/TuitionTypes";


const guardianSteps = [
  { title: "Submit Requirement", text: "Submit your needs in detail so tutors can apply." },
  { title: "Shortlist Tutors", text: "Review the applied list and shortlist up to 5 tutors." },
  { title: "Confirm Hiring", text: "Select the best one, take trial classes and confirm hiring." },
];

const tutorSteps = [
  { title: "Complete Profile", text: "Fill in your details and upload all documents." },
  { title: "Apply Smartly", text: "Check the job board and apply." },
  { title: "Get Hired", text: "Get selected and start tutoring." },
];

export const Home = () => {
  return (
    <>
      <Hero />
      <StatsSection />
      <TuitionTypes />
      <HowItWorks
        title="How does it work for guardians/students?"
        subtitle="Hire the right tutor by following the simple steps."
        steps={guardianSteps}
        gray
      />
      <Categories />
      <Testimonials title="What Some Awesome Guardian/Student Says about Us" type="GUARDIAN" />
      <HowItWorks
        title="How does it work for tutors?"
        subtitle="Find your desired tuitions by following the simple steps."
        steps={tutorSteps}
        gray
      />
      <Testimonials title="What Some Awesome Tutor Says about Us" type="TUTOR" />
      <Offers />
    </>
  );
};