class Vehicle {
    constructor(type,make,model,year,mileage=0)
    {
        this.type = type;
        this.make = make;
        this.model = model;
        this.year = year;
        this.mileage = mileage;         
    }
    drive(distance)
    {this.mileage += distance;
        
    }
    getDetails()
    {
        return `${this.year} ${this.make} ${this.model} (${this.type}) - Mileage: ${this.mileage} miles`;
    }

}

let car= new Vehicle
("Car","Toyota","Camry",2020,1500);

let truck =new Vehicle
("Truck","Ford","F-150",2019,600);

let motorcycle = new Vehicle
("Motorcycle","Honda", "CBR600RR",2021,5766);
 
car.drive(120);
truck.drive(300);
motorcycle.drive(50);

console.log(car.getDetails());

console.log(truck.getDetails());
console.log(motorcycle.getDetails());   

 



