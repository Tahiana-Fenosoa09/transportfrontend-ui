import { useState, useEffect } from 'react';
import CarCard from '../components/carCard';
import { fetchData } from '../data/rentaldata';
import type { CarInterface } from '../model/interface';

function Rental() {

    const [availableCars, setAvailableCars] = useState<CarInterface[]>([]);

    useEffect(()  => {
        const loadingData = async () =>{

            try {
    
                const cars = await fetchData();
    
                if (cars !== undefined) {
                    setAvailableCars(cars);
                }

                console.log(cars);
            } catch (error) {
                throw new Error(`error is ${error}`);
            }
        }; 

        loadingData();
    }, []);

    const availableCarsGrid = availableCars.map((cars) => {
        return <CarCard carImmatriculationNumber={cars.carImmatriculationNumber} carBrand={cars.carImmatriculationNumber} carColor={cars.carColor} carDescription={cars.carDescription} carModel={cars.carModel} carSitsNumber={cars.carSitsNumber} />
    });
    return (
        <>
            <section className="w-full h-screen scroll-auto flex justify-center">

                <div className="w-[90%] h-full flex flex-col gap-1 p-2">
                    <div className="w-full h-[7%]">
                        <h2 className="text-3xl font-medium">Available Cars</h2>
                    </div>

                    <div className="w-full h-full grid grid-cols-1 lg:grid-cols-3 gap-10">
                        {availableCarsGrid}
                    </div>
                </div>
            </section>
        </>
    );

}

export default Rental;