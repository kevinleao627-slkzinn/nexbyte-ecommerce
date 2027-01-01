import { useState } from 'react'
import { Link } from 'react-router'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ArrowRight, Eye, EyeOff } from 'lucide-react'

const loginSchema = z.object({
  email: z.string().min(1, 'Informe seu e-mail.').email('Informe um e-mail válido.'),
  password: z.string().min(1, 'Informe sua senha.'),
})

type LoginData = z.infer<typeof loginSchema>

const inputClass = (hasError: boolean) =>
  `w-full bg-background px-4 py-3 text-sm outline-none placeholder:text-muted focus:ring-1 focus:ring-primary ${
    hasError ? 'ring-1 ring-red-400' : ''
  }`

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [notice, setNotice] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginData>({ resolver: zodResolver(loginSchema) })

  async function onSubmit() {
    setNotice('')
    // TODO: chamar a API de login (services/endpoints/auth) quando o backend existir.
    await new Promise((resolve) => setTimeout(resolve, 600))
    setNotice('// campos válidos — o login ainda não está conectado à API.')
  }

  return (
    <div className="notch grid w-full overflow-hidden bg-surface lg:grid-cols-2">
      <div className="relative hidden min-h-130 bg-background lg:block">
        <img
          src="/images/auth/login-circuit.jpeg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="notch relative m-6 bg-background/70 p-5 backdrop-blur-sm">
          <p className="font-mono text-xs tracking-widest text-primary">// NEXBYTE / ACESSO</p>
          <h2 className="mt-2 font-title text-2xl font-bold leading-tight">
            Seu mundo tech em um só lugar.
          </h2>
          <p className="mt-2 text-sm text-muted">Tecnologia que conecta você ao futuro.</p>
        </div>
      </div>

      <div className="flex flex-col justify-center p-8 lg:p-12">
        <p className="font-mono text-xs tracking-widest text-primary">// BEM-VINDO DE VOLTA</p>
        <h1 className="mt-2 font-title text-3xl font-bold">Entre na sua conta</h1>
        <p className="mt-2 text-sm text-muted">
          Acesse seus pedidos e continue seu próximo upgrade.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-5">
          <div>
            <label htmlFor="email" className="font-mono text-xs text-muted">
              E-MAIL
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="voce@exemplo.com"
              aria-invalid={errors.email ? 'true' : 'false'}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={`mt-2 ${inputClass(!!errors.email)}`}
              {...register('email')}
            />
            {errors.email && (
              <p id="email-error" className="mt-1 font-mono text-xs text-red-400">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="font-mono text-xs text-muted">
              SENHA
            </label>
            <div className="relative mt-2">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Digite sua senha"
                aria-invalid={errors.password ? 'true' : 'false'}
                aria-describedby={errors.password ? 'password-error' : undefined}
                className={`pr-12 ${inputClass(!!errors.password)}`}
                {...register('password')}
              />
              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            {errors.password && (
              <p id="password-error" className="mt-1 font-mono text-xs text-red-400">
                {errors.password.message}
              </p>
            )}
          </div>

          <div className="text-right">
            <Link
              to="/recuperar-senha"
              className="font-mono text-xs text-primary hover:underline"
            >
              esqueci minha senha
            </Link>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="notch flex w-full items-center justify-between bg-primary px-5 py-3.5 font-semibold text-background transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {isSubmitting ? 'autenticando...' : 'Entrar'}
            <ArrowRight className="size-4" />
          </button>

          {notice && (
            <p role="status" className="font-mono text-xs text-primary">
              {notice}
            </p>
          )}
        </form>

        <p className="mt-8 text-center font-mono text-xs text-muted">
          Ainda não tem conta?{' '}
          <Link to="/cadastro" className="text-primary hover:underline">
            Crie sua conta
          </Link>
        </p>
      </div>
    </div>
  )
}