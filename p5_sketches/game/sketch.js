/*
 * Title: Final Project Bitmap Game
 * Author: Rebecca Sheng
 * Date:  SP 2026
 * Simple Description: This code is a simple interactive game. User would roleplay
 * as a warrior trying to defeat enemies. There are two regular ending and a secret 
 * ending. The secret ending can be obtained after replaying the game several times.
 * Instructions: Player has two attack options.Sp attack has a cooldown of one turn. 
 * Regular attack can be used each turn. The goal is to defeat the enemies and reach
 * the end before your health becomes 0. 
 */

let character;
let font;
let fade = 255;
let current_frame = 0;
let text_stay = 0;
let prev_frame = 0;
let level_state = 0; //0: title, 1: first level, 2: transition, 3: boss level
let button_start;
let button_attack;
let button_ending1;
let button_ending2;

let healthbar_w = 350;
let healthbar_h = 10;
let player_healthbar_w = 200;
let player_healthbar_h = 10;

let snake_max_health = 200;
let tentacle_max_health = 200;
let dragon_max_health = 500;
let player_max_health = 200;

let player_attack = 50;
let player_spattack = 75;
let snake_attack = 10;
let dragon_attack = 30;
let tentacle_attack = 15;
let snake_boss_name = "Deadline";
let tentacle_boss_name = "Peer Pressure";
let dragon_boss_name = "The Dragon \nEconomy";

let s;
let d;
let t;
let enemy_attacked = 0;
let pc_attacked = 0;

let turn = 0; // 0 is player turn. 1 is enemy turn
let attack_start = 0;
let transition_start = 0;
let choice_start = 0;
let ending1_start = 0;
let ending2_start = 0;
let intro_start = 0;
let mage_death;
let mage_death_time = 0;
let archer_death;
let archer_death_time = 0;
let attack_counter = 0;
let sp_cooldown = 0;

let replay_time = 1;
let with_crystal = 0;

let crystal_time = 0;
let bill;
let degree;

function preload() {
  font = loadFont("/assets/PixelifySans.ttf");
  character = loadImage("/assets/main_Idle.gif");
  snake = loadImage("/assets/snake.png");
  dragon = loadImage("/assets/boss_front.png");
  dragon_side = loadImage("/assets/boss_side.png");
  tentacle = loadImage("/assets/tentacle.png");
  character_run = loadImage("/assets/Run.gif");
  character_death = loadImage("/assets/Death.gif");
  hands = loadImage("/assets/hands_small.png");
  claws = loadImage("/assets/claws_pixel.png");
  crystal = loadImage("/assets/blue_crystal.png");
  house = loadImage("/assets/house.png");
  mage = loadImage("/assets/mage_Idle.gif");
  mage_death = loadImage("/assets/Dying.gif");
  archer = loadImage("/assets/Archer_arrow.gif");
  archer_death = loadImage("/assets/Archer_death.gif");
  bill = loadImage("/assets/single_dollar.png");
  degree = loadImage("/assets/University_PhD.png");
}

function setup() {
  let cnv = createCanvas(400, 400);
  let x = (windowWidth - width) / 2;
  let y = (windowHeight - height) / 2;
  cnv.position(x, y);
  background(255, 0, 200);
  s = new Enemy(120, 100, 150, 150, snake, snake_boss_name, snake_max_health);
  d = new Enemy(50, 80, 300, 200, dragon, dragon_boss_name, dragon_max_health);
  t = new Enemy(
    120,
    100,
    150,
    150,
    tentacle,
    tentacle_boss_name,
    tentacle_max_health
  );
  p = new PC(
    100,
    200,
    character.width * 2,
    character.height,
    character,
    "Player",
    player_max_health,
    player_attack
  );
  button_start = createButton("Start Game");
  button_start.position(x + 150, y + 220);
  button_start.style("width", "100px");
  button_start.style("height", "25px");

  button_attack = createButton("Attack");
  button_attack.position(x + 50, y + 220);
  button_attack.style("width", "100px");
  button_attack.style("height", "30px");
  button_attack.hide();

  button_spattack = createButton("Super attack");
  button_spattack.position(x + 250, y + 220);
  button_spattack.style("width", "100px");
  button_spattack.style("height", "30px");
  button_spattack.hide();

  button_ending1 = createButton("Take \nthe treasure");
  button_ending1.position(x + 50, y + 220);
  button_ending1.style("width", "100px");
  button_ending1.style("height", "40px");
  button_ending1.hide();

  button_ending2 = createButton("Choose death");
  button_ending2.position(x + 250, y + 220);
  button_ending2.style("width", "100px");
  button_ending2.style("height", "40px");
  button_ending2.hide();

  button_replay = createButton("Try again");
  button_replay.position(x + 150, y + 350);
  button_replay.style("width", "100px");
  button_replay.style("height", "40px");
  button_replay.hide();
}

function draw() {
  background(50);
  if (level_state == 0) {
    //Display title page
    if (frameCount - prev_frame > 60) {
      if (text_stay < 60) {
        fade = 255;
        text_stay += 1;
      } else {
        prev_frame = frameCount;
        text_stay = 0;
      }
    } else {
      fade = 0;
    }
    textFont(font);
    push();
    textSize(50);
    textAlign(CENTER);
    fill(255, fade);
    text("Kill the Dragon", 200, 150);
    pop();
    image(character, 150, 250);
    character.resize(120, 0);
    button_start.show();
    button_start.mousePressed(load_level);
  } else if (level_state == 8) {
    //Intro
    if (frameCount - intro_start < 480) {
      textSize(20);
      textAlign(CENTER);
      fill(255);
      text(
        "A fiersome dragon \nhas been terrorizing your village.\nYour families and friends were lost \nunder the dragon's claw.\n You and your friend decided to \nhunt the dragon and save the village.\n",
        200,
        100
      );
      text("Press any key to skip", 200, 350);

      push();
      if (with_crystal == 0) {
        image(mage, 100, 250);
        mage.resize(60, 0);
        image(archer, 180, 200);
        archer.resize(120, 0);
      }
      image(character, 100, 180);
      character.resize(200, 0);

      pop();
    } else {
      if (with_crystal == 1) {
        level_state = 9;
        crystal_time = frameCount;
      } else {
        level_state = 1;
      }
    }
  } else if (level_state == 9) {
    if (frameCount - crystal_time <= 120) {
      textSize(20);
      textAlign(CENTER);
      fill(255);
      text(
        "Our friend\nTake this crystal\nMay our memory guide your victory",
        200,
        100
      );
      image(crystal, 100, 180);
      crystal.resize(200, 0);
    } else {
      level_state = 1;
    }
  } else if (level_state == 1) {
    //Load level
    s.display();
    p.display();
    s.display_lines("\"Your two essays are due tomorrow.\"")
    if (turn == 0) {
      button_attack.show();
      if (sp_cooldown == 0) {
        button_spattack.show();
      } else {
        button_spattack.hide();
      }
      button_attack.mousePressed(attack_enemy);
      button_spattack.mousePressed(spattack_enemy);
    } else {
      if (s.current_health > 0) {
        button_attack.hide();
        button_spattack.hide();
        if (attack_counter >= 4) {
          mage = mage_death;
          if (mage.getCurrentFrame() === mage.numFrames() - 1) {
            mage.pause();
          }
        }
        if (pc_attacked && frameCount - attack_start > 30) {
          p.update(snake_attack);
        }
        if (frameCount - attack_start > 60) {
          turn = 0;
        }
      } else {
        transition_start = frameCount;
        turn = 0;
        level_state = 10;
      }
    }
  } else if (level_state == 10) {
    t.display();
    p.display();
    textAlign(CENTER)
    fill('red')
    textFont(font)
    textSize(15)
    text("\"Your friends already \nhave a job \nand two kids.\"", 300, 100)
    if (turn == 0) {
      button_attack.show();
      if (sp_cooldown == 0) {
        button_spattack.show();
      } else {
        button_spattack.hide();
      }
      button_attack.mousePressed(t_attack_enemy);
      button_spattack.mousePressed(t_spattack_enemy);
    } else {
      if (t.current_health > 0) {
        button_attack.hide();
        button_spattack.hide();
        if (attack_counter >= 4) {
          mage = mage_death;
          if (mage.getCurrentFrame() === mage.numFrames() - 1) {
            mage.pause();
          }
        }
        if (pc_attacked && frameCount - attack_start > 30) {
          p.update(tentacle_attack);
        }
        if (frameCount - attack_start > 60) {
          turn = 0;
        }
      } else {
        transition_start = frameCount;
        turn = 0;
        level_state = 2;
      }
    }
  } else if (level_state == 2) {
    button_attack.hide();
    button_spattack.hide();
    textSize(50);
    textAlign(CENTER);
    fill("white");
    text("Boss Level", 200, 200);
    if (frameCount - transition_start > 120) {
      level_state = 3;
    }
  } else if (level_state == 3) {
    //Boss level
    d.display();
    p.display();
    textAlign(CENTER)
    fill('red')
    textFont(font)
    textSize(15)
    text("\"You will never \nbuy a house \nin this economy.\"", 100, 160)
    if (turn == 0) {
      button_attack.show();
      if (sp_cooldown == 0) {
        button_spattack.show();
      } else {
        button_spattack.hide();
      }
      button_attack.mousePressed(d_attack_enemy);
      button_spattack.mousePressed(d_spattack_enemy);
    } else {
      if (p.current_health > dragon_attack) {
        button_attack.hide();
        button_spattack.hide();
        if (attack_counter >= 4) {
          mage = mage_death;
          if (mage.getCurrentFrame() === mage.numFrames() - 1) {
            mage.pause();
          }
        }
        if (attack_counter >= 6) {
          archer = archer_death;
          if (archer.getCurrentFrame() === archer.numFrames() - 1) {
            archer.pause();
          }
        }
        if (pc_attacked && frameCount - attack_start > 30) {
          p.update(dragon_attack);
        }
        if (frameCount - attack_start > 60) {
          turn = 0;
        }
      } else if (with_crystal == 0) {
        choice_start = frameCount;
        level_state = 4;
      } else if (with_crystal == 1) {
        secret_start = frameCount;
        level_state = 7;
      }
    }
  } else if (level_state == 4) {
    button_attack.hide();
    button_spattack.hide();
    d.display_side(dragon_side);
    if (frameCount - choice_start < 240) {
      textSize(20);
      textAlign(CENTER);
      fill("white");
      text("We can make a deal human", 200, 300);
    } else if (frameCount - choice_start < 480) {
      textSize(20);
      textAlign(CENTER);
      fill("white");
      text("You can take my treasure \nand walk away.", 200, 300);
    } else if (frameCount - choice_start < 720) {
      textSize(20);
      textAlign(CENTER);
      fill("white");
      text("Or you can die.", 200, 300);
    } else {
      background(50);
      textSize(20);
      textAlign(CENTER);
      fill("white");
      text("Now choose.", 200, 300);
      p.display_character();
      button_ending1.show();
      button_ending2.show();
      button_ending1.mousePressed(ending1);
      button_ending2.mousePressed(ending2);
    }
  } else if (level_state == 5) {
    button_ending1.hide();
    button_ending2.hide();
    //Load ending1
    if (frameCount - ending1_start < 240) {
      textSize(20);
      textAlign(CENTER);
      fill("white");
      text("You run to the treasure.", 200, 300);
      p.display_run(character_run);
      image(bill, 225, 40);
      image(bill, 225, 45);
      image(bill, 225, 50);
      image(bill, 225, 55);
      bill.resize(100, 0);
      image(degree, 175, 100);
      degree.resize(200, 0);
    } else if (frameCount - ending1_start < 480) {
      textSize(20);
      textAlign(CENTER);
      fill("white");
      text("There is a strange feeling.", 200, 300);
      image(hands, 100, 50);
    } else if (frameCount - ending1_start < 720) {
      textSize(20);
      textAlign(CENTER);
      fill("white");
      text("All you can think about is the treasure", 200, 300);
      image(claws, 100, 50);
      claws.resize(200, 0);
    } else {
      textSize(20);
      textAlign(CENTER);
      fill("white");
      text("A dragon is born anew", 200, 300);
      text("Ending 1/3", 200, 350);
      image(claws, 100, 50);
      claws.resize(200, 0);
      button_replay.show();
      button_replay.mousePressed(restart);
    }
  } else if (level_state == 6) {
    button_ending1.hide();
    button_ending2.hide();
    //Load ending1
    if (frameCount - ending2_start < 240) {
      textSize(20);
      textAlign(CENTER);
      fill("white");
      text("You chose a lonely death.", 200, 300);
      p.display_death(character_death);
    } else if (frameCount - ending2_start < 480) {
      textSize(20);
      textAlign(CENTER);
      fill("white");
      text("Another human killed by the dragon", 200, 300);
    } else {
      textSize(20);
      textAlign(CENTER);
      fill("white");
      text("But is this the end?", 200, 200);
      text("Ending 2/3", 200, 300);
      button_replay.show();
      button_replay.mousePressed(restart);
    }
  } else if (level_state == 7) {
    if (frameCount - secret_start < 240) {
      textSize(20);
      textAlign(CENTER);
      fill("white");
      text("You raised the crystal", 200, 300);
      image(crystal, 150, 150);
      crystal.resize(100, 0);
    } else if (frameCount - secret_start < 480) {
      textSize(20);
      textAlign(CENTER);
      fill("white");
      text("The dragon roars", 200, 300);
      d.display_side(dragon_side);
    } else if (frameCount - secret_start < 720) {
      textSize(20);
      textAlign(CENTER);
      fill("white");
      text("What is that thing!", 200, 300);
      d.display_side(dragon_side);
    } else if (frameCount - secret_start < 960) {
      textSize(20);
      textAlign(CENTER);
      fill("white");
      text("In a blinding white light", 200, 300);
      push();
      fill(255);
      noStroke();
      rect(50, 50, 300, 200);
      pop();
    } else if (frameCount - secret_start < 1200) {
      textSize(20);
      textAlign(CENTER);
      fill("white");
      text("The dragon dissapeared", 200, 300);
    } else if (frameCount - secret_start < 1440) {
      textSize(20);
      textAlign(CENTER);
      fill("white");
      text("You are celebrated as \nthe dragon slayer", 200, 300);
      p.display_character();
    } else if (frameCount - secret_start < 1680) {
      textSize(20);
      textAlign(CENTER);
      fill("white");
      text("Yet you stayed in your village", 200, 300);
      image(house, 100, 100);
      house.resize(150, 0);
    } else if (frameCount - secret_start < 1920) {
      textSize(20);
      textAlign(CENTER);
      fill("white");
      text("Unable to forget your friends \nwho died in the fight", 200, 300);
      image(house, 100, 100);
      house.resize(150, 0);
    } else if (frameCount - secret_start < 2160) {
      textSize(20);
      textAlign(CENTER);
      fill("white");
      text("Your only friend is alcohol now", 200, 300);
      image(house, 100, 100);
      house.resize(150, 0);
    } else if (frameCount - secret_start < 2400) {
      textSize(20);
      textAlign(CENTER);
      fill("white");
      text("Until the day you joined your friends", 200, 300);
      image(house, 100, 100);
      house.resize(150, 0);
    } else {
      textSize(20);
      textAlign(CENTER);
      fill("white");
      text("The end", 200, 300);
      text("Ending 3/3", 200, 350);
      image(house, 100, 100);
      house.resize(150, 0);
      replay = 1;
      button_replay.show();
      button_replay.mousePressed(restart);
    }
  }
}
function keyPressed() {
  if (key === 's') {
    //saveGif('mySketch', 3);
      saveFrames('frame' + frameCount, 'png', 1, 5);
  }
  else if (level_state == 8) {
    if (with_crystal == 1) {
      level_state = 9;
      crystal_time = frameCount;
    } else {
      level_state = 1;
    }
  }
  
}

function ending1() {
  level_state = 5;
  ending1_start = frameCount;
}

function ending2() {
  level_state = 6;
  ending2_start = frameCount;
}

function restart() {
  level_state = 0;
  attack_counter = 0;
  if (replay_time == 3) {
    with_crystal = 1;
    replay_time += 1;
  } else if (replay_time >= 4) {
    replay_time = 1;
    with_crystal = 0;
  }
  sp_cooldown = 0;
  replay_time += 1
  mage = loadImage("/assets/mage_Idle.gif");
  archer = loadImage("/assets/Archer_arrow.gif");
  button_replay.hide();
  p.current_health = player_max_health;
  d.current_health = dragon_max_health;
  s.current_health = snake_max_health;
  t.current_health = tentacle_max_health;
}

function attack_enemy() {
  s.update(player_attack);
  turn = 1;
  attack_counter = attack_counter + 1;
  if (sp_cooldown == 1) {
    sp_cooldown = 0;
    button_spattack.show();
  }

  attack_start = frameCount;
  pc_attacked = 1;
}
function spattack_enemy() {
  s.update(player_spattack);
  turn = 1;
  attack_counter = attack_counter + 1;
  attack_start = frameCount;
  pc_attacked = 1;
  sp_cooldown = 1;
  button_spattack.hide();
}

function t_attack_enemy() {
  t.update(player_attack);
  turn = 1;
  attack_counter = attack_counter + 1;
  if (sp_cooldown == 1) {
    sp_cooldown = 0;
    button_spattack.show();
  }

  attack_start = frameCount;
  pc_attacked = 1;
}
function t_spattack_enemy() {
  t.update(player_spattack);
  turn = 1;
  attack_counter = attack_counter + 1;
  attack_start = frameCount;
  pc_attacked = 1;
  sp_cooldown = 1;
  button_spattack.hide();
}

function d_attack_enemy() {
  d.update(player_attack);
  attack_counter = attack_counter + 1;
  if (attack_counter == 4) {
    mage_death_time = frameCount;
  }
  if (sp_cooldown == 1) {
    sp_cooldown = 0;
    button_spattack.show();
  }
  if (attack_counter == 5) {
    archer_death_time = frameCount;
  }
  turn = 1;
  attack_start = frameCount;
  pc_attacked = 1;
}
function d_spattack_enemy() {
  d.update(player_spattack);
  turn = 1;
  attack_counter = attack_counter + 1;
  if (attack_counter == 4) {
    mage_death_time = frameCount;
    attack_counter += 1;
  }
  if (attack_counter == 5) {
    archer_death_time = frameCount;
    attack_counter += 1;
  }
  attack_start = frameCount;
  pc_attacked = 1;
  sp_cooldown = 1;
  button_spattack.hide();
}

function load_level() {
  level_state = 8;
  intro_start = frameCount;
  button_start.hide();
  if (replay_time >= 3) {
    with_crystal = 1;
    replay_time = 1;
  } else {
    with_crystal = 0;
  }
}

class PC {
  constructor(x, y, w, h, player_image, player_name, total_health, attack) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.player_image = player_image;
    this.player_name = player_name;
    this.total_health = total_health;
    this.current_health = total_health;
    this.attack = attack;
  }
  display() {
    //Show character image, health number, and player name
    textSize(20);
    textAlign(CENTER);
    fill(255);
    text(this.player_name, width / 2, this.y + 50);
    textFont(font);
    image(this.player_image, this.x, this.y);
    this.player_image.resize(this.w, 0);
    if (with_crystal == 0) {
      image(mage, 120, 300);
      mage.resize(60, 0);
      image(archer, 200, 250);
      archer.resize(120, 0);
    }
    this.display_healthbar();
  }
  display_character() {
    image(this.player_image, this.x, 0);
    this.player_image.resize(this.w, 0);
  }
  display_run(run_image) {
    push();
    image(run_image, this.x - 125, 0);
    run_image.resize(this.w, 0);
    pop();
  }
  display_death(death_image) {
    push();
    image(death_image, this.x, 0);
    death_image.resize(this.w, 0);
    if (death_image.getCurrentFrame() === death_image.numFrames() - 1) {
      death_image.pause();
    }
    pop();
  }
  display_healthbar() {
    fill("green");
    noStroke();
    rect(
      width / 2 - player_healthbar_w / 2,
      this.y + 60,
      map(this.current_health, 0, this.total_health, 0, player_healthbar_w),
      player_healthbar_h
    );
  }
  update(received_attack) {
    this.current_health = this.current_health - received_attack;
    this.display();
    pc_attacked = 0;
  }
}

class Enemy {
  constructor(x, y, w, h, img_name, enemy_name, total_health) {
    this.x = x; //display location
    this.y = y;
    this.w = w; //image size
    this.h = h;
    this.img_name = img_name;
    this.enemy_name = enemy_name;
    this.total_health = total_health;
    this.current_health = total_health;
  }

  display() {
    image(this.img_name, this.x, this.y);
    this.img_name.resize(this.w, 0);
    textFont(font);
    textSize(50);
    textAlign(CENTER);
    fill("white");
    text(this.enemy_name, width / 2 - 10, this.y - 40);
    this.display_healthbar();
  }

  display_healthbar() {
    fill("red");
    noStroke();
    rect(
      25,
      this.y - 30,
      map(this.current_health, 0, this.total_health, 0, healthbar_w),
      healthbar_h
    );
  }
  display_side(side_image_name) {
    image(side_image_name, 0, 50);
    side_image_name.resize(400, 0);
  }
  
  display_lines(message){
    fill('red')
    textFont(font)
    textSize(20)
    textAlign(CENTER)
    text(message, 200, this.y-5)
    
  }

  update(received_attack) {
    this.current_health = this.current_health - received_attack;
    this.display(); 
    enemy_attacked = 0;
    pc_attacked = 0;
  }
}
