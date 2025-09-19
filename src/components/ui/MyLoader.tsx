function MyLoader() {
  return (
    <div
      className={
        'fixed top-0 left-0 z-[99999] flex h-screen w-screen items-center justify-center bg-black/30'
      }
    >
      <div className={'flex flex-col items-center gap-1'}>
        <div className={'loader'}></div>
        <span className={'text-[12px] text-gray-100'}>Please wait...</span>
      </div>
    </div>
  );
}

export default MyLoader;
