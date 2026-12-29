// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	// 2.0.0: the API key moved to the secrets store, and a preset saved the bridge number as text
	(_context, { config, secrets, actions }) => {
		const result = { updatedConfig: null, updatedSecrets: null, updatedActions: [], updatedFeedbacks: [] }
		if (config?.api_key !== undefined) {
			result.updatedSecrets = { ...secrets, api_key: secrets?.api_key || config.api_key }
			delete config.api_key
			result.updatedConfig = config
		}
		for (const action of actions) {
			const bridge = action.options.bridgeID
			if (action.actionId !== 'StartNewBridge' || bridge?.isExpression || typeof bridge?.value !== 'string') continue
			bridge.value = Number(bridge.value) || 1
			result.updatedActions.push(action)
		}
		return result
	},
]
