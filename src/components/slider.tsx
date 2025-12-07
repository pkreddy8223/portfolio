type SliderItem = {
  id: number;
  url: string;
};

const sliderItems: SliderItem[] = [];
for (let index = 1; index < 14; index++) {
  sliderItems.push({
    id: index,
    url: `https://res.cloudinary.com/dmzp2i2ij/image/upload/v1763104958/Portfoilio/slider-images/${index}.png`,
  });
}

const Slider = () => {
  return (
    <div className="overflow-hidden ml-4 mr-4 relative ">
      <div className=" z-30 absolute left-0 w-6 top-0 h-full bg-linear-to-r from-black via-[#00000055] to-[#0000]"></div>
      <div className="w-max animate-slider-scroll hover:paused">
        <div className="flex gap-12">
          {[...sliderItems, ...sliderItems].map((eachItem, index) => (
            <img
              width={70}
              className="opacity-70 shrink-0 h-14"
              key={`${eachItem.id}-${index}`}
              src={eachItem.url}
              alt={`slider-${eachItem.id}`}
            />
          ))}
        </div>
      </div>
      <div className="z-30 absolute right-0 top-0 w-6 h-full  bg-linear-to-l from-black via-[#00000055] to-[#0000]"></div>
    </div>
  );
};

export default Slider;
