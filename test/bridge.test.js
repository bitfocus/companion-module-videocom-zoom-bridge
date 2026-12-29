import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ZoomBridge } from '../src/bridge.js'
import { UpgradeScripts } from '../src/upgrades.js'

test('reads the lists once Zoom Bridge answers', async (t) => {
	t.mock.timers.enable({ apis: ['setTimeout'] })
	let running = false
	const urls = []
	t.mock.method(globalThis, 'fetch', async (url) => {
		if (!running) throw new TypeError('fetch failed', { cause: { code: 'ECONNREFUSED' } })
		urls.push(url)
		return Response.json(
			url.endsWith('bridges')
				? { okay: true, bridges: [{ id: 1, meetingName: 'Show' }] }
				: { okay: true, participants: [{ id: '16778240', name: 'Sam' }] },
		)
	})
	const statuses = []
	const device = new ZoomBridge(
		{ host: '10.0.0.1', port: 7890, apiKey: 'a/b' },
		{ onStatus: (status) => statuses.push(status), onLog: () => {}, onChange: () => {} },
	)
	t.after(() => device.destroy())
	await device.connect()
	assert.equal(statuses.at(-1), 'connection_failure')

	running = true
	t.mock.timers.tick(10_000)
	await new Promise(setImmediate)
	assert.equal(statuses.at(-1), 'ok')
	assert.deepEqual(urls, ['http://10.0.0.1:7890/a%2Fb/bridges', 'http://10.0.0.1:7890/a%2Fb/participants'])
	assert.equal(device.bridges[0].meetingName, 'Show')
	assert.equal(device.participants[0].name, 'Sam')
})

test('converts the API key and the bridge number', () => {
	const result = UpgradeScripts[0](
		{ currentConfig: {} },
		{
			config: { host: '10.0.0.1', port: 7890, api_key: 'key' },
			secrets: null,
			actions: [
				{ actionId: 'StartNewBridge', options: { bridgeID: { isExpression: false, value: '2' } } },
				{ actionId: 'StartBridge', options: { bridgeID: { isExpression: false, value: '2' } } },
			],
			feedbacks: [],
		},
	)
	assert.deepEqual(result.updatedConfig, { host: '10.0.0.1', port: 7890 })
	assert.deepEqual(result.updatedSecrets, { api_key: 'key' })
	assert.deepEqual(result.updatedActions, [
		{ actionId: 'StartNewBridge', options: { bridgeID: { isExpression: false, value: 2 } } },
	])
})
