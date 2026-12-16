import { useState } from 'react';
import CarCard from '../components/carCard';

function Rental() {

    const [availableCars, setAvailableCars] = useState([
        {
            "immatriculation_number": "TAA-1234",
            "model": "Corolla",
            "brand": "Toyota",
            "number_of_seats": 5,
            "description": "New brand car, good for long trips",
            "color": 'white'
        },
        {
            "immatriculation_number": "TAA-1234",
            "model": "Corolla",
            "brand": "Toyota",
            "number_of_seats": 5,
            "description": "New brand car, good for long trips",
            "color": 'white'
        },
        {
            "immatriculation_number": "TAA-1234",
            "model": "Corolla",
            "brand": "Toyota",
            "number_of_seats": 5,
            "description": "New brand car, good for long trips",
            "color": 'white'
        },
        {
            "immatriculation_number": "TAA-1234",
            "model": "Corolla",
            "brand": "Toyota",
            "number_of_seats": 5,
            "description": "New brand car, good for long trips",
            "color": 'white'
        },
        {
            "immatriculation_number": "TAA-1234",
            "model": "Corolla",
            "brand": "Toyota",
            "number_of_seats": 5,
            "description": "New brand car, good for long trips",
            "color": 'white'
        }
    ]);

    const availableCarsGrid = availableCars.map((cars) => {
        return <CarCard immatriculation_number={cars.immatriculation_number} color={cars.color} model={cars.model} brand={cars.brand}
            description={cars.description}
            number_of_seats={cars.number_of_seats} />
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