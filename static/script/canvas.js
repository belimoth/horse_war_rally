function canvas( el ) {
	this.el = el;
	this.el_canvas = el.children[0];
}

function screenToCanvas( p ) {
	var s = app.ui.canvas.scale;

	return {
		x : Math.floor( p.x * window.devicePixelRatio / s ),
		y : Math.floor( p.y * window.devicePixelRatio / s ),
	};
}

function canvas_context_init( canvas ) {
	var context = canvas.getContext( "2d" );

	context.webkitImageSmoothingEnabled = false;
	context.mozImageSmoothingEnabled    = false;
	context.msImageSmoothingEnabled     = false;
	context.imageSmoothingEnabled       = false;

	return context;
}
