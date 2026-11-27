/*
 * Title: Project 3 Line by Line
 * Author: Rebecca Sheng
 * Date:  SP 2026
 * Simple Description: This code takes in an image and detect the edges of the image. Then 50% of the detected edge will be displayed.
 * four points are selected to generate stairs toward another point. 50 points are selected to also generate lines of various length and transparency.
 * Instructions: Press the "Save Image" button below the image to save current image. Press "Generate new image" to generate a new image.
 */
let source;
let destination;
let threshold = 127;
let blurSize = 10;
let lowThreshold = 100; //(0, 255)
let highThreshold = 50;
let result;
let w;
let h;
let nonzero_coords = [];
let keep_coords = [];
let coord_num = 100;
let filtered_img;
let picked_coords;
let sorted_coords_x;
let sorted_coords_y;
let random_coords = [];
let direction_vec;
let vec_heading;
let stair_num;
let vector_sign_x;
let vector_sign_y;
let line_num = 50;
let line_total_num = 20;
let noise_end = [];
let line_alphas = [];
let noise_start = [];
let save_count = 1;

function preload() {
  source = loadImage("./assets/pattern2.png");
}

function setup() {
  createCanvas(source.width, source.height);

  destination = createImage(source.width, source.height);
  pixelDensity(1);
  //scaleCanvas(0.25);
  source.loadPixels();
  destination.loadPixels();
  w = source.width;
  h = source.height;
  let buffer = new jsfeat.matrix_t(w, h, jsfeat.U8C1_t);

  //image(abstract1, 0, 0)
  jsfeat.imgproc.grayscale(source.pixels, w, h, buffer);
  jsfeat.imgproc.gaussian_blur(buffer, buffer, blurSize, 0);
  jsfeat.imgproc.canny(buffer, buffer, lowThreshold, highThreshold);
  result = jsfeatToP5(buffer, result);
  let nonzero_num = nonzero_coords.length;
  let shuffled_coords = shuffle(nonzero_coords);
  picked_coords = shuffled_coords.slice(0, coord_num);

  sorted_coords_x = picked_coords.toSorted((a, b) => a[0] - b[0]); // Sort by x coord
  print(sorted_coords_x[0]);
  sorted_coords_y = picked_coords.toSorted((a, b) => a[1] - b[1]); // Sort by x coord
  random_coords.push(sorted_coords_x[0]);
  random_coords.push(sorted_coords_y[0]);
  random_coords.push(sorted_coords_x[coord_num - 1]);
  random_coords.push(sorted_coords_y[coord_num - 1]);
  // for(let i = 0; i < 4; i ++){
  //   print(random_coords[i])
  // }
  picked_coords = shuffled_coords.slice(0, coord_num);
  for (let j = 0; j < line_total_num; j++) {
    noise_end[j] = [];
    line_alphas[j] = [];
    noise_start[j] = [];
    let start_x = picked_coords[j][0] - w / 2;
    let start_y = picked_coords[j][1] - h / 2;
    for (let i = 0; i < line_num; i++) {
      let noise_end_y = random(300, 1500) + start_y;
      let noise_end_x = random(-10, 10) + start_x;
      noise_start[j][i] = [start_x, start_y];
      noise_end[j][i] = [noise_end_x, noise_end_y];
      line_alphas[j][i] = random(0, 255);
    }
  }
  save_button = createButton("Save Image");
  save_button.position(width / 2 - 200, height);
  save_button.style("width", "200px");
  save_button.style("height", "100px");
  save_button.mousePressed(saveDrawing);

  reset_button = createButton("Generate new image");
  reset_button.position(width / 2 + 200, height);
  reset_button.style("width", "200px");
  reset_button.style("height", "100px");
  reset_button.mousePressed(generateDrawing);
}

function draw() {
  background(0);
  translate(w / 2, h / 2);
  push();
  for (let i = 0; i < coord_num; i++) {
    strokeWeight(10);
    stroke(255);
    fill(255);
    point(picked_coords[i][0] - w / 2, picked_coords[i][1] - h / 2);
  }
  pop();

  for (let j = 0; j < line_total_num; j++) {
    for (let i = 0; i < line_num; i++) {
      push();
      stroke(255, line_alphas[j][i]);
      line(
        // stair_start1.x - i/2 + j * 30,
        // stair_start1.y + j * 40 + 10,
        noise_start[j][i][0],
        noise_start[j][i][1],
        noise_end[j][i][0],
        noise_end[j][i][1]
      );
      pop();
    }
  }

  for (let i = 0; i < 4; i++) {
    push();
    //rotate(60)
    if (i != 3) {
      direction_vec = createVector(
        random_coords[i][0] - random_coords[i + 1][0],
        random_coords[i][1] - random_coords[i + 1][1]
      );
      vec_heading = direction_vec.heading();
      push();
      //rotate(vec_heading)
      stair_num = floor(
        abs(random_coords[i][0] - random_coords[i + 1][0]) / 90
      );
      vector_sign_x = Math.sign(random_coords[i][0] - random_coords[i + 1][0]);
      vector_sign_y = Math.sign(random_coords[i][1] - random_coords[i + 1][1]);
      //print(stair_num)

      for (let j = 0; j < stair_num; j++) {
        push();
        single_stair([
          random_coords[i][0] - w / 2 - vector_sign_x * j * 90,
          random_coords[i][1] - h / 2 - vector_sign_y * j * 80,
        ]);
        pop();
      }
      pop();
    } else {
      direction_vec = createVector(
        random_coords[i][0] - random_coords[0][0],
        random_coords[i][1] - random_coords[0][1]
      );
      vec_heading = direction_vec.heading();
      stair_num = floor(abs(random_coords[i][0] - random_coords[0][0]) / 100);
      vector_sign_x = Math.sign(random_coords[i][0] - random_coords[0][0]);
      vector_sign_y = Math.sign(random_coords[i][1] - random_coords[0][1]);
      push();
      //rotate(vec_heading)
      for (let j = 0; j < stair_num; j++) {
        push();
        single_stair([
          random_coords[i][0] - w / 2 - vector_sign_x * j * 90,
          random_coords[i][1] - h / 2 - vector_sign_y * j * 80,
        ]);
        pop();
      }
      pop();
    }
    pop();
  }
}

function single_stair(start) {
  translate(start[0], start[1]);
  push();
  fill(255);
  noStroke();
  quad(-100, -8, 0, 10, 0, 80, -100, 50);
  pop();

  push();
  fill(100);
  noStroke();
  quad(0, 10, 200, -10, 200, 55, 0, 80);
  pop();
  push();
  noStroke();
  fill(180);
  quad(-100, -8, 0, 10, 200, -10, 80, -22);
  pop();
}

function jsfeatToP5(src, dst) {
  if (!dst || dst.width != src.cols || dst.height != src.rows) {
    dst = createImage(src.cols, src.rows);
  }
  var n = src.data.length;
  dst.loadPixels();
  var srcData = src.data;
  var dstData = dst.pixels;
  for (var i = 0, j = 0; i < n; i++) {
    var cur = srcData[i];
    dstData[j++] = cur;
    dstData[j++] = cur;
    dstData[j++] = cur;
    dstData[j++] = 255;
    if (cur != 0) {
      //print('row num: ' + i%src.rows + ' col num: ' + floor(i/src.rows))
      nonzero_coords.push([i % src.rows, floor(i / src.rows)]);
    }
  }
  dst.updatePixels();
  return dst;
}
function scaleCanvas(displayScale) {
  //displayScale is a value between 0 and 1.
  //The following generates CSS to display your canvas at a smaller scale.
  canvas.style.setProperty("transform", "scale(" + displayScale + ")");
  canvas.style.setProperty("transform-origin", "left top");
}

function saveDrawing() {
  let file_name = "abstract_stair" + save_count;
  saveCanvas(file_name, "png");
  save_count = save_count + 1;
}

function generateDrawing() {
  //
  noLoop();
  clear();
  random_coords = [];
  setup();

  loop();
}
