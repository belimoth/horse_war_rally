var act = {
	stand       : { row : 0, frame : [ 0 ]          },
	walk        : { row : 0, frame : [ 1, 2, 1, 2 ] },
	run         : { row : 0, frame : [ 3, 1, 3, 1 ] },
	jump        : { row : 0, frame : [ 5 ]          },
	roll        : { row : 0, frame : [ 6 ]          },
	block       : { row : 0, frame : [ 7 ]          },
	punch_stand : { row : 1, frame : [ 0, 1, 2 ]    },
	punch_walk  : { row : 1, frame : [ 0, 1, 10 ]   },
	punch_combo : { row : 1, frame : [ 3, 4, 5 ]    },
	ready       : { row : 2, frame : [ 0 ]          },
	swing_stand : { row : 2, frame : [ 0, 1, -6 ]   },
	swing_walk  : { row : 2, frame : [ 0, 1, 2 ]    },
	carry       : { row : 2, frame : [ 3 ]          },
	throw       : { row : 2, frame : [ 3, 4, 2 ]    },
	kick_stand  : { row : 3, frame : [ 0, 1, 2 ]    },
	kick_combo  : { row : 3, frame : [ 3, 4 ]       },
	kick_jump   : { row : 3, frame : [ 5 ]          },
	hurt_back   : { row : 4, frame : [ 0, 1 ]       },
	hurt_front  : { row : 4, frame : [ 2, 1 ]       },
	yeet_back   : { row : 4, frame : [ 4 ]          },
	yeet_front  : { row : 4, frame : [ 3 ]          },
};

function image_load( path ) {
	image = new Image();
	image.src = path;
	return image;
}

var data = {};

data.image = {
	picnic : null,
	hero   : null,
	bg     : null,
	fg     : null,
	title  : [],
};

data.image.picnic = document.getElementById( "picnic" );

data.image.apc         = image_load( "data/image/car/apc/apc_60.png" );
data.image.jeep        = image_load( "data/image/car/jeep/jeep_60.png" );
data.image.tank_body   = image_load( "data/image/car/tank_body/tank_body_60.png" );
data.image.tank_turret = image_load( "data/image/car/tank_turret/tank_turret_60.png" );
data.image.lion_body   = image_load( "data/image/car/double_barrel_tank_all/db_body_60.png" );
data.image.lion_turret = image_load( "data/image/car/double_barrel_tank_all/db_turret_60.png" );
data.image.mega_body   = image_load( "data/image/car/mega_tank_all/mega_tank_body_60.png" );
data.image.mega_turret = image_load( "data/image/car/mega_tank_all/mega_tank_turret_60.png" );
data.image.mlrs_body   = image_load( "data/image/car/rocket_tank_body/rocket_tank_body_60.png" );
data.image.mlrs_turret = image_load( "data/image/car/rocket_tank_turret/rocket_tank_turret_60.png" );

data.image.mlrs_body.count = 64;
data.image.mlrs_turret.count = 64;

data.image.tank_turret.z = -12;
data.image.lion_turret.z = -8;
data.image.mega_turret.z = -16;

var car = {};

car.apc  = {};
car.jeep = {};
car.tank = {};
car.lion = {};
car.mega = {};
car.mlrs = {};

car.apc.image         = data.image.apc;
car.jeep.image        = data.image.jeep;
car.tank.image        = data.image.tank_body;
car.tank.image_turret = data.image.tank_turret;
car.lion.image        = data.image.lion_body;
car.lion.image_turret = data.image.lion_turret;
car.mega.image        = data.image.mega_body;
car.mega.image_turret = data.image.mega_turret;
car.mlrs.image        = data.image.mlrs_body;
car.mlrs.image_turret = data.image.mlrs_turret;

car.apc.angle  = 90;
car.lion.angle = 90;
car.mega.angle = 90;
car.mlrs.angle = 90;

car.all = [ car.apc, car.jeep, car.tank, car.lion, car.mega, car.mlrs ];

var actor = [
	{ time : 0, x : 64 *  1 - 24	, y: 60, car : car.apc  },
	{ time : 0, x : 64 *  2 - 24	, y: 60, car : car.jeep },
	{ time : 0, x : 64 *  3 - 24	, y: 60, car : car.tank },
	{ time : 0, x : 64 *  4 - 24	, y: 60, car : car.lion },
	{ time : 0, x : 64 *  5 - 24	, y: 60, car : car.mega },
	{ time : 0, x : 64 *  6 - 24	, y: 60, car : car.mlrs },
];


// data.image.bg  = image_load( "data/image/bg.png"   );
// data.image.fg  = image_load( "data/image/fg.png"   );
// data.image.title  = [];
// for ( var i = 0; i < 9; i++ ) data.image.title[i] = document.getElementById( "title_" + i );
// data.music = [];
// music[ 0] = new Audio( "data/audio/music/redwall_action.wav" );
// for ( var i = 0; i < data.music.length; i++ ) data.music[i].loop = true;
