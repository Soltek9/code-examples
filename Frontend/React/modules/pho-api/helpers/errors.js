export function throwNewError( message ) {
	if( process && process.env && process.env.NODE_ENV === 'development' )
		throw new Error(message)
}