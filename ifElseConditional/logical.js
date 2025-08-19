console.log(false  && true)
// and - both conditions want to be true

console.log(false||true)
// or any one condition is true output will be true

// not symbol
console.log(!false)

// exercise
var color

function trafficlight(color){
    if (color=="red"){
    console.log("stop")
    }
    if(color=="Yellow"){
    console.log("Get ready")
    }
    if(color=="Green"){
    console.log("Go")
    }
}

trafficlight("red")

// exercise 2
var season
function season(sea){
    if (sea=='spring'){
        console.log("Enjoy the blooming flowers")
    }
    if(sea=='summer'){
        console.log("Have fun in the sun")
    }
    if(sea=="autumn"||sea=="fall"){
        console.log("Admire the colorful leaves")
    }
    if(sea=="winter"){
        console.log("Bundle up and stay warm")
    }
}

season("summer")

// exercise 3
