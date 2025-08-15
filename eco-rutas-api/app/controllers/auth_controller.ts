import User from '#models/user'
import { loginValidator, registerValidator } from '#validators/auth'
import type { HttpContext } from '@adonisjs/core/http'

export default class AuthController {
  async register({ request, response }: HttpContext) {
    const payload = await request.validateUsing(registerValidator)

    const user = await User.create({
      email: payload.email,
      password: payload.password,
      fullName: payload.fullName,
    })

    const token = await User.accessTokens.create(user, ['*'])
    return response.created({
      user: { id: user.id, email: user.email, fullName: user.fullName },
      token: { type: 'bearer', value: token.value!.release() },
    })
  }

  async login({ request }: HttpContext) {
    const { email, password } = await request.validateUsing(loginValidator)
    const user = await User.verifyCredentials(email, password)

    const token = await User.accessTokens.create(user)

    return {
      user: { id: user.id, email: user.email, fullName: user.fullName },
      token: { type: 'bearer', value: token.value!.release() },
    }
  }

  async me({ auth }: HttpContext) {
    const user = await auth.authenticate()
    return { id: user.id, email: user.email, fullName: user.fullName }
  }

  async logout({ auth, response }: HttpContext) {
    const user = await auth.authenticate()
    const token = user.currentAccessToken
    if (token) await User.accessTokens.delete(user, token.identifier)
    return response.noContent()
  }
}
