/**
 * `true` con ratón o trackpad. En pantallas táctiles enfocar un campo abre el
 * teclado, así que no se debe hacer sin que la persona toque el campo.
 */
export function hasFinePointer() {
	return window.matchMedia("(pointer: fine)").matches;
}
