import { experiences } from "@/app/assets";
import SectionHeading from "@/components/helper/SectionHeading";
import { Briefcase, GraduationCap } from "lucide-react";

const Experience = () => {
  return (
    <div
      id="experience"
      className="scroll-mt-35 bg-gray-100 dark:bg-gray-950 py-16"
    >
      <SectionHeading
        title_1={"Experience &"}
        title_2={"Education"}
        description={"My professional journey and academic background"}
      />
      <div className="relative px-6 max-w-4xl mx-auto">
        <div className="absolute left-10 md:left-1/2 top-0 bottom-0 w-px bg-linear-to-b from-blue-400 to-blue-900 md:-translate-x-px" />
        {experiences.map((experience) => (
          <div
            data-aos="zoom-in"
            data-aos-delay={experience.id * 200}
            key={experience.id}
            className={`relative flex flex-col gap-8 mb-12 ${experience.id % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"}`}
          >
            <div className="absolute left-4 md:left-1/2 w-8 h-8 -translate-x-1/2 rounded-full bg-white border-2 border-blue-500 flex items-center justify-center z-10">
              {experience.type === "work" ? (
                <Briefcase className="w-4 h-4 text-blue-500" />
              ) : (
                <GraduationCap className="w-4 h-4 text-blue-500" />
              )}
            </div>
            <div className="ml-16 md:ml-0 md:w-[calc(50%-2rem)]">
              <div className="bg-white dark:bg-gray-900 shadow-md rounded-xl p-6 hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-2 text-sm text-blue-500 mb-2">
                  <span className="px-3 py-1 rounded-full bg-blue-600/10 font-medium">
                    {experience.period}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-1">
                  {experience.title}
                </h3>
                <p className="text-muted-foreground mb-3 text-sm">
                  {experience.company}
                </p>
                <p className="text-muted-foreground text-sm mb-4">
                  {experience.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {experience.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="text-xs px-2 py-1 rounded-md bg-indigo-500 text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
