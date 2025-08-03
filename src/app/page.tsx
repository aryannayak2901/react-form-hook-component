'use client'

import { useForm, SubmitHandler } from 'react-hook-form'

type Inputs = {
  name: string
  email: string
  password: string
  confirmPassword: string
}

export default function Home() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Inputs>()

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    console.log('Form submitted:', data)
  }

  const password = watch('password')

  return (
    <main className="min-h-screen flex items-center justify-center bg-background px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md p-6 space-y-6 bg-white dark:bg-neutral-900 rounded-lg shadow-md border border-neutral-200 dark:border-neutral-700"
      >
        <h2 className="text-2xl font-semibold text-center text-foreground">Register</h2>

        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1 text-foreground">
            Full Name
          </label>
          <input
            id="name"
            {...register('name', { required: 'Name is required' })}
            className={`w-full px-4 py-2 border ${
              errors.name ? 'border-red-500' : 'border-neutral-300 dark:border-neutral-700'
            } rounded-md bg-background text-foreground focus:outline-none focus:ring-2 ${
              errors.name ? 'focus:ring-red-500' : 'focus:ring-blue-500'
            }`}
          />
          {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1 text-foreground">
            Email
          </label>
          <input
            id="email"
            type="email"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: 'Enter a valid email',
              },
            })}
            className={`w-full px-4 py-2 border ${
              errors.email ? 'border-red-500' : 'border-neutral-300 dark:border-neutral-700'
            } rounded-md bg-background text-foreground focus:outline-none focus:ring-2 ${
              errors.email ? 'focus:ring-red-500' : 'focus:ring-blue-500'
            }`}
          />
          {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
        </div>

        {/* Password */}
        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1 text-foreground">
            Password
          </label>
          <input
            id="password"
            type="password"
            {...register('password', {
              required: 'Password is required',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters',
              },
            })}
            className={`w-full px-4 py-2 border ${
              errors.password ? 'border-red-500' : 'border-neutral-300 dark:border-neutral-700'
            } rounded-md bg-background text-foreground focus:outline-none focus:ring-2 ${
              errors.password ? 'focus:ring-red-500' : 'focus:ring-blue-500'
            }`}
          />
          {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>}
        </div>

        {/* Confirm Password */}
        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium mb-1 text-foreground">
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            type="password"
            {...register('confirmPassword', {
              required: 'Please confirm your password',
              validate: (value) => value === password || 'Passwords do not match',
            })}
            className={`w-full px-4 py-2 border ${
              errors.confirmPassword ? 'border-red-500' : 'border-neutral-300 dark:border-neutral-700'
            } rounded-md bg-background text-foreground focus:outline-none focus:ring-2 ${
              errors.confirmPassword ? 'focus:ring-red-500' : 'focus:ring-blue-500'
            }`}
          />
          {errors.confirmPassword && (
            <p className="mt-1 text-sm text-red-500">{errors.confirmPassword.message}</p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition"
        >
          Create Account
        </button>
      </form>
    </main>
  )
}
