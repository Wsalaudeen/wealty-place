import { Button } from "./button";
import ModernGridBackground from "./ui/GridSmallBackgroundDemo";

export const HeroSection = () => {
  return (
    <ModernGridBackground>
      <section className="mt-16 sm:mt-20 w-full px-6 lg:px-8">
        <div className="flex flex-col  items-center text-center gap-y-4 md:gap-y-6">
          <h1 className="text-4xl font-montserrat md:text-5xl font-bold text-[#202040] leading-[1.2] z-10 md:px-8">
            Empowering Brands Through Media Partnerships
          </h1>

          <p className="text-lg leading-relaxed  font-poppins  md:text-xl text-[#000000] z-10 max-w-4xl">
            Wealtyplace connects businesses with top media and content owners,
            creating strategic collaborations that boost visibility, expand
            reach, and drive impactful brand awareness.
          </p>
          <Button
            text="Find out more"
            href="/"
            className="shadow-[0px_0px_35px_0px_#20204066] mt-4 font-poppins"
          />
        </div>
      </section>
      <style jsx>{`
        @keyframes blob {
          0%,
          100% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </ModernGridBackground>
  );
};
