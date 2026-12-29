import { InstanceStatus } from '@companion-module/base'

const TIMEOUT = 5000
const RETRY = 10_000

export class ZoomBridge {
	/** @type {{ id: number, meetingName: string, ndiName: string, resolution: number, fps: number }[]} */
	bridges = []
	/** @type {{ id: string, name: string }[]} */
	participants = []

	#base
	#events
	#timer
	#abort = new AbortController()

	/**
	 * @param {{ host: string, port: number, apiKey?: string }} options
	 * @param {{ onStatus: Function, onLog: Function, onChange: Function }} events
	 */
	constructor({ host, port, apiKey }, events) {
		this.#events = events
		if (!host || !apiKey) {
			events.onStatus(InstanceStatus.BadConfig, host ? 'Enter the API key' : 'Enter the address of Zoom Bridge')
			return
		}
		this.#base = `http://${host.includes(':') ? `[${host}]` : host}:${port}/${encodeURIComponent(apiKey)}/`
		events.onStatus(InstanceStatus.Connecting)
	}

	destroy() {
		clearTimeout(this.#timer)
		this.#abort.abort()
	}

	/** Reads the bridges and participants, and tries again until Zoom Bridge answers */
	async connect() {
		if (!this.#base) return
		const connected = (await this.command('bridges')) && (await this.command('participants'))
		if (!connected && !this.#abort.signal.aborted) this.#timer = setTimeout(() => this.connect(), RETRY)
	}

	/** @returns {Promise<boolean>} whether Zoom Bridge answered */
	async command(path) {
		if (!this.#base) return false
		try {
			const response = await fetch(this.#base + path, {
				signal: AbortSignal.any([this.#abort.signal, AbortSignal.timeout(TIMEOUT)]),
			})
			this.#handle(JSON.parse(await response.text()))
			this.#events.onStatus(InstanceStatus.Ok)
			return true
		} catch (err) {
			if (this.#abort.signal.aborted) return false
			const reason = describe(err)
			this.#events.onStatus(InstanceStatus.ConnectionFailure, reason)
			this.#events.onLog('warn', reason)
			return false
		}
	}

	#handle({ error, status, message, bridges, participants }) {
		if (error) {
			this.#events.onLog('warn', `Zoom Bridge: ${status}`)
			return
		}
		if (message) this.#events.onLog('info', message)
		if (bridges) this.bridges = bridges
		if (participants) this.participants = participants
		if (bridges || participants) this.#events.onChange()
	}
}

function describe(err) {
	if (err.name === 'TimeoutError') return 'Zoom Bridge does not answer'
	if (err.cause?.code === 'ECONNREFUSED') return 'Connection refused. Is Zoom Bridge running?'
	if (err instanceof SyntaxError) return 'The answer is not from Zoom Bridge'
	return err.cause?.message || err.message
}
