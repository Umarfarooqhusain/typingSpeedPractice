import logosmall from "../../assets/images/logo-small.svg";
import logolarge from "../../assets/images/logo-large.svg";
import trophy from "../../assets/images/icon-personal-best.svg";

function Header({ bestWpm }) {
  return (
    <header className="flex items-center justify-between px-3 md:px-0 md:pt-5 pb-2">
      <div className="flex items-center gap-2">
        <img src={logosmall} alt="logo-mobile" className="md:hidden" />
        <img src={logolarge} alt="logo-desktop" className="hidden md:block" />
        <div>
          <h1 className="font-sora text-2xl font-bold text-neutral-0 md:hidden">
            Typing Speed Test
          </h1>
          <p className="mt-1 text-sm text-neutral-400 md: hidden">
            Type as fast as you can in 60 seconds
          </p>
        </div>
      </div>
      <div className="flex gap-3 shrink-0">
        <img src={trophy} alt="personal-best-image" />
        <p className="text-sm text-neutral-500 hidden md:block">
          Personal best:
          <span className=" text-neutral-100 whitespace-nowrap">
            {bestWpm} WPM
          </span>
        </p>
        <p className="text-sm text-neutral-500 md:hidden">
          Best:
          <span className=" text-neutral-100 whitespace-nowrap">
            {bestWpm} WPM
          </span>
        </p>
      </div>
    </header>
  );
}

export default Header;
