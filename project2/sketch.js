let hu = 0;


// --------------------------------
// HAIR SETTINGS
// --------------------------------

// Number of main strands coming from center
let numberOfBaseStrands = 75;

// How far each segment moves
let startinglength = 6;


// CURL TIGHTNESS
// Higher = more frequent curls
let curlSpeedLow = 0.18;
let curlSpeedHigh = 0.30;


// CURL STRENGTH
// Higher = stronger bending
let curlStrengthLow = 0.7;
let curlStrengthHigh = 1.2;


// Branching
// LOWER = more branches
// HIGHER = fewer branches
let newtendrilchance = 30;


// Maximum number of strands
let tendrilcap = 1000;


// --------------------------------
// POSITION
// --------------------------------

let originX;
let originY;

let tendrils = [];


// --------------------------------
// SETUP
// --------------------------------
function goToPage2() {
  window.location.href = "page2.html";
}
function setup() {

  frameRate(30);

 let canvas = createCanvas(windowWidth, windowHeight);
canvas.parent("hair-art");

canvas.mousePressed(function() {
  window.location.href = "page2.html";
});

  //background(255);

  originX = width / 2;
  originY = height;

  // the rest of your setup code...


  // --------------------------------
  // CREATE MULTIPLE BASE STRANDS
  // --------------------------------

  for (let i = 0; i < numberOfBaseStrands; i++) {

    // evenly distribute strands
    // around an entire circle

    let angle =
      map(
        i,
        0,
        numberOfBaseStrands,
        0,
        TWO_PI
      );


    // add a little randomness so
    // it doesn't look too perfect

    angle += random(-0.15, 0.15);


    tendrils.push(

      new tendril(
        originX,
        originY,
        angle,
        startinglength
      )

    );

  }

}


// --------------------------------
// HAIR STRAND
// --------------------------------

function tendril(startingX, startingY, angle, size) {

  this.x = startingX;
  this.y = startingY;

  this.tipx = startingX;
  this.tipy = startingY;

  this.size = size;


  // --------------------------------
  // MAIN DIRECTION
  // --------------------------------

  this.baseAngle = angle;


  // --------------------------------
  // CURL VARIABLES
  // --------------------------------

  this.wave = random(TWO_PI);


  // Different curl frequency
  // for each strand

  this.curlSpeed = random(
    curlSpeedLow,
    curlSpeedHigh
  );


  // Different curl strength
  // for each strand

  this.curlStrength = random(
    curlStrengthLow,
    curlStrengthHigh
  );


  // Some curls move in opposite
  // directions

  if (random(1) < 0.5) {

    this.waveDirection = -1;

  } else {

    this.waveDirection = 1;

  }



  // --------------------------------
  // MOVE
  // --------------------------------

  this.move = function() {


    // Move through sine wave

    this.wave +=
      this.curlSpeed *
      this.waveDirection;



    // --------------------------------
    // CREATE CURL
    // --------------------------------

    let curl =
      sin(this.wave) *
      this.curlStrength;



    // --------------------------------
    // RANDOM DRIFT
    // --------------------------------

    // Slightly changes the overall
    // direction as the hair grows

    this.baseAngle +=
      random(-0.012, 0.012);



    // Combine outward direction
    // with curling movement

    let currentAngle =
      this.baseAngle + curl;



    // Previous position

    this.x = this.tipx;
    this.y = this.tipy;



    // --------------------------------
    // MOVE FORWARD
    // --------------------------------

    this.tipx +=
      this.size *
      cos(currentAngle);


    this.tipy +=
      this.size *
      sin(currentAngle);



    // --------------------------------
    // CREATE BRANCHES
    // --------------------------------

    if (

      floor(
        random(
          0,
          newtendrilchance
        )
      ) == 0

      &&

      tendrils.length < tendrilcap

    ) {


      // Branch points in a slightly
      // different direction

      let newAngle =
        this.baseAngle +
        random(-0.5, 0.5);


      tendrils.push(

        new tendril(

          this.tipx,

          this.tipy,

          newAngle,

          this.size *
          random(0.9, 1.05)

        )

      );

    }

  };



  // --------------------------------
  // DRAW
  // --------------------------------

  this.drawsegments = function() {

    noFill();

    stroke("#3B2417");

     // hu,
     // 140,
     // random(140, 220)


    strokeWeight(4);


    line(
      this.x,
      this.y,
      this.tipx,
      this.tipy
    );

  };

}


// --------------------------------
// PROCESS ALL STRANDS
// --------------------------------

function processtendrils() {

  for (
    let i = 0;
    i < tendrils.length;
    i++
  ) {

    tendrils[i].move();

    tendrils[i].drawsegments();

  }

}


// --------------------------------
// DRAW
// --------------------------------

function draw() {

  processtendrils();

}


// --------------------------------
// CLICK TO SAVE
// --------------------------------

let lapse = 0;

// function mousePressed() {

//   if (millis() - lapse > 400) {

//     save(

//       "img_" +

//       month() + "-" +
//       day() + "_" +

//       hour() + "-" +
//       minute() + "-" +
//       second() +

//       ".jpg"

//     );

//     lapse = millis();

  // }

//}
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}