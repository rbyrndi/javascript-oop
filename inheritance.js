// super class
class SuperClass {}

// sub class
class SubClass extends SuperClass {}

// contoh pewarisan/inheritance

// super class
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
    splitScreen() {
        console.log(`Android have a Split Screen`);
    }
}

const ios = new IOS('black', 'A', '12 Pro Max');
const android = new Android('orange', 'B', 'Galaxy S21');

ios.charging();
ios.airDrop();

android.charging();
android.splitScreen();

// untuk mengetahui asal muasal dari sebuah class
// menggunakan instanceof
console.log(ios instanceof SmartPhones); // true
console.log(android instanceof SmartPhones); // true
