//complete this code
class Animal {
	constructor(species){
		this.species=species
	}
	makeSound(){
		console.log(`this animal makes a sound`)
	}
}

class Dog extends Animal {
	constructor(species){
	super(species)
	}
	makeSound(){
		console.log("Woof Woof")
	}

}

class Cat extends Animal {
	constructor(species){
	super(species)
	}
	makeSound(){
	console.log("Meow Meow")}
}

// Do not change the code below this line
window.Animal = Animal;
window.Dog = Dog;
window.Cat = Cat;
