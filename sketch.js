const target_width = 400 * 2.75;
const target_height = 290 * 2.75;
const Nx = 46;
const Ny = 34;
const scaler = target_width / Nx;
const Nxy = Nx * Ny;
const abs_vector_0 = eigen_vector_0.map((x) => Math.abs(x));
const abs_vector_1 = eigen_vector_1.map((x) => Math.abs(x));
const abs_vector_2 = eigen_vector_2.map((x) => Math.abs(x));
const abs_vector_3 = eigen_vector_3.map((x) => Math.abs(x));

let current_abs_vector = abs_vector_0;
let current_vector = eigen_vector_0;
const max_val = Math.max(...current_abs_vector);
const min_val = Math.min(...current_abs_vector);
const val_scale = 255.0 / max_val;
const tol = min_val * 2e3;

let selection = 0;
const num_selection = 4;

let boxw = 20;
let baseh = 50;

let amp = 1;
let max_amp = 5e3;

let phasor = 0.0;
let delta = 0.0;

let mode = false;

let camera_control;

function setup() {
  p5.disableFriendlyErrors = true; // disables FES
  createCanvas(Nx * scaler, Ny * scaler, WEBGL);
  camera_control = createCamera();
  background(220);
  
  camera_control.camera(...[0, 2205.232152320519, 1255.6696485354448]);
  setCamera(camera_control);
  
  delta = PI / 120.0;
  // noStroke();

  // draw();
  // noLoop();
  console.log(Nx*Ny)
}

function draw() {
  
  
  background(200);
  orbitControl(1, 1, -0.2);
  draw_chladni();
  draw_boxes();
  
}

function draw_boxes() {
  phasor += delta;
  if (phasor > 1.0) phasor = 0.0;

  // amp = max_amp * sin(TWO_PI * phasor);

  amp = max_amp;

  push();
  translate((-Nx * scaler) / 2, (-Ny * scaler) / 2, 400);
  for (let x = -Nx / 2; x < Nx / 2; x++) {
    for (let y = -Ny / 2; y < Ny / 2; y++) {
      let cp = (x + Nx / 2) * Ny + (y + Ny / 2);
      let boxh = eigen_vector_0[cp] * amp;
      push();
      translate(boxw * x, boxw * y, boxh / 2);
      box(boxw, boxw, baseh);
      pop();
    }
  }
  pop();

  push();
  translate((Nx * scaler) / 2, (Ny * scaler) / 2,400);
  for (let x = -Nx / 2; x < Nx / 2; x++) {
    for (let y = -Ny / 2; y < Ny / 2; y++) {
      let cp = (x + Nx / 2) * Ny + (y + Ny / 2);
      let boxh = eigen_vector_1[cp] * amp;
      push();
      translate(boxw * x, boxw * y, boxh / 2);
      box(boxw, boxw, baseh);
      pop();
    }
  }
  pop();

  push();
  translate((-Nx * scaler) / 2, (Ny * scaler) / 2,400);
  for (let x = -Nx / 2; x < Nx / 2; x++) {
    for (let y = -Ny / 2; y < Ny / 2; y++) {
      let cp = (x + Nx / 2) * Ny + (y + Ny / 2);
      let boxh = eigen_vector_2[cp] * amp;
      push();
      translate(boxw * x, boxw * y, boxh / 2);
      box(boxw, boxw, baseh);
      pop();
    }
  }
  pop();

  push();
  translate((Nx * scaler) / 2, (-Ny * scaler) / 2,400);
  for (let x = -Nx / 2; x < Nx / 2; x++) {
    for (let y = -Ny / 2; y < Ny / 2; y++) {
      let cp = (x + Nx / 2) * Ny + (y + Ny / 2);
      let boxh = eigen_vector_3[cp] * amp;
      push();
      translate(boxw * x, boxw * y, boxh / 2);
      box(boxw, boxw, baseh);
      pop();
    }
  }
  pop();
}

function draw_chladni() {
  push();
  translate((-Nx * (scaler + 2)) / 2, (-Ny * scaler + 2) / 2);

  push();
  translate((-Nx * scaler) / 2, (-Ny * scaler) / 2, -400);
  noStroke();
  for (let p = 0; p < Nxy; p++) {
    let val = abs_vector_0[p];
    let shade = val > tol ? 0 : map(val, min_val, tol, 255, 0);
    fill(shade);
    let x = Math.floor(p / Ny);
    let y = p - x * Ny;
    rect(x * scaler, y * scaler, scaler, scaler);
  }
  pop();

  pop();

  push();
  translate((Nx * (scaler + 2)) / 2, (Ny * (scaler + 2)) / 2);

  push();
  translate((-Nx * scaler) / 2, (-Ny * scaler) / 2, -400);
  noStroke();
  for (let p = 0; p < Nxy; p++) {
    let val = abs_vector_1[p];
    let shade = val > tol ? 0 : map(val, min_val, tol, 255, 0);
    fill(shade);
    let x = Math.floor(p / Ny);
    let y = p - x * Ny;
    rect(x * scaler, y * scaler, scaler, scaler);
  }
  pop();

  pop();

  push();
  translate((-Nx * (scaler + 2)) / 2, (Ny * (scaler + 2)) / 2);

  push();
  translate((-Nx * scaler) / 2, (-Ny * scaler) / 2, -400);
  noStroke();
  for (let p = 0; p < Nxy; p++) {
    let val = abs_vector_2[p];
    let shade = val > tol ? 0 : map(val, min_val, tol, 255, 0);
    fill(shade);
    let x = Math.floor(p / Ny);
    let y = p - x * Ny;
    rect(x * scaler, y * scaler, scaler, scaler);
  }
  pop();

  pop();

  push();
  translate((Nx * (scaler + 2)) / 2, (-Ny * (scaler)) / 2);

  push();
  translate((-Nx * scaler) / 2, (-Ny * scaler) / 2, -400);
  noStroke();
  for (let p = 0; p < Nxy; p++) {
    let val = abs_vector_3[p];
    let shade = val > tol ? 0 : map(val, min_val, tol, 255, 0);
    fill(shade);
    let x = Math.floor(p / Ny);
    let y = p - x * Ny;
    rect(x * scaler, y * scaler, scaler, scaler);
  }

  pop();

  pop();
}

function keyPressed() {
  if (keyCode === RIGHT_ARROW) {
    if (selection < num_selection) {
      selection++;
      draw();
    } else {
      selection = num_selection - 1;
    }
  } else if (keyCode === LEFT_ARROW) {
    if (selection > 0) {
      selection--;
      draw();
    } else {
      selection = 0;
    }
  } else if (keyCode === UP_ARROW) {
    mode = !mode;
    console.log(mode);
  } else if (keyCode === DOWN_ARROW) {
    console.log([camera_control.eyeX, camera_control.eyeY, camera_control.eyeZ]);
  }
  switch (selection) {
    case 0:
      current_abs_vector = abs_vector_0;
      current_vector = eigen_vector_0;
      break;
    case 1:
      current_abs_vector = abs_vector_1;
      current_vector = eigen_vector_1;
      break;
    case 2:
      current_abs_vector = abs_vector_2;
      current_vector = eigen_vector_2;
      break;
    case 3:
      current_abs_vector = abs_vector_3;
      current_vector = eigen_vector_3;
      break;
  }
  draw();
}
