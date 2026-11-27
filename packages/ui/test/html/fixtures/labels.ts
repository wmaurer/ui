import { Html } from "@effect/ui/html"
import { Schema } from "effect"

/** Labels whose text a test clicks, each with a control that logs the clicks it gets. */
export const Labels = Html.component({
  name: "Labels",
  model: Schema.Array(Schema.String),
  message: Schema.String
}).make({
  init: (): ReadonlyArray<string> => [],
  update: ($, message) => [...$.model, message],
  view: (h, model) =>
    h.div(
      h.label.attr("for", "b").children("For text"),
      h.button.attrs({ type: "button", id: "b" }).on("click", "for")
        .children("B"),
      h.label(
        h.input.attr("type", "checkbox").on(
          "change",
          ({ checked }) => `agree:${checked}`
        ),
        h.span("Agree text")
      ),
      h.label.on("click", "cancelled", { preventDefault: true }).children(
        h.button.attr("type", "button").on("click", "not cancelled")
          .children("C"),
        h.span("Cancelled text")
      ),
      h.label.on("click", "disabled label").children(
        h.button.attrs({ type: "button", disabled: "" }).on(
          "click",
          "not disabled"
        ).children("D"),
        h.span("Disabled text")
      ),
      h.label(
        h.button.attr("type", "button").on("click", "first").children(
          "First"
        ),
        h.button.attr("type", "button").on("click", "second").children(
          "Second"
        )
      ),
      // The label's control holds the label, so the button submits once.
      h.form.on("submit", "inner submit").children(
        h.button.attr("id", "inner").children(
          h.label.attr("for", "inner").children(h.span("Inner text"))
        )
      ),
      // The label activates, so the button around it does not submit.
      h.form.on("submit", "outer submit").children(
        h.button.children(
          h.label(
            h.input.attr("type", "checkbox").on(
              "change",
              ({ checked }) => `box:${checked}`
            ),
            h.span("Box text")
          )
        )
      ),
      // Each label names the meter in the other, so activation stops at the first label.
      h.label.attr("for", "mb").children(
        h.meter.attr("id", "ma").on("click", "ma"),
        h.span("Loop text")
      ),
      h.label.attr("for", "ma").children(
        h.meter.attr("id", "mb").on("click", "mb")
      ),
      h.output(model.join("|"))
    )
})
