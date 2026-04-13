import { createAction, createHandler } from '../helpers';

// CONSTANTS

export const GET = 'pho-api/api2/GET';
export const POST = 'pho-api/api2/POST';
export const PUT = 'pho-api/api2/PUT';
export const REMOVE = 'pho-api/api2/REMOVE';

// ACTIONS

const get = createAction({ type: GET, method: 'get' });
const post = createAction({ type: POST, method: 'post' });
const put = createAction({ type: PUT, method: 'put' });
const remove = createAction({ type: REMOVE, method: 'remove' });

export { get, post, put, remove };

// REDUCER

export default function phReducer2(state: Object = {}, action: { type: string, payload?: any, meta?: Object }): Object {
	const { type, payload, meta } = action;

	switch (type) {
		case GET:
		case POST:
		case PUT:
		case REMOVE:
			return createHandler(state, action);

		default:
			return { ...state };
	}
};
