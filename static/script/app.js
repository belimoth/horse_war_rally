var app = {
	ready : false,

	time : 0,

	menu : 0,

	device : {size : { x : 0, y : 0 }, },

	display : {
		size : { x : 480, y : 370 },
		scale : 4
	},

	canvas : {
		 display : null,
		 render  : null,
	},

	context : {
		display : null,
		render  : null,
	},
};

function app_resize() {
	app.device.size.x = document.documentElement.clientWidth;
	app.device.size.y = document.documentElement.clientHeight;
	app.display.scale  = Math.floor( app.device.size.y / 240 );
	app.display.size.x = Math.floor( app.device.size.x / app.display.scale );
	app.display.size.y = Math.floor( app.device.size.y / app.display.scale );

	//

	var width  = app.display.size.x;
	var height = app.display.size.y;

	app.canvas.display.el_canvas.style.width  = width  * app.display.scale + "px";
	app.canvas.display.el_canvas.style.height = height * app.display.scale + "px";

	app.canvas.display.el_canvas.width  = width;  // * window.devicePixelRatio;
	app.canvas.display.el_canvas.height = height; // * window.devicePixelRatio;

	//

	var width  = app.display.size.x;
	var height = app.display.size.y;

	app.canvas.render.style.width  = width  * app.display.scale + "px";
	app.canvas.render.style.height = height * app.display.scale + "px";

	app.canvas.render.width  = width;  // * window.devicePixelRatio;
	app.canvas.render.height = height; // * window.devicePixelRatio;

	//

	app.context.display = canvas_context_init( app.canvas.display.el_canvas );
}

window.addEventListener( "resize", function( event ) {
	app_resize();
});

function app_draw() {
	if ( ! app.ready ) return;

	var w = app.device.size.x;
	var h = app.device.size.y;
	var s = app.device.scale;

	var context;

	context = app.context.render;
	context.setTransform( 1, 0, 0, 1, 0, 0 );

	if ( true ) {
		context.drawImage( data.image.picnic, 0, 0 );
		context.scale( s, s );
	} else {
		context.scale( s, s );
		context.clearRect( 0, 0, w, h );
	}

	game_draw( context );

	context = app.context.display;
	context.setTransform( 1, 0, 0, 1, 0, 0 );
	context.clearRect( 0, 0, w, h );

	context.drawImage( app.context.render.canvas, 0, 0 );
}

function app_init() {
	app.canvas.display = new canvas( document.getElementById( "canvas" ) );
	app.canvas.render  = document.getElementById( "canvas-render" );
	app.context.render = canvas_context_init( app.canvas.render );
	app_resize();
	app_draw();
}

function app_step() {
	window.requestAnimationFrame( app_step );
	app_draw();

	if ( wait ) return;

	app.time += 1;

	game_step();

	app.input_previous = structuredClone( app.input );
}

app_init();

var wait = true;

function app_wake() {
	if ( ! wait ) {
		app.menu = 1;
		return;
	}

	wait = false;
	// music[0].play();
}

window.addEventListener( "click"  , app_wake );
window.addEventListener( "keydown", app_wake );

app_step();
