class CoffeeMachine {
    constructor(waterAmount){
        this.waterAmount = waterAmount;
        this._temperature = 90;
    }

    set temperature(temperature){
        console.log(`kamu tidak ada akses untuk mengubah temperatur`);
    }

    get temperature(){
        return this._temperature;
    }
    // membuat temperatur jadi tidak dapat diubah
    // #defaultTemperature(){
    //     return 90;
    // }
}

const coffee = new CoffeeMachine(10);
console.log(`Sebelum diubah: `, coffee.temperature);
coffee.temperature = 100;
console.log(`Setelah diubah: `, coffee.temperature);