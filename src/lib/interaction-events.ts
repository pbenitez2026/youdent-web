export function emitTreatmentSelection(index: number) {
  window.dispatchEvent(new CustomEvent("youdent:interaction", { detail: { type: "treatment_select", item_index: index + 1 } }));
}
