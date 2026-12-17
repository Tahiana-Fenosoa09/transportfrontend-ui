import type { CarCardProps } from "../model/propsTypes";

function CarCard({ carImmatriculationNumber, carModel, carBrand, carSitsNumber, carColor, carDescription }: CarCardProps) {
    return (
        <>
                <div className="w-full h-[50vh] lg:h-[30vh] p-2 flex flex-col gap-2 lg:gap-4 shadow rounded-xl justify-between">
                    <div className="w-full h-[90%] flex lg:gap-5 gap-2 flex-col lg:flex-row">
                        <div className="h-[70%] lg:h-full lg:w-1/2 w-full bg-black rounded-xl">
                            <img src="" alt="" className="w-full h-full rounded-xl" />
                        </div>
                        <div className="h-[30%] lg:h-full w-1/2 flex flex-row lg:flex-col lg:gap-1 whitespace-nowrap">
                            <h1 className='text-xl lg:text-2xl font-medium'>{carImmatriculationNumber}</h1>
                            <div className={`w-full p-[1vh] rounded-2xl bg-[${carColor}]`}></div>
                            <div className='h-auto w-full p-1 flex flex-col gap-1'>
                                <div className='w-[80%] h-auto flex gap-2  font-bold items-center'>
                                    <h2>{carModel}</h2>
                                    <h2>-</h2>
                                    <h2>{carBrand}</h2>
                                </div>
                                <div className='w-full h-auto'>
                                    <p>{carDescription}</p>
                                </div>
                                <div className='w-full flex justify-end items-center'>
                                    <h2 className='font-medium'>{carSitsNumber} seat(s)</h2>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-full h-[11%]">
                        <button className="w-full h-full bg-black rounded-xl font-medium text-white">Book</button>
                    </div>
                </div>
        </>
    );

}

export default CarCard;

