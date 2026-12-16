import type { CarCardProps } from "../model/propsTypes";

function CarCard({immatriculation_number, color,model , brand,description,number_of_seats} : CarCardProps) {
    return (
        <>
             <div className="w-full h-full grid grid-cols-1 lg:grid-cols-3 gap-10">
                        <div className=" h-[30vh] p-2 flex flex-col gap-4 shadow rounded-xl justify-between">
                            <div className="w-full h-[80%] flex gap-5">
                                <div className="h-full w-1/2 bg-black rounded-xl">
                                    <img src="" alt="" className="w-full h-full rounded-xl" />
                                </div>
                                <div className="h-full w-1/2 flex flex-col gap-1">
                                    <h1 className='text-2xl font-medium'>{immatriculation_number}</h1>
                                    <div className={`w-full p-[1vh] rounded-2xl bg-[${color}]`}></div>
                                    <div className='h-auto w-full p-2 flex flex-col gap-1'>
                                        <div className='w-[80%] h-auto flex justify-between  font-bold items-center'>
                                            <h2>{model}</h2>
                                            <h2>-</h2>
                                            <h2>{brand}</h2>
                                        </div>
                                        <div className='w-full h-auto'>
                                            <p>{description}</p>
                                        </div>
                                        <div className='w-full flex justify-end items-center'>
                                            <h2 className='font-medium'>{number_of_seats} seat(s)</h2>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="w-full h-[11%]">
                                <button className="w-full h-full bg-black rounded-xl font-medium text-white">Book</button>
                            </div>
                        </div>
                    </div>
        </>
    );

}

export default CarCard;