const LoadingPage = () => {
  return (
    <div className="flex min-h-screen w-full items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-12 w-12 animate-spin rounded-full border-[5px] border-primary-color/30 border-t-primary-color" />
        <p className="text-text text-description-color ">
          Loading...
        </p>
      </div>
    </div>
  );
};

export default LoadingPage;