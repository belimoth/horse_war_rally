app.input = {
	l : 0,
	r : 0,
	x : 0,
	y : 0,
	a : 0,
	b : 0,
};

app.input_previous = {};

function input_step() {
	var pad = navigator.getGamepads()[0];
	if ( ! pad ) return;
	// pad.buttons.forEach( function( el, i ) { if ( el.pressed ) console.log( i ); });

	app.input.l = pad.buttons[4].pressed ? 1 : 0;
	app.input.r = pad.buttons[5].pressed ? 1 : 0;
	app.input.a = pad.buttons[0].pressed ? 1 : 0;
	app.input.b = pad.buttons[2].pressed ? 1 : 0;

	app.input.x = pad.buttons[14].pressed ? -1 : 0 + pad.buttons[15].pressed ? 1 : 0;
	app.input.y = pad.buttons[12].pressed ? -1 : 0 + pad.buttons[13].pressed ? 1 : 0;
}
