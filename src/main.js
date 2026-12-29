import { InstanceBase } from '@companion-module/base'
import { getActions } from './actions.js'
import { ZoomBridge } from './bridge.js'
import { getConfigFields } from './config.js'
import { getPresets } from './presets.js'
import { UpgradeScripts } from './upgrades.js'
import { getVariables, getVariableValues } from './variables.js'

export { UpgradeScripts }

export default class ZoomBridgeInstance extends InstanceBase {
	/** @type {ZoomBridge | undefined} */
	device

	async init(config, _isFirstInit, secrets) {
		const { structure, presets } = getPresets()
		this.setPresetDefinitions(structure, presets)
		await this.configUpdated(config, secrets)
	}

	async configUpdated(config, secrets) {
		await this.destroy()
		this.device = new ZoomBridge(
			{ host: config.host, port: config.port, apiKey: secrets?.api_key },
			{
				onStatus: (status, message) => this.updateStatus(status, message),
				onLog: (level, message) => this.log(level, message),
				onChange: () => this.#showLists(),
			},
		)
		this.#showLists()
		void this.device.connect()
	}

	async destroy() {
		this.device?.destroy()
		this.device = undefined
	}

	getConfigFields() {
		return getConfigFields()
	}

	#showLists() {
		this.setActionDefinitions(getActions(this, this.device))
		this.setVariableDefinitions(getVariables(this.device))
		this.setVariableValues(getVariableValues(this.device))
	}
}
