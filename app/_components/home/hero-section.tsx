import Image from "next/image";
import { MaterialIcon } from "./material-icon";

const heroImage =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDif7iVXM-6MFKUc1TSDIvI1OGmoQ_liy_7emUeIthPpwp9hS2q9hQWt0gn1E2fF04SlgllkwsvmvF9aPEEyqH5gf_F-CXGks_sSH_DY2HN8v9nvtMgtn6oArNS0QpuOpDnGEz29Bi3vHDn1rYLNt8YkMiWzK81xvD5-1yQahxPSvsQSvChxmuODkv2bFKKzV9FGZQssEkphUwIQ2s_USn6UyxCUZETRb4BUfGSkNU7gN15a7UhbHTL_rBRB1BrLRyvjvIFAPqoyw";

export function HeroSection() {
  return (
    <section className="mb-12">
      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-12">
        <div className="group relative overflow-hidden rounded-xl bg-surface-container-low aspect-[16/9] lg:col-span-8 lg:h-[400px] lg:aspect-auto">
          <Image
            alt="A professional high-definition photograph of a creative workspace"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            fill
            priority
            sizes="(min-width: 1024px) 60vw, 100vw"
            src={heroImage}
          />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6 lg:p-10">
            <span className="mb-3 w-fit rounded-full bg-primary-container px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-on-primary-container">
              Featured Webinar
            </span>
            <h2 className="mb-4 max-w-xl text-3xl font-black leading-[1.1] tracking-normal text-white sm:text-4xl lg:text-[3.5rem]">
              Mastering Digital Influence 2024
            </h2>
            <p className="hidden max-w-md font-body text-sm text-white/80 sm:block sm:text-body-lg">
              Elevate your brand with exclusive insights from world-class
              digital creators and strategists.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-6 sm:flex-row lg:col-span-4 lg:flex-col">
          <FeatureTile
            className="bg-secondary-container text-on-secondary-container"
            description="New arrivals in development."
            icon="menu_book"
            title="Latest Ebooks"
          />
          <FeatureTile
            className="bg-tertiary-container text-white"
            description="Join 50k+ creative members."
            icon="groups"
            title="Community"
          />
        </div>
      </div>
    </section>
  );
}

type FeatureTileProps = {
  className: string;
  description: string;
  icon: string;
  title: string;
};

function FeatureTile({ className, description, icon, title }: FeatureTileProps) {
  return (
    <div
      className={`group relative flex min-h-[160px] flex-1 flex-col justify-between overflow-hidden rounded-xl p-6 lg:p-8 ${className}`}
    >
      <div className="relative z-10">
        <h3 className="text-2xl font-black tracking-normal lg:text-headline-lg">
          {title}
        </h3>
        <p className="mt-2 text-sm opacity-70">{description}</p>
      </div>
      <MaterialIcon className="absolute -bottom-4 -right-4 text-5xl opacity-20 transition-transform group-hover:scale-110 lg:text-6xl">
        {icon}
      </MaterialIcon>
    </div>
  );
}
