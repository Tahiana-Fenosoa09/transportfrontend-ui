
function Login() {
    return (
        <>
        <section className="w-full min-h-screen flex justify-center">
            <div className="w-full h-auto p-2 lg:w-[40%] flex flex-col gap-10 justify-between lg:justify-start">
                <div className="w-full h-auto">
                    <h1 className="text-4xl font-bold">Transport</h1>
                </div>
                <form className="w-full h-auto flex flex-col gap-5">
                    <div className="w-full flex flex-col gap-2">
                        <h1 className="text-2xl font-bold">Log in</h1>
                        <p className="text-gray-500">Log in now to access our service !</p>
                    </div>
                    <div className="w-full h-auto flex flex-col gap-1">
                        <label htmlFor="#email"  className="font-medium">Email</label>
                        <input type="text" id="email" placeholder="example@gmail.com" className="w-full p-2 outline-0 bg-gray-200"/>
                    </div>
                    <div className="w-full flex flex-col gap-1">
                        <label htmlFor="#password" className=" font-medium">Password</label>
                        <input type="password" id="password" placeholder="mypassword123" className="w-full p-2 outline-0 bg-gray-200"/>
                    </div>
                    <button className="w-full h-[4vh] font-medium text-white bg-black rounded-xl">
                        login
                    </button>
                </form>
            </div>
        </section>
        </>
    );

}

export default Login;