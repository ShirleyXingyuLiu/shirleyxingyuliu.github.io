export const initial = {topic:null}
export function change(state, event) {
 if (event.close) return initial
 if (event.previous) return {topic:(state.topic+event.previous-1)%event.previous}
 if (event.next) return {topic:(state.topic+1)%event.next}
 return {topic:event.topic}
}
export function mistEnabled(reduced, choice) {
 return choice ?? !reduced
}
