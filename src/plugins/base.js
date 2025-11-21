var baseRoute = ''
if (process.env.NODE_ENV == 'production') {
	baseRoute = 'https://untitledarhnhack.herokuapp.com/'
} else {
	baseRoute = 'http://localhost:8081/'
}

export const baseStuff = {
	baseRoute
}
