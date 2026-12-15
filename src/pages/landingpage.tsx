
function LandingPage() {
    return (
        <>
            <div className="min-h-screen w-full">
                <header className="w-full h-[10vh] flex justify-between p-5 items-center">
                    <div className="p-2 h-auto flex justify-center items-center">
                        <h1 className="text-4xl font-bold">Transport</h1>
                    </div>
                        <ul className="flex gap-10 items-center w-auto h-full p-2 whitespace-nowrap">
                            <li className="font-medium p-2 rounded-xl bg-black text-white">Login / Signup</li>
                            <li className="font-medium border p-2 rounded-xl">See Location</li>
                            <li className="font-medium border p-2 rounded-xl">Contact our team</li>
                        </ul>
                </header>
                <section className="w-full h-[70vh]">
                    <div className="w-full h-full flex flex-col gap-5 justify-center lg:w-[70%]">
                        <h1 className="lg:text-9xl font-medium text-6xl">
                               Don't miss the best rental service in Town 
                        </h1>
                        <div className="w-full h-auto p-2 flex flex-col lg:flex-row gap-5 lg:gap-10">
                            <button className="w-full rounded-xl font-medium bg-black text-white lg:w-[20vw] h-[7vh]">
                                Rent now
                            </button>
                            <button className="w-full rounded-xl font-medium white black border-2 lg:w-[20vw] h-[7vh]">
                                Our service
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );

}

export default LandingPage;