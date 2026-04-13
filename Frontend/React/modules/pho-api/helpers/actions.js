import axios from 'axios';
import { handle } from '../handle';

export function createAction( actionParams: { type: string, method: string }) {
	const { type, method } = actionParams;

	return (req: { location: string, params?: Object }): Object => {
		const { location, params = {} } = req;
		const { onStart = ()=>{}, onSuccess = ()=>{}, onFailure = ()=>{}, onFinish = ()=>{}, initialData = [], ...rest } = params;
		const config = Object.assign({ url: location, method }, rest);

		return {
			type,
			promise: axios.request(config),
			meta: {
				initialData,
				onStart: initialPayload => onStart(initialPayload),
				onSuccess: response => onSuccess(response),
				onFailure: error => onFailure(error),
				onFinish: hasSucceeded => onFinish(hasSucceeded)
			},
		};
	}
}

export function createHandler(state: Object, action: Object) {
	const { type, payload = {}, meta = {} } = action;

	return handle(state, action, {
		start: prevState => ({
			...prevState,
			loading: true,
			errors: null,
			data: meta.initialData || []
		}),
		success: prevState => ({ ...prevState, data: payload }),
		finish: prevState => ({ ...prevState, loading: false }),
		failure: prevState => ({ ...prevState, errors: payload })
	});
}
