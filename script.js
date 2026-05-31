let particles = []; // массив с частицами

let xPos = 0; // положение дислокации

let speed = 2.5; // скорость движения дислокации

let streessSlider;

function setup() {
  createCanvas(900, 500);

  // частицы
  particles.push({ x: 350, y: 180 });
  particles.push({ x: 350, y: 320 });
  particles.push({ x: 550, y: 180 });
  particles.push({ x: 550, y: 320 });
  
  //ползунок 
  stressSlider = createSlider(0, 100, 30);
  stressSlider.position(20, 410);
  stressSlider.size(200);
}

function draw() {
  background(250);

  let stress = stressSlider.value();
  
  fill (0, 0, 255);
  stroke(255);
  textSize(48);
  text("Механизм Орована", 50, 50);

  textSize(18);
  text ("t =" + stress + "МПа", 20, 375);
  
  textSize(18);
  text ("Критическое напряжение", 20,395);
  
   
  // частицы
  drawParticles();

  // дислокация
  drawDislocation(stress);

  // движение дислокации
  xPos += speed;

    if (xPos > width + 50) {
    xPos = 20;
  }
}


function drawParticles() {
  for (let i = 0; i < particles.length; i++) {
    let p = particles[i];

    fill(180);
    stroke(0);
    ellipse(p.x, p.y, 40, 40);

    fill(120);
    ellipse(p.x, p.y, 20, 20);
  }
}

function drawDislocation(stress) {
  noFill();
  stroke(0);
  strokeWeight(4);

  beginShape();

  let y1 = 100;
  let y2 = 400;
  for (let y = y1; y <= y2; y += 10) {

    let x = xPos;

    // проверяем близость к частицам
    for (let i = 0; i < particles.length; i++) {
      let p = particles[i];

      let d = dist(xPos, y, p.x, p.y);

      // изгибаем линию
      if (d < 50) {
        let bend = map(stress, 0, 140, 0, 100);
        x = xPos - map( d, 0, 50, bend, 0);
      }
    }

    vertex(x, y);
  }

  endShape();

  // петли после прохождения
  for (let i = 0; i < particles.length; i++) {
    let p = particles[i];

    if (xPos > p.x + 40 && stress > 60) {
      noFill();
      stroke(0);
      ellipse(p.x, p.y, 60, 60);
    }
  }
}
