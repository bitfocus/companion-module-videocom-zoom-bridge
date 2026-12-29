export const MODES = [
	{ id: 'active-speaker', label: 'Active speaker' },
	{ id: 'gallery', label: 'Gallery' },
	{ id: 'screensharing', label: 'Screensharing' },
]

export function getActions(instance, { participants, bridges }) {
	const bridge = {
		type: 'dropdown',
		id: 'bridgeID',
		label: 'Bridge',
		default: '1',
		choices: bridges.length
			? bridges.map(({ id, meetingName }) => ({ id: String(id), label: meetingName || `Bridge ${id}` }))
			: [{ id: '1', label: 'Bridge 1' }],
		allowCustom: true,
	}
	const participant = {
		type: 'dropdown',
		id: 'zoomID',
		label: 'Participant',
		description: 'Type the ID of a participant who is not in the list',
		default: '1',
		choices: participants.length
			? participants.map(({ id, name }) => ({ id: String(id), label: name }))
			: [{ id: '1', label: 'none' }],
		allowCustom: true,
	}
	const send = (...parts) => instance.device?.command(parts.map(encodeURIComponent).join('/'))

	return {
		StartBridge: {
			name: 'Start Bridge',
			options: [bridge],
			callback: ({ options }) => send('bridge', options.bridgeID, 'start'),
		},
		StartNewBridge: {
			name: 'Start a (new) Bridge',
			options: [{ type: 'number', id: 'bridgeID', label: 'Bridge', default: 1, min: 1, max: 6 }],
			callback: ({ options }) => send('bridge', options.bridgeID, 'start'),
		},
		StopBridge: {
			name: 'Stop Bridge',
			options: [bridge],
			callback: ({ options }) => send('bridge', options.bridgeID, 'stop'),
		},
		Participants: {
			name: 'Get participants',
			options: [],
			callback: () => send('participants'),
		},
		Bridges: {
			name: 'Get bridges',
			options: [],
			callback: () => send('bridges'),
		},
		PinParticipantOnBridge: {
			name: 'Pin participant on bridge',
			options: [bridge, participant],
			callback: ({ options }) => send('bridge', options.bridgeID, 'pin', options.zoomID),
		},
		RemovePinnedParticipantFromBridge: {
			name: 'Remove pinned participant from bridge',
			options: [bridge],
			callback: ({ options }) => send('bridge', options.bridgeID, 'remove'),
		},
		SwitchMode: {
			name: 'Switch mode',
			options: [bridge, { type: 'dropdown', id: 'mode', label: 'Mode', default: 'active-speaker', choices: MODES }],
			callback: ({ options }) => send('bridge', options.bridgeID, options.mode),
		},
	}
}
