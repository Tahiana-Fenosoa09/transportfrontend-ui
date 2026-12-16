
import type { CarInterface } from "../model/interface";

async function fetchData() : Promise<CarInterface[] | undefined>{
    try{

        const response = await fetch('http://localhost:3000/cars');

        if(!response.ok){
            throw new Error(`HTTP error: ${response.status}`);
        }
        const data : CarInterface[] = await response.json();

        return data ; 
    } catch (error){
        console.log(`error code : ${error}`);
    }
}

