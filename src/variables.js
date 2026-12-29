export function getVariables({ participants, bridges }) {
	return Object.fromEntries([
		...participants.map((_, i) => [`participant_${i + 1}`, { name: `Participant ${i + 1}` }]),
		...bridges.map((_, i) => [`bridge_${i + 1}`, { name: `Bridge ${i + 1}` }]),
	])
}

export function getVariableValues({ participants, bridges }) {
	return Object.fromEntries([
		...participants.map(({ name, id }, i) => [`participant_${i + 1}`, `${name}, ${id}`]),
		...bridges.map(({ ndiName, resolution, fps }, i) => [
			`bridge_${i + 1}`,
			`${ndiName}, resolution:${resolution}, fps:${fps}`,
		]),
	])
}
