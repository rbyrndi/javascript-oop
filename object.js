function Person(){
    this.firstName = ""
    this.lastName = ""
    this.sayHallo = function (name){
        console.log("Hallo" + name + ", My Name is " + this.firstName)
    }
}
const robby =  new Person()
robby.firstName = "Rpbby" 

console.log(robby)