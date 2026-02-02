//let user ={
  //  name: "pragya",
    //address : "saharanpur",
    //mobilenumberr : 9027509573,
    //favcolor : ["black","blue","green"],
    //demo:function(){
      //  return "demo";
    //}
//}
//string literals
//console.log(`My name is ${user.name}. My fav color is ${user.favcolor[2]}`)

//object method

//object.keys(variablename)
//console.log(Object.keys[user]);
//console.log(Object.values[user]);
//console.log(Object.entries[user]);


const car={
    make: "Mahindra",
    model: "thar"
};

Object.freeze(car);

Object.seal(car)

car.model="XUV700";
car.color="Black";
console.log(car); 


