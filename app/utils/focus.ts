// Focused with the keyboard; a click or tap also focuses things
export function isKeyboardFocus(event: FocusEvent) {
  return (event.target as HTMLElement).matches(":focus-visible");
}
