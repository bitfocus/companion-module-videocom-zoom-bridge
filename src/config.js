export function getConfigFields() {
	return [
		{
			type: 'textinput',
			id: 'host',
			label: 'Address of the Zoom Bridge computer',
			width: 6,
			default: '127.0.0.1',
			minLength: 1,
		},
		{
			type: 'number',
			id: 'port',
			label: 'Port',
			width: 6,
			default: 7890,
			min: 1,
			max: 65535,
		},
		{
			type: 'secret-text',
			id: 'api_key',
			label: 'API key',
			width: 6,
			default: '',
			required: true,
		},
	]
}
