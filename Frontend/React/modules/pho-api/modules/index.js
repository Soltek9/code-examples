import apiReducer, * as apis from './api';

const api = { default: apiReducer, ...apis };

export { api };
