class SmartPhones {
    constructor(color, brand, model){
        this.color = color;
        this.brand = brand;
        this.model = model;
    }

    charging() {
        console.log(`Charging ${this.model}`);
    }
}

// sub class
class IOS extends SmartPhones {
    airDrop(){
        console.log(`IOS have a behavior AirDrop`);
    }
}

// sub class
class Android extends SmartPhones {
    // overriding construktor
    constructor(color, brand, model, device){
        super(color, brand, model);
        this.device = device;
    }

    // overriding method
    charging() {
        // super.charging(); // tidak wajib 
        console.log(`charging ${this.model} with fast charging`);
    }

    splitScreen() {
        console.log(`Android have a Split Screen`);
    }
}

const android = new Android('white', 'Samsung', 'J2Prime', 'Smart TV');