---
"@effect/ui": patch
---

`HtmlPlay.click` and `HtmlScene.click` on the text of a `<label>` now click the control it labels, as a browser does: the control its `for` names, or else its first labelable descendant. A cancelled click, a disabled control, or a click on another control inside the label clicks nothing more.
