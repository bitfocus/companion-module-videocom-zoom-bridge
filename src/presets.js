import { combineRgb } from '@companion-module/base'

const preset = (text, actionId, options = {}) => ({
	type: 'simple',
	name: text,
	style: { text, size: 'auto', color: combineRgb(255, 255, 255), bgcolor: combineRgb(0, 0, 0) },
	steps: [{ down: [{ actionId, options }], up: [] }],
	feedbacks: [],
})

const SECTIONS = {
	'Bridge presets': {
		start_bridge: preset('Start Bridge', 'StartBridge', { bridgeID: '1' }),
		start_new_bridge: preset('Start new Bridge', 'StartNewBridge', { bridgeID: 1 }),
		stop_bridge: preset('Stop Bridge', 'StopBridge', { bridgeID: '1' }),
		pin_participant: preset('Pin participant', 'PinParticipantOnBridge', { bridgeID: '1', zoomID: '1' }),
		remove_pin: preset('Remove Pin', 'RemovePinnedParticipantFromBridge', { bridgeID: '1' }),
	},
	'Bridge modus': {
		mode_active_speaker: preset('Active speaker', 'SwitchMode', { bridgeID: '1', mode: 'active-speaker' }),
		mode_gallery: preset('Gallery', 'SwitchMode', { bridgeID: '1', mode: 'gallery' }),
		mode_screensharing: preset('Screen sharing', 'SwitchMode', { bridgeID: '1', mode: 'screensharing' }),
	},
	'Get info presets': {
		get_bridges: preset('Get Bridges', 'Bridges'),
		get_participants: preset('Get Participants', 'Participants'),
	},
}

export function getPresets() {
	return {
		presets: Object.assign({}, ...Object.values(SECTIONS)),
		structure: Object.entries(SECTIONS).map(([name, presets], i) => ({
			id: `section_${i + 1}`,
			name,
			definitions: Object.keys(presets),
		})),
	}
}
