import { createAction, createHandler } from '../helpers';

// CONSTANTS

export const GET = 'pho-api/api/GET';
export const POST = 'pho-api/api/POST';
export const PUT = 'pho-api/api/PUT';
export const REMOVE = 'pho-api/api/REMOVE';

// ACTIONS

const get = createAction({ type: GET, method: 'get' });
const post = createAction({ type: POST, method: 'post' });
const put = createAction({ type: PUT, method: 'put' });
const remove = createAction({ type: REMOVE, method: 'remove' });

export { get, post, put, remove };

// REDUCER

export default function apiReducer(state: Object = {}, action: { type: string, payload?: any, meta?: Object }): Object {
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
