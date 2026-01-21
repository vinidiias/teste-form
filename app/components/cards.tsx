import Image from "next/image"

const CardFront = () => (
  <div className="w-90 h-50 relative">
    <Image src="/images/bg-card-front.png" fill alt="bg-main" />
    <div className="grid content-between absolute w-full h-full p-5">
      <Image src="/images/card-logo.svg" width={60} height={60} alt="bg-main" />
      <div className="flex flex-col gap-5">
        <span className="text-2xl text-white tracking-widest">
          0000 0000 0000 0000
        </span>
        <div className="flex justify-between">
          <span className="text-sm text-white tracking-widest">
            JANE APPLESEED
          </span>
          <span className="text-sm text-white tracking-widest">0000</span>
        </div>
      </div>
    </div>
  </div>
);

const CardBack = () => (
  <div className="w-90 h-50 relative ml-20">
    <Image src="/images/bg-card-back.png" fill alt="bg-main" />
    <span className="text-sm text-white tracking-widest top-1/2 -translate-y-5/9 right-10 absolute">000</span>
  </div>
);

export const Cards = () => {
    return (
      <div className="flex flex-col w-full gap-5">
        <CardFront />
        <CardBack />
      </div>
    );
}