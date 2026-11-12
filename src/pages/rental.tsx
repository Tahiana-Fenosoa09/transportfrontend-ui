
function Rental() {
    return (
        <>
            <section className="w-full h-screen scroll-auto flex justify-center">

                <div className="w-[90%] h-full flex flex-col gap-1 p-2">
                    <div className="w-full h-[7%]">
                        <h2 className="text-2xl font-medium">Available Cars</h2>
                    </div>

                    <div className="w-full h-full grid grid-cols-1 lg:grid-cols-3 gap-10">
                        <div className=" h-[30vh] p-2 flex flex-col gap-4 shadow rounded-xl">
                            <div className="w-full h-[80%] flex gap-5">
                                <div className="h-full w-1/2 bg-black rounded-xl">
                                    <img src="" alt="" className="w-full h-full rounded-xl"/>
                                </div>
                                <div className="h-full w-1/2 flex flex-col gap-2">
                                    <h2 className="text-xl font-medium">Rental price</h2>
                                    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Tempora quae reiciendis modi eveniet distinctio doloremque quis, accusantium doloribus culpa deleniti!</p>
                                </div>
                            </div>
                            <div className="w-full h-[20%]">
                                <button className="w-full h-full bg-black rounded-xl font-medium text-white">Book</button>
                            </div>
                        </div>
                        <div className=" h-[30vh] p-2 flex flex-col gap-4 shadow rounded-xl">
                            <div className="w-full h-[80%] flex gap-5">
                                <div className="h-full w-1/2 bg-black rounded-xl">
                                    <img src="" alt="" className="w-full h-full rounded-xl"/>
                                </div>
                                <div className="h-full w-1/2 flex flex-col gap-2">
                                    <h2 className="text-xl font-medium">Rental price</h2>
                                    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Tempora quae reiciendis modi eveniet distinctio doloremque quis, accusantium doloribus culpa deleniti!</p>
                                </div>
                            </div>
                            <div className="w-full h-[20%]">
                                <button className="w-full h-full bg-black rounded-xl font-medium text-white">Book</button>
                            </div>
                        </div>
                         <div className=" h-[30vh] p-2 flex flex-col gap-4 shadow rounded-xl">
                            <div className="w-full h-[80%] flex gap-5">
                                <div className="h-full w-1/2 bg-black rounded-xl">
                                    <img src="" alt="" className="w-full h-full rounded-xl"/>
                                </div>
                                <div className="h-full w-1/2 flex flex-col gap-2">
                                    <h2 className="text-xl font-medium">Rental price</h2>
                                    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Tempora quae reiciendis modi eveniet distinctio doloremque quis, accusantium doloribus culpa deleniti!</p>
                                </div>
                            </div>
                            <div className="w-full h-[20%]">
                                <button className="w-full h-full bg-black rounded-xl font-medium text-white">Book</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );

}

export default Rental;