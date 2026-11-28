import NumberFlow from '@number-flow/svelte'
import type { ComponentProps } from 'svelte'

type Props = ComponentProps<InstanceType<typeof NumberFlow>>

export const valid: Props = {
	value: 12.5,
	locales: 'en',
	animated: false,
	id: 'total',
	transformTiming: { duration: 150 }
}

// @ts-expect-error `value` is required.
export const missingValue: Props = { suffix: '%' }

// @ts-expect-error `value` cannot be an object.
export const invalidValue: Props = { value: { count: 12 } }

// @ts-expect-error Unknown props must not be accepted.
export const unknownProp: Props = { value: 12, noSuchNumberFlowProp: true }
