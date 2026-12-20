const BackToTopButton = () => {
  return (
    <a
      href="#hero"
      title="Back to top"
      className="group relative flex h-11.25 w-11.25 cursor-pointer items-center justify-center rounded-full bg-linear-to-b from-[#44ea76] to-[#39fad7]"
    >
      <svg
        height="1.2em"
        viewBox="0 0 512 512"
        className="fill-white group-hover:animate-slide-in-bottom"
      >
        <path d="M233.4 105.4c12.5-12.5 32.8-12.5 45.3 0l192 192c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L256 173.3 86.6 342.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l192-192z" />
      </svg>
      <p className="absolute -bottom-4.5 flex w-25 items-center justify-center text-[0.7em] text-white opacity-0 transition-opacity duration-700 group-hover:opacity-100">
        Back to Top
      </p>
    </a>
  );
};

export default BackToTopButton;
