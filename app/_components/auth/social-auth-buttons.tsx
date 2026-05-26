import Image from "next/image";

const socialProviders = [
  {
    name: "Google",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAhoxdgqSSRB0UfCNzmi4bwUgArt1tNu12Q1sfu6qhrlK5abARBtpZ13uOAypL7ZFYl-w79HeqGFeSmfw7JqCeVM5ayh04xzCkKhJ4gfR4PAFLrBltiPuwCvAZosLoAc9TIUnApcSpCVbRXLlbBrO7DEafTpup-U5d5Deb3wUuHqmYg-BBuV6jfB23YxzPFWkWhwKWMEev04XWxgskHG-C48qCSykcDsrq6yqd7CtyH7WWHt-wLQeTbA-cvQRk3PUgQ6Xr0MONSrw",
    buttonClass:
      "border border-outline-variant/10 bg-surface-container-low text-on-surface hover:bg-surface-container",
    imageClass: "",
  },
  {
    name: "Apple",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDaEReX0SHWd5vPV-gkLwYepfMLC5MS2Xhb-qw4LaxLqahR17muLIY99qSF1H2Dc8g_CSk11KmXfHvRtO-65EYf6dvBnLdKCLo9UI6QzCZ7CqCjetKUVqGOaGDJfmyMmddzuPFr0h55ZhTvokm81LJ09gbbgFRzv-l_xKmGhQvouW5D1cTHA6J8GRLBFM-S5uYYon6FdFSfFoHXxYCCUYvSEP0PkQNhP0H_571e5fuVmkTEVaTj-ov_qRJaYkz5WUqcyrSVJD6ceQ",
    buttonClass: "bg-on-background text-white hover:opacity-90",
    imageClass: "invert",
  },
];

export function SocialAuthButtons() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {socialProviders.map((provider) => (
        <button
          className={`flex items-center justify-center gap-2 rounded-full py-3 transition-all duration-300 active:scale-95 ${provider.buttonClass}`}
          key={provider.name}
          type="button"
        >
          <Image
            alt={`${provider.name} logo`}
            className={provider.imageClass}
            height={20}
            src={provider.image}
            width={20}
          />
          <span className="text-sm font-semibold">{provider.name}</span>
        </button>
      ))}
    </div>
  );
}
